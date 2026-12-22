/*! Mô phỏng tương tác máy rửa tay tự động | Thiết kế & lập trình: Võ Thành Long (Nhóm 4 – SPCN, HCM-UTE) */
/* ===== MÔ PHỎNG TƯƠNG TÁC: CÁNH TAY – MÁY RỬA TAY TỰ ĐỘNG & CHẨN ĐOÁN SỰ CỐ ===== */
(function () {
  const cv = document.getElementById("simCanvas");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const W = 900, H = 520, SC = 28;                      // 1 cm = 28 px
  const ratio = Math.min(2.5, window.devicePixelRatio || 1);
  const coarse = window.matchMedia && matchMedia("(pointer: coarse)").matches;

  let VIEW = { x: 0, y: 0, w: W, h: H }, compact = false, fs = 1, inited = false;
  function applyView() {
    const c = cv.parentElement.clientWidth < 620;
    if (inited && c === compact) return;
    inited = true;
    compact = c; fs = c ? 1.26 : 1;
    VIEW = c ? { x: 210, y: 40, w: 660, h: 480 } : { x: 0, y: 0, w: W, h: H };
    cv.width = VIEW.w * ratio; cv.height = VIEW.h * ratio;
    cv.style.aspectRatio = VIEW.w + " / " + VIEW.h;
  }
  applyView();
  if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(applyView)).observe(cv.parentElement);
  else window.addEventListener("resize", applyView);

  const SENS = { x: 586, y: 216 };
  const NOZ = { x: 648, y: 238 };
  const REST = { x: 225, y: 360 };
  const TUBE = [[781, 420], [781, 150], [648, 150], [648, 238]];
  const TUBE_LEN = [];
  let tl = 0;
  for (let i = 1; i < TUBE.length; i++) {
    tl += Math.hypot(TUBE[i][0] - TUBE[i - 1][0], TUBE[i][1] - TUBE[i - 1][1]);
    TUBE_LEN.push(tl);
  }
  function tubePoint(s) {
    s = ((s % tl) + tl) % tl;
    for (let i = 0; i < TUBE_LEN.length; i++) {
      if (s <= TUBE_LEN[i]) {
        const a = TUBE[i], b = TUBE[i + 1], s0 = i ? TUBE_LEN[i - 1] : 0, k = (s - s0) / (TUBE_LEN[i] - s0);
        return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      }
    }
    return TUBE[TUBE.length - 1];
  }

  const S = {
    hand: { x: REST.x, y: REST.y }, target: { x: REST.x, y: REST.y },
    range: 6, jumper: "H", flap: "clear", battery: "new", water: "ok",
    stemDelay: false, stemUsb: false, delayLeft: 0, delayLatched: false, prevDetected: false,
    supplyLvl: 1.0, catchLvl: 0.14,
    xray: false, auto: false, autoT: 0, soundOn: false,
    drops: [], splash: [], ripples: [], acc: 0, wet: 0, fan: 0, flowS: 1,
    handDetected: false, handInZone: false, powered: true, detected: false, dist: null, wantRelay: false,
    chatter: false, relay: false, prevRelay: false, pump: false, waterOk: true, flow: false
  };

  /* ---------- WEB AUDIO (TIẾNG RELAY "TÁCH" & DÒNG NƯỚC) ---------- */
  const Sound = (function () {
    let actx = null, waterGain = null, motorGain = null, motorOsc = null;
    function ensure() {
      if (actx) { if (actx.state === "suspended") actx.resume(); return true; }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      actx = new AC();
      // Tiếng nước chảy nhẹ (filtered noise)
      const buf = actx.createBuffer(1, actx.sampleRate * 1.5, actx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const noise = actx.createBufferSource();
      noise.buffer = buf; noise.loop = true;
      const bp = actx.createBiquadFilter();
      bp.type = "bandpass"; bp.frequency.value = 1150; bp.Q.value = 0.9;
      waterGain = actx.createGain(); waterGain.gain.value = 0;
      noise.connect(bp); bp.connect(waterGain); waterGain.connect(actx.destination);
      noise.start();
      // Tiếng mô-tơ bơm chìm êm
      motorOsc = actx.createOscillator();
      motorOsc.type = "triangle"; motorOsc.frequency.value = 135;
      motorGain = actx.createGain(); motorGain.gain.value = 0;
      motorOsc.connect(motorGain); motorGain.connect(actx.destination);
      motorOsc.start();
      return true;
    }
    function click(closing) {
      if (!S.soundOn || !ensure()) return;
      const now = actx.currentTime;
      const osc = actx.createOscillator();
      const g = actx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(closing ? 1080 : 680, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.022);
      g.gain.setValueAtTime(closing ? 0.16 : 0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.024);
      osc.connect(g); g.connect(actx.destination);
      osc.start(now); osc.stop(now + 0.025);
    }
    function updateContinuous(pump, flow, dry) {
      if (!actx) return;
      const now = actx.currentTime;
      const wg = (S.soundOn && flow) ? 0.045 : 0;
      const mg = (S.soundOn && pump) ? (dry ? 0.045 : 0.018) : 0;
      if (motorOsc) motorOsc.frequency.setTargetAtTime(dry ? 210 : 132, now, 0.04);
      if (waterGain) waterGain.gain.setTargetAtTime(wg, now, 0.04);
      if (motorGain) motorGain.gain.setTargetAtTime(mg, now, 0.04);
    }
    return { ensure, click, updateContinuous };
  })();

  /* ---------- ĐIỀU KHIỂN ---------- */
  const $ = (s) => document.querySelector(s);
  const gvOn = () => GV.on();                             // HS: chỉ hiện số đo, không hiện chẩn đoán
  const clampTarget = (x, y) => {
    x = Math.max(60, Math.min(690, x)); y = Math.max(120, Math.min(444, y));
    if (x > 452 && y < 232) y = 232;
    return { x, y };
  };
  S.touchDirect = false;
  const toLogical = (e) => {
    const r = cv.getBoundingClientRect(), k = VIEW.w / r.width;
    const off = e.pointerType === "mouse" ? 0 : 64 * k;
    return clampTarget(VIEW.x + (e.clientX - r.left) * k, VIEW.y + (e.clientY - r.top) * k - off);
  };
  const usable = (e) => e.pointerType === "mouse" || e.pointerType === "pen" || S.touchDirect;
  cv.addEventListener("pointermove", (e) => {
    if (S.auto || !usable(e)) return;
    if (e.pointerType === "mouse" || e.buttons || e.pressure > 0) { S.touched = true; S.target = toLogical(e); hideHint(); }
  });
  cv.addEventListener("pointerdown", (e) => {
    if (S.auto || !usable(e)) return;
    try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    S.target = toLogical(e); hideHint();
  });
  cv.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && !S.auto) S.target = { x: REST.x, y: REST.y }; });
  const hint = $("#simHint");
  if (hint && coarse) hint.textContent = "👇 Dùng nút bên dưới để đưa tay vào / rút tay ra";
  function hideHint() { if (hint) hint.style.opacity = 0; }
  setTimeout(hideHint, 7000);

  const sP = $("#simP"), sH = $("#simH"); let sliding = false;
  const X1 = 620, YB = 440, YR = 160;
  const fromSliders = () => clampTarget(REST.x + (+sP.value / 100) * (X1 - REST.x), YB - (+sH.value / 100) * YR);
  const stopAuto = () => { if (S.auto) { S.auto = false; $("#simAuto").textContent = "▶ Tự động trình diễn"; } };
  const onSlider = (snap) => {
    stopAuto();
    S.target = fromSliders();
    if (snap) { S.hand.x = S.target.x; S.hand.y = S.target.y; }
    hideHint();
    refreshNow();
  };
  [sP, sH].forEach((s) => {
    s.addEventListener("pointerdown", () => { sliding = true; });
    s.addEventListener("input", () => onSlider(false));
    s.addEventListener("change", () => onSlider(true));
  });
  window.addEventListener("pointerup", () => { sliding = false; });
  window.addEventListener("pointercancel", () => { sliding = false; });
  function syncSliders() {
    if (sliding) return;
    const p = Math.round(Math.max(0, Math.min(1, (S.hand.x - REST.x) / (X1 - REST.x))) * 100);
    const h = Math.round(Math.max(0, Math.min(1, (YB - S.hand.y) / YR)) * 100);
    if (+sP.value !== p) sP.value = p;
    if (+sH.value !== h) sH.value = h;
    $("#simPv").textContent = p + "%"; $("#simHv").textContent = h + "%";
  }

  function refreshNow() { updateLogic(0); drawScene(); status(); syncSliders(); }
  function moveHandIn() { stopAuto(); sP.value = 96; sH.value = 52; S.target = fromSliders(); hideHint(); refreshNow(); }
  function moveHandOut() { stopAuto(); sP.value = 0; S.target = fromSliders(); refreshNow(); }

  $("#simIn").onclick = () => { S.touched = true; moveHandIn(); };
  $("#simOut").onclick = () => { S.touched = true; moveHandOut(); };
  $("#simTouch").onclick = (e) => {
    S.touchDirect = !S.touchDirect;
    cv.style.touchAction = S.touchDirect ? "none" : "pan-y";
    e.target.textContent = "☝ Kéo tay trực tiếp trên hình: " + (S.touchDirect ? "Bật" : "Tắt");
    e.target.classList.toggle("primary", S.touchDirect);
  };

  function setSegUI(id, val) {
    document.querySelectorAll(`#${id} button`).forEach((x) => x.classList.toggle("on", x.dataset.v === val));
  }
  const seg = (id, key, onExtra) => {
    document.querySelectorAll(`#${id} button`).forEach((b) => b.onclick = () => {
      setSegUI(id, b.dataset.v);
      S[key] = b.dataset.v;
      if (onExtra) onExtra(b.dataset.v);
      refreshNow();
    });
  };
  seg("simJumper", "jumper", () => { S.touched = true; });
  seg("simFlap", "flap");
  seg("simBatt", "battery");
  seg("simWater", "water", (v) => { if (v === "ok" && S.supplyLvl < 0.28) S.supplyLvl = 1.0; });

  const onRange = (e) => {
    S.range = +e.target.value;
    $("#simRangeVal").textContent = S.range.toString().replace(".", ",") + " cm";
    refreshNow();
  };
  $("#simRange").oninput = onRange;
  $("#simRange").onchange = onRange;
  $("#simXray").onchange = (e) => { S.xray = e.target.checked; refreshNow(); };

  if ($("#simDelay")) {
    $("#simDelay").onchange = (e) => {
      S.stemDelay = e.target.checked;
      S.delayLeft = 0; S.delayLatched = false;
      S.prevDetected = false; // nếu tay đã ở sẵn trong vùng thì mạch trễ được kích ngay
      refreshNow();
    };
  }
  if ($("#simUsb")) {
    $("#simUsb").onchange = (e) => { S.stemUsb = e.target.checked; refreshNow(); };
  }
  if ($("#simPour")) {
    $("#simPour").onclick = () => {
      S.supplyLvl = 1.0; S.catchLvl = 0.14; S.water = "ok";
      setSegUI("simWater", "ok");
      refreshNow();
    };
  }
  if ($("#simSound")) {
    $("#simSound").onclick = (e) => {
      S.soundOn = !S.soundOn;
      if (S.soundOn) Sound.ensure();
      Sound.updateContinuous(S.pump, S.flow, !S.waterOk);
      e.target.textContent = S.soundOn ? "🔊 Âm thanh: Bật" : "🔇 Âm thanh: Tắt";
      e.target.setAttribute("aria-pressed", S.soundOn ? "true" : "false");
      e.target.classList.toggle("primary", S.soundOn);
    };
  }

  $("#simAuto").onclick = (e) => {
    S.auto = !S.auto; S.autoT = 0;
    e.target.textContent = S.auto ? "⏹ Dừng tự động" : "▶ Tự động trình diễn";
    if (!S.auto) S.target = { x: REST.x, y: REST.y };
  };

  function resetAll(jumper = "H") {
    S.target = { x: REST.x, y: REST.y }; S.hand = { x: REST.x, y: REST.y };
    S.auto = false; $("#simAuto").textContent = "▶ Tự động trình diễn";
    [["simJumper", jumper], ["simFlap", "clear"], ["simBatt", "new"], ["simWater", "ok"]].forEach(([id, v]) => setSegUI(id, v));
    S.jumper = jumper; S.flap = "clear"; S.battery = "new"; S.water = "ok"; S.touched = false;
    $("#simStemBox").hidden = true;
    S.supplyLvl = 1.0; S.catchLvl = 0.14;
    S.stemDelay = false; S.stemUsb = false; S.delayLeft = 0; S.delayLatched = false;
    if ($("#simDelay")) $("#simDelay").checked = false;
    if ($("#simUsb")) $("#simUsb").checked = false;
    $("#simRange").value = 6; onRange({ target: $("#simRange") });
    $("#simXray").checked = false; S.xray = false;
    refreshNow();
  }
  $("#simReset").onclick = () => resetAll();
  GV.onChange((on) => { if (!on) resetAll(); });

  // API công khai để mục sai hỏng (GV) & nâng cấp kích hoạt nhanh kịch bản trên mô phỏng
  window.SimControl = {
    applyPreset(kind) {
      resetAll("L");
      if (kind.startsWith("stem_")) $("#simStemBox").hidden = false;
      if (kind === "fault1") { S.battery = "dead"; setSegUI("simBatt", "dead"); moveHandIn(); }
      else if (kind === "fault2") { S.flap = "blocked"; setSegUI("simFlap", "blocked"); moveHandOut(); }
      else if (kind === "fault3") { S.jumper = "H"; setSegUI("simJumper", "H"); moveHandOut(); }
      else if (kind === "fault4") { $("#simRange").value = 2; onRange({ target: $("#simRange") }); stopAuto(); sP.value = 96; sH.value = 30; S.target = fromSliders(); }
      else if (kind === "fault5") { S.water = "low"; setSegUI("simWater", "low"); moveHandIn(); }
      else if (kind === "fault9") { S.battery = "weak"; setSegUI("simBatt", "weak"); S.xray = true; $("#simXray").checked = true; moveHandIn(); }
      else if (kind === "stem_delay") { S.stemDelay = true; if ($("#simDelay")) $("#simDelay").checked = true; moveHandIn(); }
      else if (kind === "stem_usb") {
        S.battery = "weak"; setSegUI("simBatt", "weak");
        S.stemUsb = true; if ($("#simUsb")) $("#simUsb").checked = true;
        if (gvOn()) { S.xray = true; $("#simXray").checked = true; }
        moveHandIn();
      }
      refreshNow();
      const sec = document.getElementById("mo-phong");
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
    }
  };

  /* ---------- LOGIC MẠCH ĐIỆN & VẬT LÝ ---------- */
  function updateLogic(dt) {
    const px = S.hand.x, py = S.hand.y - 14;
    const dx = px - SENS.x, dy = py - SENS.y;
    const inCone = dy > 0 && Math.atan2(Math.abs(dx), dy) <= 0.61;
    const d = Math.hypot(dx, dy) / SC;
    S.dist = inCone ? d : null;
    // Cảm biến, relay và bơm dùng chung hộp pin (dùng chung một khối nguồn): hết pin thì cảm biến cũng mất nguồn
    S.powered = S.stemUsb || S.battery !== "dead";
    S.handInZone = inCone && d >= 1 && d <= S.range;
    S.handDetected = S.powered && S.handInZone;
    S.detected = S.powered && (S.handInZone || S.flap === "blocked");

    // Mạch tạo trễ định lượng 2,5 giây (Cải tiến STEM #1)
    let activeSignal = S.detected;
    if (S.stemDelay) {
      if (S.detected && !S.prevDetected && !S.delayLatched) {
        S.delayLeft = 2.5;
        S.delayLatched = true;
      }
      if (!S.detected && S.delayLeft <= 0) {
        S.delayLatched = false;
      }
      if (S.delayLeft > 0) {
        S.delayLeft = Math.max(0, S.delayLeft - (dt || 0));
        activeSignal = true;
      } else {
        activeSignal = false;
      }
    } else {
      S.delayLeft = 0; S.delayLatched = false;
    }
    S.prevDetected = S.detected;

    const outLow = activeSignal;                        // IC LM393: OUT xuống LOW (~0V) khi tác động
    S.wantRelay = S.jumper === "L" ? outLow : !outLow;

    const deadPower = !S.stemUsb && S.battery === "dead";
    const weakPower = !S.stemUsb && S.battery === "weak";
    S.chatter = S.wantRelay && weakPower;
    const pulseOn = Math.floor(performance.now() / 170) % 2 === 0;
    S.relay = deadPower ? false : (S.chatter ? pulseOn : S.wantRelay);

    if (S.relay !== S.prevRelay) {
      Sound.click(S.relay);
      S.prevRelay = S.relay;
    }

    S.pump = S.relay && !deadPower;
    S.waterOk = S.water === "ok" && S.supplyLvl >= 0.22;
    S.flow = S.pump && S.waterOk;
    S.flowS = (S.stemUsb || S.battery === "new") ? 1 : 0.42;
    Sound.updateContinuous(S.pump, S.flow, !S.waterOk);
  }

  /* ---------- CẬP NHẬT CHUYỂN ĐỘNG ---------- */
  function update(dt) {
    if (S.auto) {
      S.autoT = (S.autoT + dt) % 9;
      const t = S.autoT, ease = (k) => k * k * (3 - 2 * k);
      const a = REST, b = { x: 616, y: 320 };
      if (t < 2) S.target = lerpP(a, b, ease(t / 2));
      else if (t < 5.2) S.target = { x: b.x + Math.sin(t * 2) * 6, y: b.y + Math.sin(t * 3) * 4 };
      else if (t < 7) S.target = lerpP(b, a, ease((t - 5.2) / 1.8));
      else S.target = a;
    }
    const k = 1 - Math.exp(-14 * dt);
    S.hand.x += (S.target.x - S.hand.x) * k; S.hand.y += (S.target.y - S.hand.y) * k;
    updateLogic(dt);

    if (S.flow && !S.prevFlow && coarse && navigator.vibrate) { try { navigator.vibrate(30); } catch (_) {} }
    S.prevFlow = S.flow;
    S.fan += (S.pump ? 22 : 0) * dt;
    // Tự điền bảng quan sát Trạm 2 khi một trường hợp giữ yên 0,5 giây
    const key = S.jumper + S.detected + S.pump;
    S.hold = key === S.holdKey ? S.hold + dt : 0; S.holdKey = key;
    const clean = S.battery === "new" && S.flap === "clear" && S.waterOk && !S.stemDelay && !S.stemUsb;
    if (S.touched && clean && S.hold > 0.5 && (S.detected || S.dist == null)) Stations.observe(S.jumper, S.detected, S.pump);

    if (S.flow) {
      // Mực nước cốc cấp phía sau vơi dần, khay hứng phía trước đầy dần
      const rate = (S.stemUsb || S.battery === "new") ? 0.028 : 0.011;
      S.supplyLvl = Math.max(gvOn() ? 0.15 : 0.5, S.supplyLvl - rate * dt);   // HS: nước tuần hoàn, không cạn giữa chừng
      S.catchLvl = Math.min(gvOn() ? 0.86 : 0.6, S.catchLvl + rate * 0.85 * dt);

      S.acc += ((S.stemUsb || S.battery === "new") ? 120 : 42) * dt;
      while (S.acc >= 1) {
        S.acc -= 1;
        S.drops.push({
          x: NOZ.x + (Math.random() - .5) * 2.4, y: NOZ.y,
          vx: (Math.random() - .5) * 14,
          vy: (S.stemUsb || S.battery === "new") ? 90 + Math.random() * 40 : 18, r: 2.6 + Math.random() * 1.2
        });
      }
    } else S.acc = 0;

    const palmTop = S.hand.y - 14;
    const catchSurfaceY = 438 - Math.round(S.catchLvl * 32);
    for (let i = S.drops.length - 1; i >= 0; i--) {
      const p = S.drops[i];
      p.vy += 1150 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.y >= palmTop && p.y <= palmTop + 16 && p.x >= S.hand.x - 34 && p.x <= S.hand.x + 70) {
        for (let n = 0; n < 3; n++) S.splash.push({ x: p.x, y: palmTop, vx: (Math.random() - .5) * 140, vy: -60 - Math.random() * 90, life: .5 });
        S.wet = 1.6; S.drops.splice(i, 1); continue;
      }
      if (p.y >= catchSurfaceY && p.x > 480 && p.x < 694) {
        S.ripples.push({ x: p.x, y: catchSurfaceY, r: 2, a: .8 }); S.drops.splice(i, 1); continue;
      }
      if (p.y > 462) S.drops.splice(i, 1);
    }
    for (let i = S.splash.length - 1; i >= 0; i--) {
      const p = S.splash[i]; p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
      if (p.life <= 0) S.splash.splice(i, 1);
    }
    for (let i = S.ripples.length - 1; i >= 0; i--) {
      const r = S.ripples[i]; r.r += 38 * dt; r.a -= 1.5 * dt; if (r.a <= 0) S.ripples.splice(i, 1);
    }
    if (S.ripples.length > 60) S.ripples.splice(0, S.ripples.length - 60);
    S.wet = Math.max(0, S.wet - dt);
  }
  const lerpP = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k });

  /* ---------- VẼ ---------- */
  function rr(x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  const CARD = "#d9bf94", CARD_S = "#a98d5c";
  function label(txt, x, y, lx, ly, align) {
    ctx.save(); ctx.strokeStyle = "rgba(31,56,100,.45)"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(lx, ly); ctx.stroke();
    ctx.font = "700 " + Math.round(13.5 * fs) + "px Segoe UI, Arial"; ctx.textAlign = align || "left";
    const tw = ctx.measureText(txt).width, tx = lx + (align === "right" ? -6 : 6), x0 = align === "right" ? tx - tw - 6 : tx - 6, ph = Math.round(22 * fs);
    ctx.fillStyle = "rgba(255,255,255,.94)"; rr(x0, ly - ph / 2, tw + 12, ph, 7); ctx.fill();
    ctx.fillStyle = "#1f3864"; ctx.fillText(txt, tx, ly + 4.8 * fs); ctx.restore();
  }

  function drawScene() {
    ctx.setTransform(ratio, 0, 0, ratio, -VIEW.x * ratio, -VIEW.y * ratio);
    ctx.clearRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#f4f8ff"); g.addColorStop(1, "#e3ecf9");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // lưới thảm cắt
    ctx.fillStyle = "#1f7a4d"; ctx.fillRect(0, 462, W, 58);
    ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 30) { ctx.beginPath(); ctx.moveTo(x, 462); ctx.lineTo(x - 14, H); ctx.stroke(); }
    for (let y = 478; y < H; y += 20) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // thân hộp carton
    ctx.fillStyle = CARD; ctx.strokeStyle = CARD_S; ctx.lineWidth = 2;
    rr(455, 440, 275, 22, 3); ctx.fill(); ctx.stroke();
    rr(455, 408, 16, 34, 3); ctx.fill(); ctx.stroke();
    ctx.globalAlpha = S.xray ? .38 : 1;
    rr(710, 95, 20, 347, 3); ctx.fill(); ctx.stroke();
    ctx.globalAlpha = 1;

    // 1) KHAY HỨNG NƯỚC (phía trước) – mực nước tăng dần khi nước chảy xuống
    const catchH = Math.max(4, Math.round(S.catchLvl * 32));
    const catchY = 438 - catchH;
    ctx.fillStyle = "rgba(215,238,255,.38)"; ctx.strokeStyle = "#7aaed0"; ctx.lineWidth = 2.4;
    rr(475, 398, 228, 42, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(90,175,235,.46)";
    ctx.fillRect(478, catchY, 222, catchH);
    ctx.strokeStyle = "rgba(255,255,255,.78)"; ctx.lineWidth = 1.5;
    S.ripples.forEach((r) => { ctx.globalAlpha = Math.max(0, r.a); ctx.beginPath(); ctx.ellipse(r.x, catchY, r.r * 1.6, r.r * .5, 0, 0, 7); ctx.stroke(); });
    ctx.globalAlpha = 1;

    // 2) CỐC CHỨA NƯỚC CẤP (phía sau) – mực nước giảm dần khi bơm hút
    const lowW = !S.waterOk;
    ctx.fillStyle = "rgba(215,238,255,.42)"; ctx.strokeStyle = "#6aa4cc"; ctx.lineWidth = 2.4;
    rr(736, 356, 94, 104, 6); ctx.fill(); ctx.stroke();
    const effSupply = S.water === "low" ? 0.14 : S.supplyLvl;
    const supplyH = Math.max(11, Math.round(effSupply * 83));
    const wy = 457 - supplyH;
    ctx.fillStyle = lowW ? "rgba(239,68,68,.30)" : "rgba(56,155,230,.56)";
    ctx.fillRect(739, wy, 88, supplyH);

    // 3) MÁY BƠM CHÌM MINI
    ctx.fillStyle = "#1e293b"; rr(760, 420, 42, 24, 4); ctx.fill();
    ctx.strokeStyle = S.pump ? (lowW ? "#ef4444" : "#7ec8ff") : "#64748b"; ctx.lineWidth = 3;
    ctx.save(); ctx.translate(781, 432); ctx.rotate(S.fan); ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.arc(0, 0, 7, 0, 7); ctx.stroke(); ctx.restore(); ctx.setLineDash([]);

    // ống dẫn nước
    ctx.strokeStyle = "rgba(120,190,235,.85)"; ctx.lineWidth = 7; ctx.lineJoin = "round"; ctx.lineCap = "round";
    ctx.beginPath();
    if (S.xray) {
      TUBE.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    } else {
      ctx.moveTo(781, 420); ctx.lineTo(781, 150); ctx.lineTo(730, 150);
    }
    ctx.stroke();
    if (S.flow && S.xray) {
      ctx.fillStyle = "#fff";
      for (let i = 0; i < 24; i++) {
        const p = tubePoint(i * (tl / 24) + performance.now() * .25 * S.flowS);
        ctx.beginPath(); ctx.arc(p[0], p[1], 2, 0, 7); ctx.fill();
      }
    }

    // ngăn khô phía trên chứa mạch điện
    ctx.fillStyle = S.xray ? "rgba(217,191,148,.2)" : CARD; ctx.strokeStyle = CARD_S; ctx.lineWidth = 2.5;
    rr(465, 95, 265, 115, 4); ctx.fill(); ctx.stroke();
    if (!S.xray) {
      ctx.strokeStyle = "rgba(169,141,92,.35)"; ctx.lineWidth = 1;
      for (let y = 112; y < 205; y += 14) { ctx.beginPath(); ctx.moveTo(469, y); ctx.lineTo(726, y); ctx.stroke(); }
      ctx.fillStyle = "#6b4f25"; ctx.font = "italic 600 15px Segoe UI, Arial";
      ctx.fillText("20cm", 482, 195); ctx.fillText("5cm", 688, 124);
    } else drawInside();

    // đầu vòi nước
    ctx.strokeStyle = "rgba(150,205,240,.95)"; ctx.lineWidth = 7; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(NOZ.x, 206); ctx.lineTo(NOZ.x, NOZ.y); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(NOZ.x - 1.5, 208); ctx.lineTo(NOZ.x - 1.5, NOZ.y - 2); ctx.stroke();

    // vùng phát hiện + cảm biến hồng ngoại
    const R = (S.flap === "blocked" ? 1.25 : S.range) * SC, a0 = Math.PI / 2 - .61, a1 = Math.PI / 2 + .61;
    ctx.beginPath(); ctx.moveTo(SENS.x, SENS.y); ctx.arc(SENS.x, SENS.y, R, a0, a1); ctx.closePath();
    ctx.fillStyle = S.detected ? "rgba(229,57,53,.28)" : "rgba(229,57,53,.10)"; ctx.fill();
    ctx.strokeStyle = S.detected ? "rgba(229,57,53,.9)" : "rgba(229,57,53,.45)";
    ctx.setLineDash([6, 5]); ctx.lineWidth = 1.6; ctx.stroke(); ctx.setLineDash([]);
    if (S.flap !== "blocked") {
      ctx.fillStyle = "rgba(160,30,30,.85)"; ctx.font = "700 " + Math.round(12 * fs) + "px Segoe UI, Arial"; ctx.textAlign = "center";
      for (let c = 1; c <= Math.floor(S.range); c++) {
        ctx.beginPath(); ctx.moveTo(SENS.x - 4, SENS.y + c * SC); ctx.lineTo(SENS.x + 4, SENS.y + c * SC);
        ctx.strokeStyle = "rgba(160,30,30,.6)"; ctx.lineWidth = 1; ctx.stroke();
        if (c % 2 === 1 || S.range <= 4) ctx.fillText(c, SENS.x + 13, SENS.y + c * SC + 4);
      }
      ctx.textAlign = "left";
    }
    ctx.fillStyle = "#1e6bd6"; rr(SENS.x - 17, 204, 34, 12, 3); ctx.fill();
    ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(SENS.x - 7, 215, 3.5, 0, 7); ctx.arc(SENS.x + 7, 215, 3.5, 0, 7); ctx.fill();
    ctx.fillStyle = S.detected ? "#22c55e" : "#94a3b8";
    ctx.shadowColor = S.detected ? "#22c55e" : "transparent"; ctx.shadowBlur = S.detected ? 12 : 0;
    ctx.beginPath(); ctx.arc(SENS.x + 13, 209, 3.4, 0, 7); ctx.fill(); ctx.shadowBlur = 0;

    // Vẽ mép bìa carton bị xơ/nhô ra che mắt cảm biến (Sự cố #2)
    if (S.flap === "blocked") {
      ctx.save();
      ctx.fillStyle = "#c8a977"; ctx.strokeStyle = "#8c6229"; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(558, 210); ctx.lineTo(566, 238); ctx.lineTo(604, 243); ctx.lineTo(610, 224); ctx.closePath();
      ctx.fill(); ctx.stroke();
      label("⚠ Mép bìa che mắt cảm biến (#2)", 584, 240, 446, 294, "right");
      ctx.restore();
    }

    // nhãn chú thích
    label("Cảm biến hồng ngoại", SENS.x - 17, 210, 444, 260, "right");
    label("Vòi nước", NOZ.x + 4, 232, 696, 260, "left");
    label("Khay hứng nước (trước)", 575, 438, 468, 490, "left");
    if (compact) {
      label("Cốc cấp & bơm (sau)", 782, 444, 858, 490, "right");
    } else {
      label("Cốc nước cấp & bơm chìm (sau)", 782, 444, 882, 490, "right");
      if (!S.xray) label("Ngăn khô chứa mạch điện", 520, 98, 520, 72);
    }
    if (S.chatter) {
      ctx.save();
      ctx.font = "800 " + Math.round(13 * fs) + "px Segoe UI, Arial";
      ctx.fillStyle = "#dc2626";
      ctx.fillText("⚡ TẠCH! TẠCH!", 634, 86);
      ctx.restore();
    }
    if (S.stemDelay) {
      ctx.save();
      const dtxt = S.delayLeft > 0
        ? "⏱ Mạch trễ 2,5s: còn " + S.delayLeft.toFixed(1).replace(".", ",") + "s"
        : (S.delayLatched ? "⏱ Đã đủ lượng 2,5s (rút tay để lần mới)" : "⏱ Mạch trễ 2,5s: Sẵn sàng");
      ctx.font = "700 " + Math.round(12 * fs) + "px Segoe UI, Arial";
      const tw = ctx.measureText(dtxt).width + 16;
      ctx.fillStyle = S.delayLeft > 0 ? "#0f766e" : "#1e3a8a";
      rr(VIEW.x + 8, VIEW.y + 36, tw, 23 * fs, 11); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.fillText(dtxt, VIEW.x + 16, VIEW.y + 36 + 15.5 * fs);
      ctx.restore();
    }
    drawChips();
    drawArm();

    // giọt nước
    ctx.fillStyle = "rgba(60,160,235,.95)";
    S.drops.forEach((p) => { ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * .8, p.r * 1.3, 0, 0, 7); ctx.fill(); });
    ctx.fillStyle = "rgba(120,200,250,.9)";
    S.splash.forEach((p) => { ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill(); });

    // đồng hồ khoảng cách
    if (S.dist != null && S.flap !== "blocked") {
      const txt = S.dist.toFixed(1).replace(".", ",") + " cm";
      const hx = S.hand.x, hy = S.hand.y - 30;
      ctx.strokeStyle = "rgba(31,56,100,.55)"; ctx.setLineDash([3, 3]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(SENS.x, SENS.y); ctx.lineTo(S.hand.x, S.hand.y - 14); ctx.stroke(); ctx.setLineDash([]);
      ctx.font = "700 " + Math.round(14 * fs) + "px Segoe UI, Arial"; const w = ctx.measureText(txt).width + 14;
      ctx.fillStyle = S.handDetected ? "#16a34a" : "#475569"; rr(hx - w / 2, hy - 20, w, 22 * fs, 8); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.fillText(txt, hx, hy - 4); ctx.textAlign = "left";
    }
  }

  function drawChips() {
    const items = [
      ["Cảm biến", S.flap === "blocked" ? "BÁO GIẢ (#2)" : (S.detected ? (gvOn() ? "CÓ TAY (LOW)" : "ĐÈN SÁNG") : (gvOn() ? "—" : "ĐÈN TẮT")), S.detected && S.flap !== "blocked"],
      ["Relay", S.chatter ? "TẠCH TẠCH!" : (gvOn() ? (S.relay ? "ĐÓNG" : "NGẮT") : (S.relay ? "HÚT" : "NHẢ")), S.relay && !S.chatter],
      ["Bơm", S.pump ? (!S.waterOk ? "KHÔ / LỌT KHÍ!" : (S.chatter ? "GIẬT CỤC" : "CHẠY")) : "DỪNG", S.pump && S.waterOk && !S.chatter]
    ];
    if (S.stemUsb) items.push(["Nguồn", "USB 5,0V", true]);
    const fz = Math.round(11.5 * fs), ph = Math.round(23 * fs);
    ctx.save(); ctx.font = "700 " + fz + "px Segoe UI, Arial"; ctx.textAlign = "left";
    let x = VIEW.x + 8; const y = VIEW.y + 8;
    items.forEach(([a, b, on]) => {
      const t = a + ": " + b, w = ctx.measureText(t).width + 14;
      const warn = (a === "Cảm biến" && S.flap === "blocked") || (a === "Relay" && S.chatter) || (a === "Bơm" && (S.chatter || (S.pump && !S.waterOk)));
      ctx.fillStyle = warn ? "#dc2626" : (on ? "#16a34a" : "rgba(71,85,105,.88)");
      rr(x, y, w, ph, ph / 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.fillText(t, x + 7, y + ph / 2 + fz * .35); x += w + 5;
    });
    ctx.restore();
  }

  function drawInside() {
    const on = S.relay, lit = on ? "#facc15" : "#555";
    const w = (pts, c, lw) => {
      ctx.strokeStyle = c; ctx.lineWidth = lw || 2.5;
      ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
    };
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    w([[554, 132], [570, 132]], "#d32f2f"); w([[554, 150], [570, 150]], "#222");
    w([[600, 132], [626, 132]], "#d32f2f"); w([[600, 150], [626, 150]], "#222");
    w([[586, 162], [586, 204]], S.detected ? "#22c55e" : "#2f8f55", 2.5);
    w([[594, 190], [642, 190], [642, 166]], S.detected ? "#22c55e" : "#2f8f55", 2.5);
    w([[688, 150], [704, 150], [704, 108]], on ? "#ef4444" : "#7a3a3a", 2.5);
    ctx.save(); ctx.shadowColor = on ? "#facc15" : "transparent"; ctx.shadowBlur = on ? 10 : 0;
    w([[704, 108], [762, 108], [762, 424]], on ? "#facc15" : "#6b6b6b", 2.5); ctx.restore();

    if (S.stemUsb) {
      // Nguồn USB 5VDC ổn định (Cải tiến STEM #2)
      ctx.fillStyle = "#0f172a"; rr(472, 114, 82, 50, 6); ctx.fill();
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#38bdf8"; ctx.font = "700 12px Segoe UI"; ctx.fillText("USB 5VDC", 483, 137);
      ctx.fillStyle = "#22c55e"; ctx.font = "600 10px Segoe UI"; ctx.fillText("ỔN ÁP 5,0V", 483, 153);
      ctx.fillStyle = "#0f766e"; ctx.font = "700 11px Segoe UI"; ctx.fillText("Cải tiến #2", 485, 181);
    } else {
      // hộp pin 3×AAA
      ctx.fillStyle = "#1f1f1f"; rr(472, 112, 82, 54, 4); ctx.fill();
      ctx.fillStyle = "#3a3a3a"; for (let i = 0; i < 3; i++) { rr(478 + i * 25, 118, 20, 42, 3); ctx.fill(); }
      ctx.fillStyle = S.battery === "new" ? "#22c55e" : S.battery === "weak" ? "#f59e0b" : "#ef4444";
      for (let i = 0; i < 3; i++) {
        rr(481 + i * 25, 124 + (S.battery === "new" ? 0 : S.battery === "weak" ? 14 : 28), 14, S.battery === "new" ? 30 : S.battery === "weak" ? 16 : 2, 2);
        ctx.fill();
      }
      ctx.fillStyle = "#4b3a1c"; ctx.font = "700 11px Segoe UI"; ctx.fillText("3×AAA", 495, 181);
    }
    // cút nối
    ctx.fillStyle = "#f4f4f4"; ctx.strokeStyle = "#999"; ctx.lineWidth = 1;
    rr(570, 124, 30, 16, 3); ctx.fill(); ctx.stroke();
    rr(570, 143, 30, 16, 3); ctx.fill(); ctx.stroke();
    // relay
    ctx.fillStyle = "#c62828"; rr(626, 112, 62, 54, 4); ctx.fill();
    ctx.fillStyle = "#1565c0"; rr(634, 120, 34, 30, 3); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "600 10px Segoe UI"; ctx.fillText("RELAY", 636, 163);
    ctx.fillStyle = lit; ctx.shadowColor = on ? "#facc15" : "transparent"; ctx.shadowBlur = on ? 10 : 0;
    ctx.beginPath(); ctx.arc(680, 120, 4, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = "#334"; ctx.font = "600 11px Segoe UI"; ctx.fillText("jumper " + S.jumper, 628, 180);
  }

  function drawArm() {
    const x = S.hand.x, y = S.hand.y;
    const W0 = { x: x - 36, y: y + 2 }, SH = { x: -50, y: Math.min(470, y + 70) };
    const skin = "#f1c27d", skinS = "#c48a4e";
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    const path = (p0, c, p1) => { ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.quadraticCurveTo(c.x, c.y, p1.x, p1.y); };
    const C = { x: (W0.x + SH.x) / 2 + 20, y: (W0.y + SH.y) / 2 + 10 };
    ctx.strokeStyle = skinS; ctx.lineWidth = 38; path(W0, C, SH); ctx.stroke();
    ctx.strokeStyle = skin; ctx.lineWidth = 34; path(W0, C, SH); ctx.stroke();
    const mid = { x: SH.x + (W0.x - SH.x) * .58, y: SH.y + (W0.y - SH.y) * .58 };
    ctx.strokeStyle = "#2d5da8"; ctx.lineWidth = 52; ctx.beginPath(); ctx.moveTo(SH.x, SH.y); ctx.lineTo(mid.x, mid.y); ctx.stroke();
    ctx.strokeStyle = "#3b72c4"; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(SH.x, SH.y); ctx.lineTo(mid.x, mid.y); ctx.stroke();
    ctx.fillStyle = skin; ctx.strokeStyle = skinS; ctx.lineWidth = 2;
    rr(x - 34, y - 15, 66, 30, 12); ctx.fill(); ctx.stroke();
    const f = [[-11, 31], [-3, 38], [5, 36], [13, 28]];
    f.forEach((a) => { rr(x + 24, y + a[0] - 4, a[1], 9, 4.5); ctx.fill(); ctx.stroke(); });
    ctx.beginPath(); ctx.ellipse(x - 2, y - 17, 15, 6, -.25, 0, 7); ctx.fill(); ctx.stroke();
    if (S.wet > 0) {
      ctx.fillStyle = "rgba(100,185,245," + Math.min(.45, S.wet / 3) + ")"; rr(x - 32, y - 15, 62, 14, 8); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.beginPath(); ctx.arc(x - 10, y - 9, 2, 0, 7); ctx.arc(x + 12, y - 7, 1.6, 0, 7); ctx.fill();
    }
  }

  /* ---------- TRẠNG THÁI CHẨN ĐOÁN ---------- */
  const el = { sensor: $("#stSensor"), out: $("#stOut"), relay: $("#stRelay"), pump: $("#stPump"), water: $("#stWater"), msg: $("#simMsg") };
  const last = {};
  const setSt = (key, text, cls) => {
    const k = text + cls; if (last[key] === k) return;
    last[key] = k; el[key].textContent = text; el[key].className = "st " + cls;
  };
  function status() {
    const d = S.dist;
    setSt("out", !S.powered ? "0 V (mất nguồn)" : S.detected ? "≈ 0 V" : (S.stemUsb ? "≈ 5 V" : "≈ 4,5 V"), S.detected ? "ok" : "off");
    if (!gvOn()) return statusHS();
    if (!S.powered) {
      setSt("sensor", "MẤT NGUỒN · đèn báo tắt", "bad");
    } else if (S.flap === "blocked") {
      setSt("sensor", "BỊ MÉP BÌA CHE · OUT thấp ~0V", "bad");
    } else {
      setSt("sensor", S.handDetected ? `CÓ TAY · OUT thấp ~0V (${d.toFixed(1).replace(".", ",")} cm)` : (d != null ? `Ngoài tầm (${d.toFixed(1).replace(".", ",")} cm)` : "Không có vật cản · OUT cao"), S.handDetected ? "ok" : "off");
    }
    setSt("relay", S.chatter ? "KÊU “TẠCH TẠCH”!" : (S.relay ? "ĐÓNG (COM–NO nối)" : "NGẮT"), S.chatter ? "bad" : (S.relay ? "ok" : "off"));
    setSt("pump", S.chatter ? "CHẠY GIẬT CỤC!" : (S.pump ? (!S.waterOk ? "CHẠY KHÔ / LỌT KHÍ!" : "CHẠY") : "DỪNG"), S.chatter || (S.pump && !S.waterOk) ? "bad" : (S.pump ? "ok" : "off"));
    setSt("water", S.chatter && S.waterOk ? "Nước phun giật cục, yếu" : (S.flow ? `Chảy đều (cốc cấp còn ${Math.round(S.supplyLvl * 100)}%)` : "Không có nước"), S.chatter ? "bad" : (S.flow ? "ok" : "off"));

    let m, cls = "good";
    if (!S.powered) {
      m = S.handInZone
        ? "⚠ Sự cố #1 & #4: Hộp pin đã hết nên cả cảm biến, relay và bơm đều mất nguồn – dù tay đã vào vùng phát hiện, đèn báo cảm biến vẫn không sáng, relay không đóng, bơm đứng yên. Kiểm tra chiều lắp pin, tiếp xúc lò xo hộp pin hoặc thay 3 pin AAA mới."
        : "⚠ Mạch đang mất nguồn (hết pin): cảm biến không hoạt động nên đưa tay vào cũng không có phản ứng. Hãy chọn “Pin mới” hoặc bật “Nguồn USB 5VDC ổn định”.";
      cls = "bad";
    } else if ((S.pump || S.chatter) && !S.waterOk) {
      m = S.supplyLvl < 0.22
        ? "⚠ Cốc nước cấp phía sau đã vơi dưới miệng hút bơm (Sự cố #5 – lọt khí / chạy khô)! Hãy nhấn nút “🔄 Đổ khay hứng → cốc cấp” bên dưới để châm lại nước sạch."
        : "⚠ Sự cố #5: Mực nước trong cốc cấp phía sau chưa ngập buồng bơm (lọt khí / chạy khô) – cần châm thêm nước sạch ngập hoàn toàn thân bơm!";
      cls = "bad";
    } else if (S.chatter) {
      m = "⚠ Sự cố #9: Điện áp pin 4,5V yếu bị sụt dưới ngưỡng giữ cuộn hút relay (5VDC) mỗi khi bơm khởi động → relay kêu “tạch tạch”, bơm chạy giật cục. Hãy thay 3 pin AAA mới hoặc bật thử “Nguồn USB 5VDC ổn định”!";
      cls = "bad";
    } else if (S.flap === "blocked") {
      m = "⚠ Sự cố #2: Mép lỗ bìa carton bị xơ/nhô ra che trước đầu thu – phát gây phản xạ tia hồng ngoại liên tục → dù rút tay ra bơm vẫn chạy không ngắt! Cần gọt phẳng mép lỗ khoét ở Bước 5.";
      cls = "bad";
    } else if (S.jumper === "H" && !S.detected && S.wantRelay) {
      m = "⚠ Mạch chạy ngược logic – cảm biến LM393 xuất mức thấp (LOW) khi có tay nên đặt jumper H làm rút tay bơm chạy! Hãy ngắt nguồn rồi đổi jumper về L.";
      cls = "bad";
    } else if (S.jumper === "H" && S.detected && !S.wantRelay) {
      m = "⚠ Mạch chạy ngược logic – đưa tay vào bơm lại dừng do jumper đang ở H. Ngắt nguồn rồi đổi jumper về L.";
      cls = "bad";
    } else if (S.stemDelay && S.delayLeft > 0) {
      m = `✨ Cải tiến STEM #1 đang hoạt động: Mạch tạo trễ giữ relay đóng thêm ${S.delayLeft.toFixed(1).replace(".", ",")}s (kể cả khi rút tay sớm) để định lượng nước ổn định 2,5 giây rồi tự ngắt!`;
    } else if (S.stemDelay && S.delayLatched && S.detected) {
      m = "✨ Mạch tạo trễ đã cấp đủ định lượng 2,5 giây nước và tự ngắt để tiết kiệm nước! Hãy rút tay ra rồi đưa vào lại cho lần tiếp theo.";
      cls = "idle";
    } else if (S.flow) {
      m = (S.stemUsb ? "✨ Cải tiến STEM #2 (Nguồn USB 5VDC ổn định): Cuộn hút relay được cấp đủ 5,0V nên đóng cực kỳ dứt khoát! " : "✔ Vận hành đúng nguyên lí: ")
        + "Tay vào vùng 1–" + S.range.toString().replace(".", ",") + " cm → OUT xuống LOW → relay đóng COM–NO → bơm hút nước từ cốc cấp sau chảy ra vòi xuống khay hứng trước.";
    } else if (!S.detected) {
      m = "Chưa có tay trong vùng phát hiện → OUT mức cao → relay ngắt → bơm dừng. Đưa tay vào khoảng 3–6cm dưới cảm biến để thử.";
      cls = "idle";
    } else {
      m = "Cảm biến đang phát hiện tay (OUT mức thấp) nhưng bơm chưa chạy – hãy kiểm tra jumper H/L, nguồn và mực nước trong cốc cấp.";
    }
    if (last.msg !== m) { last.msg = m; el.msg.textContent = m; el.msg.className = "msg " + cls; }
  }

  // Góc Học sinh: chỉ nêu hiện tượng quan sát được, để HS tự tìm nguyên nhân
  function statusHS() {
    setSt("sensor", S.detected ? "Đèn SÁNG" : "Đèn TẮT", S.detected ? "ok" : "off");
    setSt("relay", S.chatter ? "Kêu tạch tạch" : S.relay ? "HÚT" : "NHẢ", S.chatter ? "bad" : S.relay ? "ok" : "off");
    setSt("pump", S.chatter ? "Giật cục" : S.pump ? "CHẠY" : "DỪNG", S.chatter ? "bad" : S.pump ? "ok" : "off");
    setSt("water", S.chatter ? "Chảy ngắt quãng" : S.flow ? "Đang chảy" : "Không chảy", S.chatter ? "bad" : S.flow ? "ok" : "off");
    let m = `${S.detected ? "Có tay" : "Không có tay"}, jumper ${S.jumper}: bơm ${S.chatter ? "chạy giật cục" : S.pump ? "chạy" : "dừng"}.`;
    if (S.stemDelay) m += S.delayLeft > 0 ? ` Mạch trễ còn ${S.delayLeft.toFixed(1).replace(".", ",")} giây.` : " Mạch trễ đang chờ lần đưa tay mới.";
    if (last.msg !== m) { last.msg = m; el.msg.textContent = m; el.msg.className = "msg idle"; }
  }

  /* ---------- VÒNG LẶP ---------- */
  let tPrev = performance.now(), visible = true;
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { threshold: 0.05 }).observe(cv);
  function frame(t) {
    const dt = Math.min(0.05, (t - tPrev) / 1000); tPrev = t;
    if (visible) { update(dt); drawScene(); status(); syncSliders(); }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
