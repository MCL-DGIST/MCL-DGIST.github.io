// 연구 과제 목록 (내용은 data/teams.js 의 PROJECTS)
for (const k of ["now", "past"]) $("#" + k).innerHTML = PROJECTS[k].map(([a, b], i) => `<li data-r style="--i:${i % 6}"><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("");
