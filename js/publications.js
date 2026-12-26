// 논문 필터: 종류 / 팀 / 연도 / 검색. 선택 상태는 주소(URL)에 남아서 링크로 공유할 수 있습니다.
{
  const Q = new URLSearchParams(location.search), S = { k: Q.get("type") || "", g: Q.get("team") || "", y: Q.get("year") || "", q: Q.get("q") || "" };
  const TAGS = [...TEAMS, ...TOPICS], NOW = Math.max(...PUBS.map(p => p.y)), MIN = Math.min(...PUBS.map(p => p.y)), KIND = [["", "전체", "All"], ["j", "저널", "Journal"], ["c", "학회", "Conference"]];
  const okK = (p, k) => !k || (k === "j" ? p.k === "j" : p.k !== "j"), okG = (p, g) => !g || p.g.includes(g), okY = (p, y) => !y || (y === "recent" ? p.y > NOW - 5 : p.y === +y);
  const words = () => S.q.toLowerCase().split("|").map(s => s.trim()).filter(Boolean), okQ = p => { const w = words(), s = `${p.t} ${p.a} ${p.v} ${p.b} ${p.y}`.toLowerCase(); return !w.length || w.some(o => s.includes(o)) || (w.length === 1 && w[0].split(/\s+/).every(x => s.includes(x))) };
  const mark = s => { const w = words(); return w.length ? esc(s).replace(new RegExp(w.map(o => esc(o).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "gi"), m => `<mark>${m}</mark>`) : esc(s) };
  const name = id => TAGS.find(t => t.id === id);
  const chip = (n, v, ko, en, c) => `<button class="chip" data-f="${n}" data-v="${v}" aria-pressed="${S[n] === v}" ${c || S[n] === v ? "" : "disabled"}>${L(ko, en)}<small>${c}</small></button>`;

  const item = (p, i) => `<article class="pub ${i < 24 ? "enter" : ""}" style="--i:${i}"><span class="badge ${p.k}">${esc(p.b || (p.k === "j" ? "Journal" : "Conf."))}</span><h3>${mark(p.t)}</h3><div><p>${mark(p.a)}</p><p>${mark(p.v)}</p></div>
    <div class="meta">${p.n ? `<span class="prize">${esc(p.n)}</span>` : ""}<span>${p.g.map(g => { const t = name(g); return L(t.ko, t.en) }).join(" · ")}</span>${p.doi || p.url ? `<a href="${esc(p.doi ? "https://doi.org/" + p.doi : p.url)}" target="_blank" rel="noopener">${L("원문 보기", "Full text")}</a>` : ""}<button data-cite="${PUBS.indexOf(p)}">${L("인용 복사", "Copy citation")}</button></div></article>`;

  const draw = () => {
    const base = PUBS.filter(okQ), hit = base.filter(p => okK(p, S.k) && okG(p, S.g) && okY(p, S.y));
    $("#kind").innerHTML = KIND.map(([v, ko, en]) => chip("k", v, ko, en, base.filter(p => okK(p, v) && okG(p, S.g) && okY(p, S.y)).length)).join("");
    const gb = base.filter(p => okK(p, S.k) && okY(p, S.y)); $("#team").innerHTML = chip("g", "", "모든 팀", "All teams", gb.length) + TAGS.map(t => chip("g", t.id, t.ko, t.en, gb.filter(p => okG(p, t.id)).length)).join("");
    const yb = base.filter(p => okK(p, S.k) && okG(p, S.g)), by = {}; yb.forEach(p => (by[p.y] ??= [0, 0])[p.k === "j" ? 0 : 1]++);
    const top = Math.max(1, ...Object.values(by).map(a => a[0] + a[1])), box = $("#years"); box.classList.toggle("pick", !!S.y);
    if (!box.children.length) for (let y = MIN; y <= NOW; y++) box.insertAdjacentHTML("beforeend", `<button data-f="y" data-v="${y}"><em></em><i style="height:0"></i><i style="height:0"></i><u>${y}</u></button>`);
    requestAnimationFrame(() => $$("button", box).forEach(b => { const y = +b.dataset.v, [j, c] = by[y] || [0, 0], [a, d] = $$("i", b); a.style.height = 134 * j / top + "px"; d.style.height = 134 * c / top + "px"; $("em", b).textContent = j + c; b.disabled = !(j + c); b.setAttribute("aria-pressed", S.y ? okY({ y }, S.y) : false); b.setAttribute("aria-label", `${y}: ${j + c}`) }));
    const sel = $("#year"), ko = isKo(); sel.innerHTML = `<option value="">${ko ? "모든 연도" : "All years"}</option><option value="recent">${ko ? "최근 5년" : "Last 5 years"}</option>` + Object.keys(by).sort((a, b) => b - a).map(y => `<option>${y}</option>`).join(""); if (S.y && !(S.y in by) && S.y !== "recent") sel.insertAdjacentHTML("beforeend", `<option>${esc(S.y)}</option>`); sel.value = S.y;
    $("#count").innerHTML = L(`${hit.length}편`, `${hit.length} papers`); $("#reset").hidden = !(S.k || S.g || S.y || S.q);
    let i = 0; const ys = [...new Set(hit.map(p => p.y))]; $("#list").innerHTML = ys.map(y => { const a = hit.filter(p => p.y === y); return `<section class="yr"><h2>${y}<small>${L(a.length + "편", a.length + (a.length > 1 ? " papers" : " paper"))}</small></h2><div>${a.map(p => item(p, i++)).join("")}</div></section>` }).join("") || `<p class="none">${L("조건에 맞는 논문이 없습니다. 필터를 하나 풀어 보세요.", "No papers match. Try removing a filter.")}</p>`;
    const u = new URLSearchParams(); S.k && u.set("type", S.k); S.g && u.set("team", S.g); S.y && u.set("year", S.y); S.q && u.set("q", S.q); try { history.replaceState(null, "", u.size ? "?" + u : location.pathname) } catch {}
  };
  const back = () => { const y = $("#bar").offsetTop - 68; if (scrollY > y) scrollTo({ top: y, behavior: "instant" }) };
  document.addEventListener("click", e => {
    const f = e.target.closest("[data-f]"), c = e.target.closest("[data-cite]");
    if (f) { const { f: n, v } = f.dataset; S[n] = S[n] === v ? "" : v; draw(); back(); if (!f.isConnected) $(`[data-f="${n}"][data-v="${v}"]`)?.focus({ preventScroll: true }) }
    if (c) { const p = PUBS[c.dataset.cite], s = `${p.a}, "${p.t}," ${p.v}${p.v.includes(p.y) ? "" : ", " + p.y}.${p.doi ? " doi: " + p.doi : ""}`; navigator.clipboard?.writeText(s).then(() => toast(isKo() ? "인용 문구를 복사했습니다" : "Citation copied"), () => prompt("", s)) ?? prompt("", s) }
  });
  $("#year").onchange = e => { S.y = e.target.value; draw() };
  let w; $("#q").value = S.q; $("#q").oninput = e => { clearTimeout(w); w = setTimeout(() => { S.q = e.target.value; draw() }, 160) };
  $("#reset").onclick = () => { S.k = S.g = S.y = S.q = $("#q").value = ""; draw(); back() };
  const ph = () => { $("#q").placeholder = isKo() ? "제목, 저자, 학회 이름으로 검색" : "Search by title, author or venue"; draw() }; addEventListener("langchange2", ph); ph();
}
