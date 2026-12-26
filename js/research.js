// 연구 페이지: 팀 소개와 단어 카드
$("#jump").innerHTML = TEAMS.map(t => `<a class="chip" href="#${t.id}">${L(t.ko, t.en)}</a>`).join("");
$("#teams").innerHTML = TEAMS.map((t, i) => `<section id="${t.id}" class="band ${t.fg === "#ffffff" ? "t-dark" : ""}" style="background:${t.bg};color:${t.fg};scroll-margin-top:120px"><div class="wrap team">
  <div class="art" data-r style="${i % 2 ? "order:2" : ""}">${art(t.id)}</div><div data-r style="--i:1"><h2>${L(t.ko, t.en)}</h2><p class="one">${L(t.oneKo, t.oneEn)}</p><p>${L(t.easyKo, t.easyEn)}</p>
  <details class="acc"><summary>${L("전문 연구 주제", "Technical topics")}</summary><ul lang="ko">${t.deepKo.map(x => `<li>${esc(x)}</li>`).join("")}</ul><ul lang="en">${t.deepEn.map(x => `<li>${esc(x)}</li>`).join("")}</ul><p style="padding:10px 0 6px"><b>${L("실험 장비", "Hardware")}</b> ${L(t.hwKo, t.hwEn)}</p></details>
  <div class="acts"><button class="btn" data-zoom="${(t.posters || [t.id]).map(p => `assets/research/${p}.webp`).join("|")}" data-alt="${esc(t.en)}">${L("연구 포스터 보기", "View poster")}</button><a class="btn" href="publications.html?team=${t.id}">${L("이 팀의 논문", "Team papers")}${ARROW}</a></div></div></div></section>`).join("");
$("#terms").innerHTML = TERMS.map(([ko, en, a, b], i) => `<button class="flip" aria-pressed="false" data-r style="--i:${i % 3}"><span><span class="f"><span>${L(ko, en)}</span><small>${L(en, "")}</small></span><span class="b">${L(a, b)}</span></span></button>`).join("");
$("#terms").onclick = e => { const b = e.target.closest(".flip"); b && b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true") };
{ const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("#jump a").forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id)) }), { rootMargin: "-45% 0px -50% 0px" }); $$("#teams > section").forEach(s => o.observe(s)) }
if (location.hash) addEventListener("load", () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" }));
