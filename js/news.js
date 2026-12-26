// 소식 필터와 영상
{
  let cur = "", n = 9; const tabs = $("#cats"), STEP = 9;
  const draw = () => {
    tabs.innerHTML = [["", ["전체", "All"]], ...Object.entries(CAT)].map(([id, t]) => `<button class="chip" data-c="${id}" aria-pressed="${cur === id}">${L(...t)}<small>${NEWS.filter(x => !id || x.c === id).length}</small></button>`).join("");
    const a = NEWS.filter(x => !cur || x.c === cur); $("#feed").innerHTML = a.slice(0, n).map((x, i) => newsItem(x, i % STEP)).join(""); $("#more").hidden = a.length <= n; $("#more").style.display = a.length <= n ? "none" : "";
  };
  tabs.onclick = e => { const b = e.target.closest("[data-c]"); if (b) { cur = b.dataset.c; n = STEP; draw(); $(`[data-c="${cur}"]`, tabs).focus() } };
  $("#more").onclick = () => { const a = NEWS.filter(x => !cur || x.c === cur), from = n; n += STEP; $("#feed").insertAdjacentHTML("beforeend", a.slice(from, n).map(newsItem).join("")); if (a.length <= n) $("#more").style.display = "none" };
  draw();
  $("#vids").innerHTML = VIDEOS.map(([id, y, t, v], i) => `<article class="item" data-r style="--i:${i % 3}"><button class="pic" data-yt="${id}" aria-label="${esc(t)}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"></button><div class="when"><em>${esc(v)}</em></div><h3>${esc(t)}</h3></article>`).join("");
  $("#vids").onclick = e => { const b = e.target.closest("[data-yt]"); if (b) { const f = document.createElement("iframe"); f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1`; f.allow = "autoplay; encrypted-media; fullscreen"; f.title = b.getAttribute("aria-label"); f.referrerPolicy = "strict-origin-when-cross-origin"; b.replaceWith(f) } };
}
