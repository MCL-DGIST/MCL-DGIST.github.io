// 홈: 커서를 따라오는 로봇 팔, 외란 관측기 체험, 팀, 최근 소식
const fitCanvas = c => { const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d) } const x = c.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0); return [x, w, h] };
const loop = (c, f) => { let on = false, last = 0; const t = n => { if (!on) return; f(Math.min(.033, (n - last) / 1000 || .016)); last = n; requestAnimationFrame(t) }; new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(t) } on = v }).observe(c) };

{ // 로봇 팔 (2링크 역기구학 + 2차 응답)
  const c = $("#arm"), hero = c.parentElement; let q = [-1.1, -1.2], v = [0, 0], mouse = null, idle = 9, time = 0, trail = [];
  hero.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; const r = c.getBoundingClientRect(); mouse = [e.clientX - r.left, e.clientY - r.top]; idle = 0 });
  const draw = dt => {
    const [x, w, h] = fitCanvas(c), phone = w < 861; time += dt; idle += dt;
    const S = phone ? Math.min(w * .42, 170) : Math.min(h * .4, w * .2, 230), bx = phone ? w * .56 : w * .76, by = h - (phone ? 62 : 70);
    let tx = bx - S * .35 + Math.cos(time * .9) * S * .75, ty = by - S * 1.15 + Math.sin(time * 1.8) * S * .38;
    if (mouse && idle < 4) [tx, ty] = mouse;
    ty = Math.min(ty, by - 26);
    const dx = tx - bx, dy = ty - by, R = Math.min(Math.hypot(dx, dy), S * 1.98), a = Math.atan2(dy, dx), cs = Math.max(-1, Math.min(1, (R * R - 2 * S * S) / (2 * S * S))), q2 = Math.acos(cs) * (dx < 0 ? -1 : 1), q1 = a - Math.atan2(S * Math.sin(q2), S + S * Math.cos(q2));
    [q1, q2].forEach((g, i) => { let e = g - q[i]; if (!i) e = Math.atan2(Math.sin(e), Math.cos(e)); v[i] += (70 * e - 13 * v[i]) * dt; q[i] += v[i] * dt });
    const ex = bx + S * Math.cos(q[0]), ey = by + S * Math.sin(q[0]), hx = ex + S * Math.cos(q[0] + q[1]), hy = ey + S * Math.sin(q[0] + q[1]);
    trail.push([hx, hy]); if (trail.length > 110) trail.shift();
    x.clearRect(0, 0, w, h); x.fillStyle = "#1a3f58"; x.fillRect(0, h - 56, w, 56); x.lineCap = x.lineJoin = "round";
    for (let i = 1; i < trail.length; i++) { x.globalAlpha = i / trail.length; x.strokeStyle = "#fbae40"; x.lineWidth = 1 + 5 * i / trail.length; x.beginPath(); x.moveTo(...trail[i - 1]); x.lineTo(...trail[i]); x.stroke() } x.globalAlpha = 1;
    const link = (a, b, W, c1, c2) => { x.strokeStyle = c1; x.lineWidth = W; x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.stroke(); const n = Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2, s = Math.cos(n) < -.2 || Math.sin(n) < 0 ? 1 : -1, o = W * .26 * s; x.strokeStyle = c2; x.lineWidth = W * .2; x.beginPath(); x.moveTo(a[0] + o * Math.cos(n), a[1] + o * Math.sin(n)); x.lineTo(b[0] + o * Math.cos(n), b[1] + o * Math.sin(n)); x.stroke() };
    const dot = (p, r, f, g) => { x.fillStyle = f; x.beginPath(); x.arc(...p, r, 0, 7); x.fill(); x.fillStyle = g; x.beginPath(); x.arc(...p, r * .72, 0, 7); x.fill() }, u = S / 6;
    x.fillStyle = "#0b1f2d"; x.beginPath(); x.ellipse(bx, h - 52, u * 2.4, 9, 0, 0, 7); x.fill();
    x.fillStyle = "#5f7488"; x.beginPath(); x.moveTo(bx - u * 1.7, h - 52); x.lineTo(bx - u, by - 4); x.lineTo(bx + u, by - 4); x.lineTo(bx + u * 1.7, h - 52); x.fill();
    link([bx, by], [ex, ey], u * 1.3, "#8e9aaa", "#a6b4c0"); link([ex, ey], [hx, hy], u * 1.0, "#c3cdd6", "#eef2f5");
    dot([bx, by], u * 1.02, "#44546a", "#fff"); dot([ex, ey], u * .86, "#44546a", "#fff");
    const g = q[0] + q[1]; x.strokeStyle = "#fff"; x.lineWidth = u * .28; [-1, 1].forEach(s => { x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx + u * .9 * Math.cos(g + s * .75), hy + u * .9 * Math.sin(g + s * .75)); x.lineTo(hx + u * 1.5 * Math.cos(g + s * .28), hy + u * 1.5 * Math.sin(g + s * .28)); x.stroke() }); dot([hx, hy], u * .55, "#44546a", "#fff");
  };
  if (calm) { for (let i = 0; i < 90; i++) draw(.02); addEventListener("resize", () => draw(.001)) } else loop(c, draw);
}

{ // 외란 관측기 체험: 질량 1, PD 제어. 추정 외란 d^ 는 (가속도 - 제어입력)을 저역 통과한 값
  const c = $("#sim"), say = $("#say"); let p = 0, v = 0, dh = 0, kick = 0, wind = true, dob = false, t = 0, log = [], blow = 0;
  const step = dt => { for (let i = 0; i < 8; i++) { const h = dt / 8, d = (wind ? -11 : 0) + kick, u = -40 * p - 11 * v - (dob ? dh : 0), a = u + d; dh += h * 14 * (a - u - dh); v += a * h; p += v * h; kick *= Math.exp(-h * 9); if (Math.abs(p) > .95) { p = Math.sign(p) * .95; v = 0 } } };
  const draw = dt => {
    step(dt); t += dt; blow = (blow + dt * 190) % 1000; log.push(p); if (log.length > 260) log.shift();
    const [x, w, h] = fitCanvas(c), m = w / 2, s = w * .4, y = h * .4; x.clearRect(0, 0, w, h); x.font = '600 14px "Pretendard Variable",sans-serif'; x.lineCap = "round";
    if (wind) { x.strokeStyle = "#8fc0e4"; x.lineWidth = 4; for (let i = 0; i < 7; i++) { const X = w + 60 - ((blow + i * 157) % (w + 140)), Y = 26 + i * y / 8; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + 44, Y); x.stroke() } }
    x.strokeStyle = "#1a3f58"; x.lineWidth = 6; x.beginPath(); x.moveTo(20, y + 22); x.lineTo(w - 20, y + 22); x.stroke();
    x.strokeStyle = "#f26b43"; x.lineWidth = 3; x.setLineDash([7, 7]); x.beginPath(); x.moveTo(m, 34); x.lineTo(m, y + 18); x.stroke(); x.setLineDash([]); x.fillStyle = "#b8431d"; x.textAlign = "center"; x.fillText(isKo() ? "목표 위치" : "Target", m, 24);
    const X = m + p * s; x.fillStyle = "#1a3f58"; x.beginPath(); x.roundRect(X - 38, y - 38, 76, 44, 9); x.fill(); x.fillStyle = "#5f86a3"; x.beginPath(); x.roundRect(X - 38, y - 38, 76, 9, 5); x.fill(); x.fillStyle = "#fbae40"; x.beginPath(); x.arc(X, y - 14, 7, 0, 7); x.fill();
    x.fillStyle = "#51606d"; [-22, 22].forEach(o => { x.beginPath(); x.arc(X + o, y + 9, 10, 0, 7); x.fill() });
    const gy = h * .78, gh = h * .17; x.fillStyle = "#51606d"; x.textAlign = "left"; x.fillText(isKo() ? "목표에서 벗어난 정도" : "Distance from target", 20, h * .57); x.strokeStyle = "#dcd9d6"; x.lineWidth = 2; x.beginPath(); x.moveTo(20, gy); x.lineTo(w - 20, gy); x.stroke();
    x.strokeStyle = dob ? "#1673c9" : "#f26b43"; x.lineWidth = 4; x.lineJoin = "round"; x.beginPath(); log.forEach((e, i) => { const px = 20 + (w - 40) * i / 259, py = gy - Math.max(-1, Math.min(1, e * 2.2)) * gh; i ? x.lineTo(px, py) : x.moveTo(px, py) }); x.stroke();
  };
  const talk = () => { say.innerHTML = !wind ? L("바람이 없으면 기본 제어만으로도 목표에 멈춥니다. 바람을 켜 보세요.", "With no wind, basic control is enough. Turn the wind on.") : dob ? L("바람의 힘을 계산해서 같은 크기로 맞서니, 다시 목표에 정확히 섰습니다.", "The controller works out the wind force and pushes back equally, so the cart returns to the target.") : L("바람에 밀려 목표에서 벗어난 채로 멈췄습니다. 외란 관측기를 켜 보세요.", "The wind holds the cart away from its target. Turn the disturbance observer on."); $("#wind").setAttribute("aria-pressed", wind); $("#dob").setAttribute("aria-pressed", dob) };
  $("#push").onclick = () => { kick += 60; if (calm) for (let i = 0; i < 6; i++) draw(.02) }; const settle = () => { talk(); if (calm) for (let i = 0; i < 150; i++) draw(.02) };
  $("#wind").onclick = () => { wind = !wind; settle() }; $("#dob").onclick = () => { dob = !dob; settle() };
  for (let i = 0; i < 260; i++) { step(.016); log.push(p) } settle(); if (!calm) loop(c, draw);
}


{ // 팀 띠
  const s = $("#strip"); s.innerHTML = TEAMS.map((t, i) => `<a href="research.html#${t.id}" class="${i === 1 ? "on" : ""}" style="background:${t.bg};color:${t.fg}"><h3>${L(t.ko, t.en)}</h3><p>${L(t.oneKo, t.oneEn)}</p>${art(t.id)}</a>`).join("");
  const on = e => { const a = e.target.closest("a"); if (a) $$("a", s).forEach(x => x.classList.toggle("on", x === a)) }; s.addEventListener("pointerover", on); s.addEventListener("focusin", on);
}
$("#latest").innerHTML = NEWS.filter(n => n.c !== "life" && n.img.length).slice(0, 3).map(newsItem).join("");
