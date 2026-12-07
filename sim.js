/* ===== MÔ PHỎNG TƯƠNG TÁC: CÁNH TAY – MÁY RỬA TAY TỰ ĐỘNG ===== */
(function () {
  const cv = document.getElementById("simCanvas");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const W = 900, H = 520, SC = 28;                      // 1 cm = 28 px
  const ratio = Math.min(2.5, window.devicePixelRatio || 1);
  const coarse = window.matchMedia && matchMedia("(pointer: coarse)").matches;
  // Khung nhìn: màn hình hẹp (điện thoại) được phóng to vào vùng máy
  let VIEW = { x: 0, y: 0, w: W, h: H }, compact = false, fs = 1, inited = false;
  function applyView() {
    const c = cv.parentElement.clientWidth < 620;
    if (inited && c === compact) return;
    inited = true;
    compact = c; fs = c ? 1.3 : 1;
    VIEW = c ? { x: 170, y: 40, w: 640, h: 480 } : { x: 0, y: 0, w: W, h: H };
    cv.width = VIEW.w * ratio; cv.height = VIEW.h * ratio;
    cv.style.aspectRatio = VIEW.w + " / " + VIEW.h;
  }
  applyView();
  if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(applyView)).observe(cv.parentElement); else window.addEventListener("resize", applyView);

  const SENS = { x: 600, y: 216 };                      // mắt cảm biến (mặt dưới ngăn mạch)
  const NOZ = { x: 665, y: 238 };                       // đầu vòi
  const REST = { x: 190, y: 360 };
  const TUBE = [[730, 428], [748, 428], [748, 150], [665, 150], [665, 238]];
  const TUBE_LEN = [];
  let tl = 0;
  for (let i = 1; i < TUBE.length; i++) { tl += Math.hypot(TUBE[i][0] - TUBE[i - 1][0], TUBE[i][1] - TUBE[i - 1][1]); TUBE_LEN.push(tl); }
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
    range: 6, jumper: "L", battery: "new", water: "ok", xray: false, auto: false, autoT: 0,
    drops: [], splash: [], ripples: [], acc: 0, wet: 0, fan: 0, flowS: 0,
    detected: false, dist: null, relay: false, pump: false, flow: false, pointerIn: false
  };

  /* ---------- ĐIỀU KHIỂN ---------- */
  const $ = (s) => document.querySelector(s);
  const clampTarget = (x, y) => {
    x = Math.max(50, Math.min(870, x)); y = Math.max(120, Math.min(446, y));
    if (x > 462 && y < 232) y = 232;
    return { x, y };
  };
  S.touchDirect = false;
  const toLogical = (e) => {
    const r = cv.getBoundingClientRect(), k = VIEW.w / r.width;
    const off = e.pointerType === "mouse" ? 0 : 64 * k;            // cảm ứng: tay nằm phía trên ngón để không bị che
    return clampTarget(VIEW.x + (e.clientX - r.left) * k, VIEW.y + (e.clientY - r.top) * k - off);
  };
  const usable = (e) => e.pointerType === "mouse" || e.pointerType === "pen" || S.touchDirect;
  cv.addEventListener("pointermove", (e) => {
    if (S.auto || !usable(e)) return;
    if (e.pointerType === "mouse" || e.buttons || e.pressure > 0) { S.target = toLogical(e); hideHint(); }
  });
  cv.addEventListener("pointerdown", (e) => { if (S.auto || !usable(e)) return; try { cv.setPointerCapture(e.pointerId); } catch (_) {} S.target = toLogical(e); hideHint(); });
  cv.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && !S.auto) S.target = { x: REST.x, y: REST.y }; });
  const hint = $("#simHint");
  if (hint && coarse) hint.textContent = "👇 Dùng nút và thanh trượt bên dưới để đưa tay vào / rút tay ra";
  function hideHint() { if (hint) hint.style.opacity = 0; }
  setTimeout(hideHint, 7000);

  /* --- điều khiển cho điện thoại: nút + thanh trượt --- */
  const sP = $("#simP"), sH = $("#simH"); let sliding = false;
  const X1 = 640, YB = 440, YR = 160;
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
    if (+sP.value !== p) sP.value = p; if (+sH.value !== h) sH.value = h;
    $("#simPv").textContent = p + "%"; $("#simHv").textContent = h + "%";
  }
  function refreshNow() { updateLogic(); drawScene(); status(); syncSliders(); }
  $("#simIn").onclick = () => { stopAuto(); sP.value = 98; sH.value = 50; S.target = fromSliders(); hideHint(); refreshNow(); };
  $("#simOut").onclick = () => { stopAuto(); sP.value = 0; S.target = fromSliders(); refreshNow(); };
  $("#simTouch").onclick = (e) => {
    S.touchDirect = !S.touchDirect;
    cv.style.touchAction = S.touchDirect ? "none" : "pan-y";
    e.target.textContent = "☝ Kéo tay trực tiếp trên hình: " + (S.touchDirect ? "Bật" : "Tắt");
    e.target.classList.toggle("primary", S.touchDirect);
  };

  const seg = (id, key) => {
    document.querySelectorAll(`#${id} button`).forEach((b) => b.onclick = () => {
      document.querySelectorAll(`#${id} button`).forEach((x) => x.classList.toggle("on", x === b));
      S[key] = b.dataset.v;
      refreshNow();
    });
  };
  seg("simJumper", "jumper"); seg("simBatt", "battery"); seg("simWater", "water");
  const onRange = (e) => { S.range = +e.target.value; $("#simRangeVal").textContent = S.range.toString().replace(".", ",") + " cm"; refreshNow(); };
  $("#simRange").oninput = onRange;
  $("#simRange").onchange = onRange;
  $("#simXray").onchange = (e) => { S.xray = e.target.checked; refreshNow(); };
  $("#simAuto").onclick = (e) => {
    S.auto = !S.auto; S.autoT = 0;
    e.target.textContent = S.auto ? "⏹ Dừng tự động" : "▶ Tự động trình diễn";
    if (!S.auto) S.target = { x: REST.x, y: REST.y };
  };
  $("#simReset").onclick = () => {
    S.target = { x: REST.x, y: REST.y }; S.hand = { x: REST.x, y: REST.y };
    S.auto = false; $("#simAuto").textContent = "▶ Tự động trình diễn";
    [["simJumper", "L"], ["simBatt", "new"], ["simWater", "ok"]].forEach(([id, v]) => {
      document.querySelectorAll(`#${id} button`).forEach((b) => b.classList.toggle("on", b.dataset.v === v));
    });
    S.jumper = "L"; S.battery = "new"; S.water = "ok";
    $("#simRange").value = 6; $("#simRange").oninput({ target: $("#simRange") });
    $("#simXray").checked = false; S.xray = false;
  };

  /* ---------- LOGIC MÁY ---------- */
  function updateLogic() {
    const px = S.hand.x, py = S.hand.y - 14;
    const dx = px - SENS.x, dy = py - SENS.y;
    const inCone = dy > 0 && Math.atan2(Math.abs(dx), dy) <= 0.61;
    const d = Math.hypot(dx, dy) / SC;
    S.dist = inCone ? d : null;
    S.detected = inCone && d >= 1 && d <= S.range;
    const outLow = S.detected;                          // ngõ ra OUT mức thấp khi có vật cản
    S.relay = S.jumper === "L" ? outLow : !outLow;
    S.pump = S.relay && S.battery !== "dead";
    S.flow = S.pump && S.water === "ok";
    S.flowS = S.battery === "new" ? 1 : 0.35;
  }

  /* ---------- CẬP NHẬT ---------- */
  function update(dt) {
    if (S.auto) {
      S.autoT = (S.autoT + dt) % 9;
      const t = S.autoT, ease = (k) => k * k * (3 - 2 * k);
      const a = REST, b = { x: 632, y: 318 };
      if (t < 2) S.target = lerpP(a, b, ease(t / 2));
      else if (t < 5.2) S.target = { x: b.x + Math.sin(t * 2) * 6, y: b.y + Math.sin(t * 3) * 4 };
      else if (t < 7) S.target = lerpP(b, a, ease((t - 5.2) / 1.8));
      else S.target = a;
    }
    const k = 1 - Math.exp(-14 * dt);
    S.hand.x += (S.target.x - S.hand.x) * k; S.hand.y += (S.target.y - S.hand.y) * k;
    updateLogic();

    if (S.flow && !S.prevFlow && coarse && navigator.vibrate) { try { navigator.vibrate(30); } catch (_) {} }
    S.prevFlow = S.flow;
    S.fan += (S.pump ? 22 : 0) * dt;
    if (S.flow) {
      S.acc += (S.battery === "new" ? 120 : 28) * dt;
      while (S.acc >= 1) {
        S.acc -= 1;
        S.drops.push({
          x: NOZ.x + (Math.random() - .5) * 2.4, y: NOZ.y,
          vx: (Math.random() - .5) * 14 - (S.battery === "new" ? 0 : 18),
          vy: S.battery === "new" ? 90 + Math.random() * 40 : 8, r: 2.6 + Math.random() * 1.2
        });
      }
    } else S.acc = 0;

    const palmTop = S.hand.y - 14;
    for (let i = S.drops.length - 1; i >= 0; i--) {
      const p = S.drops[i];
      p.vy += 1150 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.y >= palmTop && p.y <= palmTop + 16 && p.x >= S.hand.x - 34 && p.x <= S.hand.x + 70) {
        for (let n = 0; n < 3; n++) S.splash.push({ x: p.x, y: palmTop, vx: (Math.random() - .5) * 140, vy: -60 - Math.random() * 90, life: .5 });
        S.wet = 1.6; S.drops.splice(i, 1); continue;
      }
      if (p.y >= 412 && p.x > 492 && p.x < 745) {
        S.ripples.push({ x: p.x, y: 412, r: 2, a: .8 }); S.drops.splice(i, 1); continue;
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
    ctx.font = "700 " + Math.round(14 * fs) + "px Segoe UI, Arial"; ctx.textAlign = align || "left";
    const tw = ctx.measureText(txt).width, tx = lx + (align === "right" ? -6 : 6), x0 = align === "right" ? tx - tw - 6 : tx - 6, ph = Math.round(22 * fs);
    ctx.fillStyle = "rgba(255,255,255,.93)"; rr(x0, ly - ph / 2, tw + 12, ph, 7); ctx.fill();
    ctx.fillStyle = "#1f3864"; ctx.fillText(txt, tx, ly + 5 * fs); ctx.restore();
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

    // đế + tường sau
    ctx.fillStyle = CARD; ctx.strokeStyle = CARD_S; ctx.lineWidth = 2;
    rr(430, 440, 330, 22, 3); ctx.fill(); ctx.stroke();
    ctx.globalAlpha = S.xray ? .35 : 1; rr(735, 95, 25, 347, 3); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1;

    // khay + nước
    const lowW = S.water !== "ok";
    ctx.fillStyle = "rgba(210,235,255,.32)"; ctx.strokeStyle = "#8fb8d6"; ctx.lineWidth = 2.5;
    rr(484, 396, 266, 46, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(70,165,230,.55)"; const wy = lowW ? 432 : 412;
    ctx.fillRect(487, wy, 260, 438 - wy);
    ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.5;
    S.ripples.forEach((r) => { ctx.globalAlpha = Math.max(0, r.a); ctx.beginPath(); ctx.ellipse(r.x, wy, r.r * 1.6, r.r * .5, 0, 0, 7); ctx.stroke(); });
    ctx.globalAlpha = 1;

    // bơm chìm
    ctx.fillStyle = "#222"; rr(696, 416, 40, 22, 4); ctx.fill();
    ctx.strokeStyle = S.pump ? (lowW ? "#ef4444" : "#7ec8ff") : "#666"; ctx.lineWidth = 3;
    ctx.save(); ctx.translate(716, 427); ctx.rotate(S.fan); ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.arc(0, 0, 7, 0, 7); ctx.stroke(); ctx.restore(); ctx.setLineDash([]);

    // ống (chế độ xuyên thấu) + dòng nước trong ống
    if (S.xray) {
      ctx.strokeStyle = "rgba(120,190,235,.8)"; ctx.lineWidth = 7; ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.beginPath(); TUBE.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
      if (S.flow) {
        ctx.fillStyle = "#fff";
        for (let i = 0; i < 26; i++) { const p = tubePoint(i * (tl / 26) + performance.now() * .25 * S.flowS); ctx.beginPath(); ctx.arc(p[0], p[1], 2, 0, 7); ctx.fill(); }
      }
    }

    // ngăn mạch điện (khối trên)
    ctx.fillStyle = S.xray ? "rgba(217,191,148,.2)" : CARD; ctx.strokeStyle = CARD_S; ctx.lineWidth = 2.5;
    rr(470, 95, 290, 115, 4); ctx.fill(); ctx.stroke();
    if (!S.xray) {
      ctx.strokeStyle = "rgba(169,141,92,.35)"; ctx.lineWidth = 1;
      for (let y = 112; y < 205; y += 14) { ctx.beginPath(); ctx.moveTo(474, y); ctx.lineTo(756, y); ctx.stroke(); }
      ctx.fillStyle = "#6b4f25"; ctx.font = "italic 600 15px Segoe UI, Arial"; ctx.fillText("20cm", 486, 195); ctx.fillText("5cm", 716, 124);
    } else drawInside();

    // vòi nước (đầu ống thò ra mặt dưới)
    ctx.strokeStyle = "rgba(150,205,240,.95)"; ctx.lineWidth = 7; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(NOZ.x, 206); ctx.lineTo(NOZ.x, NOZ.y); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(NOZ.x - 1.5, 208); ctx.lineTo(NOZ.x - 1.5, NOZ.y - 2); ctx.stroke();

    // vùng phát hiện + cảm biến
    const R = S.range * SC, a0 = Math.PI / 2 - .61, a1 = Math.PI / 2 + .61;
    ctx.beginPath(); ctx.moveTo(SENS.x, SENS.y); ctx.arc(SENS.x, SENS.y, R, a0, a1); ctx.closePath();
    ctx.fillStyle = S.detected ? "rgba(229,57,53,.26)" : "rgba(229,57,53,.10)"; ctx.fill();
    ctx.strokeStyle = S.detected ? "rgba(229,57,53,.9)" : "rgba(229,57,53,.45)"; ctx.setLineDash([6, 5]); ctx.lineWidth = 1.6; ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = "rgba(160,30,30,.85)"; ctx.font = "700 " + Math.round(12 * fs) + "px Segoe UI, Arial"; ctx.textAlign = "center";
    for (let c = 1; c <= Math.floor(S.range); c++) {
      ctx.beginPath(); ctx.moveTo(SENS.x - 4, SENS.y + c * SC); ctx.lineTo(SENS.x + 4, SENS.y + c * SC); ctx.strokeStyle = "rgba(160,30,30,.6)"; ctx.lineWidth = 1; ctx.stroke();
      if (c % 2 === 1 || S.range <= 4) ctx.fillText(c, SENS.x + 13, SENS.y + c * SC + 4);
    }
    ctx.textAlign = "left";
    ctx.fillStyle = "#1e6bd6"; rr(SENS.x - 17, 204, 34, 12, 3); ctx.fill();
    ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(SENS.x - 7, 215, 3.5, 0, 7); ctx.arc(SENS.x + 7, 215, 3.5, 0, 7); ctx.fill();
    ctx.fillStyle = S.detected ? "#22c55e" : "#94a3b8"; ctx.shadowColor = S.detected ? "#22c55e" : "transparent"; ctx.shadowBlur = S.detected ? 12 : 0;
    ctx.beginPath(); ctx.arc(SENS.x + 13, 209, 3.4, 0, 7); ctx.fill(); ctx.shadowBlur = 0;

    // nhãn
    label("Cảm biến hồng ngoại", SENS.x - 17, 210, 450, 262, "right");
    if (compact) { label("Vòi nước", NOZ.x + 4, 232, 805, 262, "right"); label("Bơm chìm", 716, 430, 805, 486, "right"); }
    else { label("Vòi nước", NOZ.x + 4, 232, 790, 262); label("Bơm chìm", 716, 430, 780, 480); }
    label("Khay hứng nước", 600, 440, 560, 490, "left");
    if (!S.xray && !compact) label("Ngăn mạch điện (bìa carton)", 520, 98, 520, 72);
    drawChips();

    drawArm();

    // giọt nước
    ctx.fillStyle = "rgba(60,160,235,.95)";
    S.drops.forEach((p) => { ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r * .8, p.r * 1.3, 0, 0, 7); ctx.fill(); });
    ctx.fillStyle = "rgba(120,200,250,.9)";
    S.splash.forEach((p) => { ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7); ctx.fill(); });

    // đồng hồ khoảng cách
    if (S.dist != null) {
      const txt = S.dist.toFixed(1).replace(".", ",") + " cm";
      const hx = S.hand.x, hy = S.hand.y - 30;
      ctx.strokeStyle = "rgba(31,56,100,.55)"; ctx.setLineDash([3, 3]); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(SENS.x, SENS.y); ctx.lineTo(S.hand.x, S.hand.y - 14); ctx.stroke(); ctx.setLineDash([]);
      ctx.font = "700 " + Math.round(14 * fs) + "px Segoe UI, Arial"; const w = ctx.measureText(txt).width + 14;
      ctx.fillStyle = S.detected ? "#16a34a" : "#475569"; rr(hx - w / 2, hy - 20, w, 22 * fs, 8); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.fillText(txt, hx, hy - 4); ctx.textAlign = "left";
    }
  }

  function drawChips() {
    const items = [["Cảm biến", S.detected ? "CÓ TAY" : "—", S.detected], ["Relay", S.relay ? "ĐÓNG" : "NGẮT", S.relay], ["Bơm", S.pump ? (S.water !== "ok" ? "KHÔ!" : "CHẠY") : "DỪNG", S.pump && S.water === "ok"]];
    const fz = Math.round(12 * fs), ph = Math.round(24 * fs);
    ctx.save(); ctx.font = "700 " + fz + "px Segoe UI, Arial"; ctx.textAlign = "left";
    let x = VIEW.x + 8; const y = VIEW.y + 8;
    items.forEach(([a, b, on]) => {
      const t = a + ": " + b, w = ctx.measureText(t).width + 16;
      ctx.fillStyle = on ? "#16a34a" : "rgba(71,85,105,.88)"; rr(x, y, w, ph, ph / 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.fillText(t, x + 8, y + ph / 2 + fz * .35); x += w + 6;
    });
    ctx.restore();
  }

  function drawInside() {
    const on = S.relay, lit = on ? "#facc15" : "#555";
    // dây
    const w = (pts, c, lw) => { ctx.strokeStyle = c; ctx.lineWidth = lw || 2.5; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); };
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    w([[568, 132], [584, 132]], "#d32f2f"); w([[568, 150], [584, 150]], "#222");
    w([[614, 132], [640, 132]], "#d32f2f"); w([[614, 150], [640, 150]], "#222");
    w([[599, 165], [599, 204]], S.detected ? "#22c55e" : "#2f8f55", 2.5);                 // OUT
    w([[610, 190], [655, 190], [655, 166]], S.detected ? "#22c55e" : "#2f8f55", 2.5);   // OUT → IN
    w([[700, 150], [724, 150], [724, 108]], on ? "#ef4444" : "#7a3a3a", 2.5);
    ctx.save(); ctx.shadowColor = on ? "#facc15" : "transparent"; ctx.shadowBlur = on ? 10 : 0;
    w([[754, 108], [754, 436], [736, 436]], on ? "#facc15" : "#6b6b6b", 2.5); ctx.restore();
    // hộp pin
    ctx.fillStyle = "#1f1f1f"; rr(482, 112, 86, 54, 4); ctx.fill();
    ctx.fillStyle = "#3a3a3a"; for (let i = 0; i < 3; i++) { rr(488 + i * 26, 118, 22, 42, 3); ctx.fill(); }
    ctx.fillStyle = S.battery === "new" ? "#22c55e" : S.battery === "weak" ? "#f59e0b" : "#ef4444";
    for (let i = 0; i < 3; i++) { rr(492 + i * 26, 124 + (S.battery === "new" ? 0 : S.battery === "weak" ? 14 : 28), 14, S.battery === "new" ? 30 : S.battery === "weak" ? 16 : 2, 2); ctx.fill(); }
    ctx.fillStyle = "#4b3a1c"; ctx.font = "700 11px Segoe UI"; ctx.fillText("3×AAA", 505, 181);
    // cút nối
    ctx.fillStyle = "#f4f4f4"; ctx.strokeStyle = "#999"; ctx.lineWidth = 1; rr(584, 124, 30, 16, 3); ctx.fill(); ctx.stroke(); rr(584, 143, 30, 16, 3); ctx.fill(); ctx.stroke();
    // relay
    ctx.fillStyle = "#c62828"; rr(640, 112, 62, 54, 4); ctx.fill();
    ctx.fillStyle = "#1565c0"; rr(648, 120, 34, 30, 3); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "600 10px Segoe UI"; ctx.fillText("RELAY", 650, 163);
    ctx.fillStyle = lit; ctx.shadowColor = on ? "#facc15" : "transparent"; ctx.shadowBlur = on ? 10 : 0;
    ctx.beginPath(); ctx.arc(694, 120, 4, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = "#334"; ctx.font = "600 11px Segoe UI"; ctx.fillText("jumper " + S.jumper, 642, 180);
  }

  function drawArm() {
    const x = S.hand.x, y = S.hand.y;
    const W0 = { x: x - 36, y: y + 2 }, SH = { x: -50, y: Math.min(470, y + 70) };
    const skin = "#f1c27d", skinS = "#c48a4e";
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    // cẳng tay
    const path = (p0, c, p1) => { ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.quadraticCurveTo(c.x, c.y, p1.x, p1.y); };
    const C = { x: (W0.x + SH.x) / 2 + 20, y: (W0.y + SH.y) / 2 + 10 };
    ctx.strokeStyle = skinS; ctx.lineWidth = 38; path(W0, C, SH); ctx.stroke();
    ctx.strokeStyle = skin; ctx.lineWidth = 34; path(W0, C, SH); ctx.stroke();
    // tay áo (xanh) phủ nửa gần vai
    const mid = { x: SH.x + (W0.x - SH.x) * .58, y: SH.y + (W0.y - SH.y) * .58 };
    ctx.strokeStyle = "#2d5da8"; ctx.lineWidth = 52; ctx.beginPath(); ctx.moveTo(SH.x, SH.y); ctx.lineTo(mid.x, mid.y); ctx.stroke();
    ctx.strokeStyle = "#3b72c4"; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(SH.x, SH.y); ctx.lineTo(mid.x, mid.y); ctx.stroke();
    // bàn tay
    ctx.fillStyle = skin; ctx.strokeStyle = skinS; ctx.lineWidth = 2;
    rr(x - 34, y - 15, 66, 30, 12); ctx.fill(); ctx.stroke();
    const f = [[-11, 31], [-3, 38], [5, 36], [13, 28]];
    f.forEach((a) => { rr(x + 24, y + a[0] - 4, a[1], 9, 4.5); ctx.fill(); ctx.stroke(); });
    ctx.beginPath(); ctx.ellipse(x - 2, y - 17, 15, 6, -.25, 0, 7); ctx.fill(); ctx.stroke();          // ngón cái
    if (S.wet > 0) {
      ctx.fillStyle = "rgba(100,185,245," + Math.min(.45, S.wet / 3) + ")"; rr(x - 32, y - 15, 62, 14, 8); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.beginPath(); ctx.arc(x - 10, y - 9, 2, 0, 7); ctx.arc(x + 12, y - 7, 1.6, 0, 7); ctx.fill();
    }
  }

  /* ---------- TRẠNG THÁI ---------- */
  const el = { sensor: $("#stSensor"), relay: $("#stRelay"), pump: $("#stPump"), water: $("#stWater"), msg: $("#simMsg") };
  const last = {};
  const setSt = (key, text, cls) => { const k = text + cls; if (last[key] === k) return; last[key] = k; el[key].textContent = text; el[key].className = "st " + cls; };
  function status() {
    const d = S.dist;
    setSt("sensor", S.detected ? `CÓ TAY · OUT thấp (${d.toFixed(1).replace(".", ",")} cm)` : (d != null ? `Ngoài tầm (${d.toFixed(1).replace(".", ",")} cm)` : "Không có vật cản · OUT cao"), S.detected ? "ok" : "off");
    setSt("relay", S.relay ? "ĐÓNG (COM–NO nối)" : "NGẮT", S.relay ? "ok" : "off");
    setSt("pump", S.pump ? (S.water !== "ok" ? "CHẠY KHÔ!" : "CHẠY") : "DỪNG", S.pump ? (S.water !== "ok" ? "bad" : "ok") : "off");
    setSt("water", S.flow ? (S.battery === "new" ? "Nước chảy mạnh" : "Nước chảy yếu") : "Không có nước", S.flow ? "ok" : "off");
    let m, cls = "good";
    if (S.pump && S.water !== "ok") { m = "⚠ Bơm chạy khô – bơm chìm phải ngập nước. Chọn lại “Nước: Đủ”."; cls = "bad"; }
    else if (S.jumper === "H" && !S.detected && S.relay) { m = "⚠ Jumper đặt sai (H): relay đóng khi KHÔNG có tay → bơm chạy liên tục. Đổi về L."; cls = "bad"; }
    else if (S.jumper === "H" && S.detected && !S.relay) { m = "⚠ Jumper đặt sai (H): có tay mà relay lại ngắt (chạy ngược). Đổi về L."; cls = "bad"; }
    else if (S.detected && S.battery === "dead") { m = "⚠ Cảm biến đã thấy tay, relay đóng nhưng pin hết nên bơm không chạy. Thay pin mới."; cls = "bad"; }
    else if (S.flow && S.battery === "weak") { m = "Pin yếu: nước chảy nhỏ giọt, lực bơm giảm."; cls = "warn"; }
    else if (S.flow) { m = "✔ Đúng nguyên lý: tay vào vùng 1–" + S.range.toString().replace(".", ",") + " cm → OUT đổi mức → relay đóng → bơm chạy → nước chảy."; }
    else if (!S.detected) { m = "Chưa có tay trong vùng phát hiện → relay ngắt → nước dừng. Rút tay ra là nước tắt."; cls = "idle"; }
    else { m = "Đang phát hiện tay."; }
    if (last.msg !== m) { last.msg = m; el.msg.textContent = m; el.msg.className = "msg " + cls; }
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
