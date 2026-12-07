/*! Mô phỏng tương tác máy rửa tay tự động | Thiết kế & lập trình: Võ Thành Long (Nhóm 4 – SPCN, HCM-UTE) */
/* ===== MÔ PHỎNG TƯƠNG TÁC: CÁNH TAY – MÁY RỬA TAY TỰ ĐỘNG ===== */
(function () {
  const cv = document.getElementById("simCanvas");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const W = 900, H = 520, SC = 28;                      // 1 cm = 28 px
  const ratio = Math.min(2.5, window.devicePixelRatio || 1);
  const coarse = window.matchMedia && matchMedia("(pointer: coarse)").matches;
  // Khung nhìn: màn hình hẹp (điện thoại) được phóng to vào vùng máy (gồm cả khay trước và cốc cấp nước sau)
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
  if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(applyView)).observe(cv.parentElement); else window.addEventListener("resize", applyView);

  const SENS = { x: 586, y: 216 };                      // mắt cảm biến (mặt dưới tấm che ngăn trên)
  const NOZ = { x: 648, y: 238 };                       // đầu vòi hướng thẳng vào lòng khay hứng
  const REST = { x: 225, y: 360 };
  // Ống nước 6mm: từ bơm chìm trong cốc cấp phía sau → xuyên vách đứng vào ngăn trên → luồn xuống đầu vòi
  const TUBE = [[781, 420], [781, 150], [648, 150], [648, 238]];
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
    detected: false, dist: null, wantRelay: false, chatter: false, relay: false, pump: false, flow: false, pointerIn: false
  };

  /* ---------- ĐIỀU KHIỂN ---------- */
  const $ = (s) => document.querySelector(s);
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
    if (+sP.value !== p) sP.value = p; if (+sH.value !== h) sH.value = h;
    $("#simPv").textContent = p + "%"; $("#simHv").textContent = h + "%";
  }
  function refreshNow() { updateLogic(); drawScene(); status(); syncSliders(); }
  $("#simIn").onclick = () => { stopAuto(); sP.value = 96; sH.value = 52; S.target = fromSliders(); hideHint(); refreshNow(); };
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
    const outLow = S.detected;                          // IC LM393: ngõ ra OUT xuống mức thấp (LOW ~0V) khi có vật cản
    S.wantRelay = S.jumper === "L" ? outLow : !outLow;
    // Bảng 6 mục 9: Pin yếu làm áp 4,5V sụt dưới ngưỡng giữ cuộn hút relay 5VDC mỗi khi bơm khởi động → kêu "tạch tạch", giật cục
    S.chatter = S.wantRelay && S.battery === "weak";
    const pulseOn = Math.floor(performance.now() / 170) % 2 === 0;
    S.relay = S.battery === "dead" ? false : (S.chatter ? pulseOn : S.wantRelay);
    S.pump = S.relay && S.battery !== "dead";
    S.flow = S.pump && S.water === "ok";
    S.flowS = S.battery === "new" ? 1 : 0.4;
  }

  /* ---------- CẬP NHẬT ---------- */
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
    updateLogic();

    if (S.flow && !S.prevFlow && coarse && navigator.vibrate) { try { navigator.vibrate(30); } catch (_) {} }
    S.prevFlow = S.flow;
    S.fan += (S.pump ? 22 : 0) * dt;
    if (S.flow) {
      S.acc += (S.battery === "new" ? 120 : 42) * dt;
      while (S.acc >= 1) {
        S.acc -= 1;
        S.drops.push({
          x: NOZ.x + (Math.random() - .5) * 2.4, y: NOZ.y,
          vx: (Math.random() - .5) * 14,
          vy: S.battery === "new" ? 90 + Math.random() * 40 : 18, r: 2.6 + Math.random() * 1.2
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
      if (p.y >= 426 && p.x > 480 && p.x < 694) {
        S.ripples.push({ x: p.x, y: 426, r: 2, a: .8 }); S.drops.splice(i, 1); continue;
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

    // thân hộp carton: tấm đáy (20×20cm), gờ chắn trước (20×5cm), vách ngăn đứng chia khoang trước / cốc nước sau
    ctx.fillStyle = CARD; ctx.strokeStyle = CARD_S; ctx.lineWidth = 2;
    rr(455, 440, 275, 22, 3); ctx.fill(); ctx.stroke();                                 // tấm đáy
    rr(455, 408, 16, 34, 3); ctx.fill(); ctx.stroke();                                  // gờ chắn trước 20×5cm
    ctx.globalAlpha = S.xray ? .38 : 1;
    rr(710, 95, 20, 347, 3); ctx.fill(); ctx.stroke();                                  // vách ngăn đứng
    ctx.globalAlpha = 1;

    // 1) KHAY HỨNG NƯỚC (hộp nhựa trong đặt ở khoang dưới phía trước – chỉ hứng nước từ vòi)
    ctx.fillStyle = "rgba(215,238,255,.38)"; ctx.strokeStyle = "#7aaed0"; ctx.lineWidth = 2.4;
    rr(475, 398, 228, 42, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(90,175,235,.42)";
    ctx.fillRect(478, 426, 222, 12);
    ctx.strokeStyle = "rgba(255,255,255,.78)"; ctx.lineWidth = 1.5;
    S.ripples.forEach((r) => { ctx.globalAlpha = Math.max(0, r.a); ctx.beginPath(); ctx.ellipse(r.x, 426, r.r * 1.6, r.r * .5, 0, 0, 7); ctx.stroke(); });
    ctx.globalAlpha = 1;

    // 2) CỐC CHỨA NƯỚC CẤP (đặt phía sau thân hộp, cao ≥ 6cm, chứa nước sạch ngập bơm chìm)
    const lowW = S.water !== "ok";
    ctx.fillStyle = "rgba(215,238,255,.42)"; ctx.strokeStyle = "#6aa4cc"; ctx.lineWidth = 2.4;
    rr(736, 356, 94, 104, 6); ctx.fill(); ctx.stroke();
    const wy = lowW ? 446 : 374;
    ctx.fillStyle = lowW ? "rgba(239,68,68,.28)" : "rgba(56,155,230,.56)";
    ctx.fillRect(739, wy, 88, 457 - wy);

    // 3) MÁY BƠM CHÌM MINI (đặt ngập trong cốc nước sạch phía sau)
    ctx.fillStyle = "#1e293b"; rr(760, 420, 42, 24, 4); ctx.fill();
    ctx.strokeStyle = S.pump ? (lowW ? "#ef4444" : "#7ec8ff") : "#64748b"; ctx.lineWidth = 3;
    ctx.save(); ctx.translate(781, 432); ctx.rotate(S.fan); ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.arc(0, 0, 7, 0, 7); ctx.stroke(); ctx.restore(); ctx.setLineDash([]);

    // ống dẫn nước từ cốc cấp phía sau lên ngăn trên (luôn thấy đoạn ống ở cốc sau; bật X-ray thấy trọn đường ống)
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
      for (let i = 0; i < 24; i++) { const p = tubePoint(i * (tl / 24) + performance.now() * .25 * S.flowS); ctx.beginPath(); ctx.arc(p[0], p[1], 2, 0, 7); ctx.fill(); }
    }

    // ngăn khô phía trên chứa mạch điện (tấm che 20×12cm & gờ 20×5cm)
    ctx.fillStyle = S.xray ? "rgba(217,191,148,.2)" : CARD; ctx.strokeStyle = CARD_S; ctx.lineWidth = 2.5;
    rr(465, 95, 265, 115, 4); ctx.fill(); ctx.stroke();
    if (!S.xray) {
      ctx.strokeStyle = "rgba(169,141,92,.35)"; ctx.lineWidth = 1;
      for (let y = 112; y < 205; y += 14) { ctx.beginPath(); ctx.moveTo(469, y); ctx.lineTo(726, y); ctx.stroke(); }
      ctx.fillStyle = "#6b4f25"; ctx.font = "italic 600 15px Segoe UI, Arial"; ctx.fillText("20cm", 482, 195); ctx.fillText("5cm", 688, 124);
    } else drawInside();

    // đầu vòi nước (luồn qua lỗ tấm che trước, hướng thẳng vào lòng khay hứng)
    ctx.strokeStyle = "rgba(150,205,240,.95)"; ctx.lineWidth = 7; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(NOZ.x, 206); ctx.lineTo(NOZ.x, NOZ.y); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(NOZ.x - 1.5, 208); ctx.lineTo(NOZ.x - 1.5, NOZ.y - 2); ctx.stroke();

    // vùng phát hiện (1–7cm, tối ưu 3–6cm) + cảm biến hồng ngoại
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

    // nhãn chú thích đúng cấu trúc báo cáo (khay hứng trước – cốc nước cấp & bơm chìm phía sau)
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
    const items = [
      ["Cảm biến", S.detected ? "CÓ TAY (LOW)" : "—", S.detected],
      ["Relay", S.chatter ? "TẠCH TẠCH!" : (S.relay ? "ĐÓNG" : "NGẮT"), S.relay && !S.chatter],
      ["Bơm", S.pump ? (S.water !== "ok" ? "KHÔ!" : (S.chatter ? "GIẬT CỤC" : "CHẠY")) : "DỪNG", S.pump && S.water === "ok" && !S.chatter]
    ];
    const fz = Math.round(11.5 * fs), ph = Math.round(23 * fs);
    ctx.save(); ctx.font = "700 " + fz + "px Segoe UI, Arial"; ctx.textAlign = "left";
    let x = VIEW.x + 8; const y = VIEW.y + 8;
    items.forEach(([a, b, on]) => {
      const t = a + ": " + b, w = ctx.measureText(t).width + 14;
      const warn = (a === "Relay" && S.chatter) || (a === "Bơm" && (S.chatter || (S.pump && S.water !== "ok")));
      ctx.fillStyle = warn ? "#dc2626" : (on ? "#16a34a" : "rgba(71,85,105,.88)");
      rr(x, y, w, ph, ph / 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.fillText(t, x + 7, y + ph / 2 + fz * .35); x += w + 5;
    });
    ctx.restore();
  }

  function drawInside() {
    const on = S.relay, lit = on ? "#facc15" : "#555";
    const w = (pts, c, lw) => { ctx.strokeStyle = c; ctx.lineWidth = lw || 2.5; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); };
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    w([[554, 132], [570, 132]], "#d32f2f"); w([[554, 150], [570, 150]], "#222");
    w([[600, 132], [626, 132]], "#d32f2f"); w([[600, 150], [626, 150]], "#222");
    w([[586, 162], [586, 204]], S.detected ? "#22c55e" : "#2f8f55", 2.5);
    w([[594, 190], [642, 190], [642, 166]], S.detected ? "#22c55e" : "#2f8f55", 2.5);
    w([[688, 150], [704, 150], [704, 108]], on ? "#ef4444" : "#7a3a3a", 2.5);
    ctx.save(); ctx.shadowColor = on ? "#facc15" : "transparent"; ctx.shadowBlur = on ? 10 : 0;
    w([[704, 108], [762, 108], [762, 424]], on ? "#facc15" : "#6b6b6b", 2.5); ctx.restore();
    // hộp pin
    ctx.fillStyle = "#1f1f1f"; rr(472, 112, 82, 54, 4); ctx.fill();
    ctx.fillStyle = "#3a3a3a"; for (let i = 0; i < 3; i++) { rr(478 + i * 25, 118, 20, 42, 3); ctx.fill(); }
    ctx.fillStyle = S.battery === "new" ? "#22c55e" : S.battery === "weak" ? "#f59e0b" : "#ef4444";
    for (let i = 0; i < 3; i++) { rr(481 + i * 25, 124 + (S.battery === "new" ? 0 : S.battery === "weak" ? 14 : 28), 14, S.battery === "new" ? 30 : S.battery === "weak" ? 16 : 2, 2); ctx.fill(); }
    ctx.fillStyle = "#4b3a1c"; ctx.font = "700 11px Segoe UI"; ctx.fillText("3×AAA", 495, 181);
    // cút nối
    ctx.fillStyle = "#f4f4f4"; ctx.strokeStyle = "#999"; ctx.lineWidth = 1; rr(570, 124, 30, 16, 3); ctx.fill(); ctx.stroke(); rr(570, 143, 30, 16, 3); ctx.fill(); ctx.stroke();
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

  /* ---------- TRẠNG THÁI ---------- */
  const el = { sensor: $("#stSensor"), relay: $("#stRelay"), pump: $("#stPump"), water: $("#stWater"), msg: $("#simMsg") };
  const last = {};
  const setSt = (key, text, cls) => { const k = text + cls; if (last[key] === k) return; last[key] = k; el[key].textContent = text; el[key].className = "st " + cls; };
  function status() {
    const d = S.dist;
    setSt("sensor", S.detected ? `CÓ TAY · OUT thấp ~0V (${d.toFixed(1).replace(".", ",")} cm)` : (d != null ? `Ngoài tầm (${d.toFixed(1).replace(".", ",")} cm)` : "Không có vật cản · OUT cao"), S.detected ? "ok" : "off");
    setSt("relay", S.chatter ? "KÊU “TẠCH TẠCH”!" : (S.relay ? "ĐÓNG (COM–NO nối)" : "NGẮT"), S.chatter ? "bad" : (S.relay ? "ok" : "off"));
    setSt("pump", S.chatter ? "CHẠY GIẬT CỤC!" : (S.pump ? (S.water !== "ok" ? "CHẠY KHÔ / LỌT KHÍ!" : "CHẠY") : "DỪNG"), S.chatter || (S.pump && S.water !== "ok") ? "bad" : (S.pump ? "ok" : "off"));
    setSt("water", S.chatter && S.water === "ok" ? "Nước phun giật cục, yếu" : (S.flow ? "Nước chảy đều vào khay hứng" : "Không có nước"), S.chatter ? "bad" : (S.flow ? "ok" : "off"));
    let m, cls = "good";
    if ((S.pump || S.chatter) && S.water !== "ok") {
      m = "⚠ Sự cố #5 (Bảng 6): Mực nước trong cốc cấp phía sau chưa ngập buồng bơm (lọt khí / chạy khô) – cần châm thêm nước sạch ngập hoàn toàn thân bơm!";
      cls = "bad";
    } else if (S.chatter) {
      m = "⚠ Sự cố #9 (Bảng 6): Điện áp pin 4,5V yếu bị sụt dưới ngưỡng giữ cuộn hút relay (5VDC) mỗi khi bơm khởi động → relay kêu “tạch tạch”, bơm chạy giật cục. Cần thay 3 pin AAA mới!";
      cls = "bad";
    } else if (S.jumper === "H" && !S.detected && S.wantRelay) {
      m = "⚠ Sự cố #3 (Bảng 6): Mạch chạy ngược logic – cảm biến LM393 xuất mức thấp (LOW) khi có tay nên đặt jumper H làm rút tay bơm chạy! Hãy ngắt nguồn rồi đổi jumper về L.";
      cls = "bad";
    } else if (S.jumper === "H" && S.detected && !S.wantRelay) {
      m = "⚠ Sự cố #3 (Bảng 6): Mạch chạy ngược logic – đưa tay vào bơm lại dừng do jumper đang ở H. Ngắt nguồn rồi đổi jumper về L.";
      cls = "bad";
    } else if (S.detected && S.battery === "dead") {
      m = "⚠ Sự cố #1 (Bảng 6): Cảm biến có tay nhưng pin hết nên relay và bơm không chạy. Kiểm tra và thay 3 pin AAA mới.";
      cls = "bad";
    } else if (S.flow) {
      m = "✔ Vận hành chuẩn (mức 3 – Làm chính xác): Tay vào vùng 1–" + S.range.toString().replace(".", ",") + " cm → OUT xuống mức thấp (LOW) → relay đóng COM–NO → bơm hút nước từ cốc cấp phía sau đẩy ra vòi xuống khay hứng.";
    } else if (!S.detected) {
      m = "Chưa có tay trong vùng phát hiện → OUT mức cao → relay ngắt → bơm dừng. Đưa tay vào khoảng 3–6cm dưới cảm biến để thử.";
      cls = "idle";
    } else {
      m = "Đang phát hiện tay.";
    }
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
