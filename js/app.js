// 모든 페이지가 함께 쓰는 기능: 언어 전환, 머리글/바닥글, 등장 효과, 사진 크게 보기
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const L = (ko, en) => `<span lang="ko">${esc(ko)}</span><span lang="en">${esc(en)}</span>`;
const isKo = () => document.documentElement.dataset.lang !== "en";
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';

{
  const PAGES = [["index", "홈", "Home"], ["research", "연구", "Research"], ["projects", "과제", "Projects"], ["publications", "논문", "Publications"], ["people", "사람들", "People"], ["news", "소식·영상", "News & videos"], ["join", "지원·오시는 길", "Join & contact"]];
  const here = document.body.dataset.page;
  const links = PAGES.map(([p, ko, en]) => `<a href="${p}.html"${p === here ? ' aria-current="page"' : ""}>${L(ko, en)}</a>`).join("");
  $("#top").innerHTML = `<div class="wrap">
    <a class="brand" href="index.html"><img src="assets/logo-mark.png" width="110" height="36" alt="MCL"><span>Motion Control Lab</span></a>
    <nav class="nav" id="nav" aria-label="Main">${links}</nav>
    <button class="lang" id="lang" aria-label="한국어 / English"><b>한</b><b>EN</b></button>
    <button class="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i></i><i></i><i></i></button></div>`;
  $("#foot").innerHTML = `<div class="wrap"><img src="assets/logo.png" width="170" height="80" alt="Motion Control Lab logo"><div><b>Motion Control Lab, DGIST</b><p>${L("대구경북과학기술원 로봇및기계전자공학과", "Department of Robotics and Mechatronics Engineering")}</p><p>${L("대구광역시 달성군 현풍읍 테크노중앙대로 333 (42988)", "333 Techno jungang-daero, Hyeonpung-eup, Dalseong-gun, Daegu 42988, Republic of Korea")}</p></div>
    <nav aria-label="Links"><a href="https://youtube.com/@controlmotion1080">YouTube</a><a href="https://scholar.google.com/citations?user=kLu60RkAAAAJ">Google Scholar</a><a href="https://www.linkedin.com/in/sehoon-oh-2b385437/">LinkedIn</a><a href="https://sites.google.com/view/motion-control-lab/memo">${L("교수님 메모", "Professor's memo")}</a></nav></div>`;

  const T = { ko: document.title, en: document.body.dataset.titleEn };
  const setLang = l => {
    document.documentElement.dataset.lang = document.documentElement.lang = l;
    document.title = T[l] || T.ko;
    try { localStorage.setItem("mcl-lang", l) } catch {}
    dispatchEvent(new Event("langchange2"));
  };
  setLang(document.documentElement.dataset.lang || "ko");
  $("#lang").onclick = () => { const go = () => setLang(isKo() ? "en" : "ko"); document.startViewTransition && !calm ? document.startViewTransition(go) : go() };
  $("#burger").onclick = e => { const o = $("#top").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o) };

  // 스크롤 진행 막대
  const bar = document.body.appendChild(Object.assign(document.createElement("div"), { className: "prog" }));
  addEventListener("scroll", () => { const m = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})` }, { passive: true });

  // 버튼 물결
  addEventListener("pointerdown", e => {
    const b = e.target.closest(".btn"); if (!b || calm) return;
    const r = b.getBoundingClientRect(), s = r.width * 2, i = document.createElement("span");
    i.className = "rip"; i.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    b.append(i); setTimeout(() => i.remove(), 620);
  });
}

// 화면에 들어올 때 나타나기
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target) } }), { rootMargin: "0px 0px -6% 0px" });
const reveal = () => $$("[data-r]:not(.in)").forEach(e => seen.observe(e));
addEventListener("DOMContentLoaded", reveal);

// 제목을 단어별로 띄우기
$$(".word [lang]").forEach(e => { e.innerHTML = e.textContent.trim().split(/\s+/).map((w, i) => `<span style="--i:${i}">${esc(w)}</span>`).join(" ") });

const toast = m => { let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t) } t.textContent = m; requestAnimationFrame(() => t.classList.add("on")); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 1900) };

// 사진 크게 보기: data-zoom="a.webp|b.webp"
{
  let d, list, i, notes;
  const show = () => { const m = d.querySelector("img"), n = m.cloneNode(); n.src = list[i]; m.replaceWith(n); d.querySelector(".cap").innerHTML = notes[i]?.innerHTML || "" };
  const step = k => { i = (i + k + list.length) % list.length; show() };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-zoom]"); if (!b) return;
    if (!d) {
      d = document.createElement("dialog"); d.innerHTML = '<img alt=""><p class="cap"></p><button class="l" aria-label="Previous">‹</button><button class="r" aria-label="Next">›</button><button class="x" aria-label="Close">×</button>'; document.body.append(d);
      d.onclick = ev => { const c = ev.target.className; c === "l" ? step(-1) : c === "r" ? step(1) : ev.target.tagName !== "IMG" && d.close() };
      let x0 = null, y0;
      d.ontouchstart = ev => { x0 = ev.touches.length === 1 ? ev.touches[0].clientX : null; y0 = ev.touches[0].clientY };
      d.ontouchend = ev => { if (x0 === null || list.length < 2) return; const dx = ev.changedTouches[0].clientX - x0, dy = ev.changedTouches[0].clientY - y0; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1); x0 = null };
      d.onkeydown = ev => { if (list.length > 1) { ev.key === "ArrowLeft" && step(-1); ev.key === "ArrowRight" && step(1) } };
    }
    list = b.dataset.zoom.split("|"); notes = b.closest(".item")?.querySelectorAll(".caps p") || []; i = +b.dataset.i || 0; d.querySelector("img").alt = b.dataset.alt || "";
    $$(".l,.r", d).forEach(x => x.hidden = list.length < 2); show(); d.showModal();
  });
}

const CAT = { paper: ["논문", "Paper"], award: ["수상·선정", "Award"], conf: ["학회", "Conference"], visit: ["교류", "Visit"], robot: ["로봇", "Robot"], life: ["일상", "Lab life"] };
// 사진별 설명 (적은 사진이 하나라도 있을 때만 표시)
const caps = ph => ph.some(p => p.ko || p.en) ? `<div class="caps">${ph.map((p, k) => `<p${k ? " hidden" : ""}>${p.ko || p.en ? L(p.ko || p.en, p.en || p.ko) : ""}</p>`).join("")}</div>` : "";
// 카드 안 사진 넘기기: 손가락으로 밀거나 화살표를 누릅니다
const pics = (n, im) => `<div class="pic car"><div class="track">${im.map((src, k) => `<button data-zoom="${im.join("|")}" data-i="${k}" data-alt="${esc(n.en)}" aria-label="${n.d} ${k + 1}/${im.length}"><img src="${src}" alt="${esc(n.en)}" loading="lazy"></button>`).join("")}</div>${im.length > 1 ? `<button class="go l" data-go="-1" aria-label="Previous photo">‹</button><button class="go r" data-go="1" aria-label="Next photo">›</button><span class="n">1 / ${im.length}</span>` : ""}</div>`;
document.addEventListener("click", e => {
  const b = e.target.closest("[data-go]"); if (!b) return;
  const t = b.parentElement.querySelector(".track"), len = t.children.length, k = (Math.round(t.scrollLeft / t.clientWidth) + +b.dataset.go + len) % len;
  const left = k * t.clientWidth;
  t.scrollTo({ left, behavior: "smooth" }); clearTimeout(t.timer);
  t.timer = setTimeout(() => { if (Math.abs(t.scrollLeft - left) > 2) t.scrollTo({ left, behavior: "instant" }) }, 700); // 부드러운 이동이 씹힌 경우
});
document.addEventListener("scroll", e => {
  const t = e.target; if (!t.classList?.contains("track")) return;
  const k = Math.round(t.scrollLeft / t.clientWidth);
  t.parentElement.querySelector(".n").textContent = `${k + 1} / ${t.children.length}`;
  t.closest(".item").querySelectorAll(".caps p").forEach((p, j) => p.hidden = j !== k);
}, true);
// 좋아요·댓글을 구분하는 이름. 소식 문구를 고쳐도 유지되도록 첫 사진 이름을 씁니다
const newsKey = n => { if (n.id) return n.id; const p = n.img[0]; if (p) return `${n.d}-${p.f || p}`; let h = 0; for (const c of n.en) h = (h * 31 + c.charCodeAt(0)) >>> 0; return `${n.d}-t${h.toString(36)}` };
const newsItem = (n, i = 0) => {
  const ph = n.img.map(x => typeof x === "string" ? { f: x } : x), im = ph.map(x => `assets/news/${x.f}.webp`), when = `<div class="when"><span>${n.d}</span><em>${L(...CAT[n.c])}</em></div>`;
  return `<article class="item ${im.length ? "" : "text"} enter" style="--i:${i}">${im.length ? pics(n, im) + caps(ph) : ""}${when}<p>${L(n.ko, n.en)}</p>${n.doi ? `<p><a href="https://doi.org/${esc(n.doi)}">${L("논문 보기", "Read the paper")}</a></p>` : ""}<div class="social" data-social="${newsKey(n)}"></div></article>`;
};
