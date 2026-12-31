// 익명 좋아요·댓글. cafe24의 mcl-api.php가 응답할 때만 화면에 나타납니다.
{
  const API = "https://ohsehoon.mycafe24.com/mcl-api.php";
  let data = null, cid;
  try { cid = localStorage.getItem("mcl-cid") } catch {}
  if (!cid) { cid = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, "0")).join(""); try { localStorage.setItem("mcl-cid", cid) } catch {} }
  const call = async (params, post) => {
    const q = new URLSearchParams({ cid, ...params });
    const r = await (await fetch(post ? API : `${API}?${q}`, post ? { method: "POST", body: q } : {})).json();
    if (!r.ok) throw new Error(r.error);
    return r;
  };
  const msg = e => ({ slow: ["잠시 뒤에 다시 시도해 주세요.", "Please wait a moment."], link: ["링크는 넣을 수 없습니다.", "Links are not allowed."], length: ["댓글은 300자, 이름은 20자까지입니다.", "Comment up to 300, name up to 20 characters."] })[e.message] || ["저장하지 못했습니다.", "Could not save."];
  const counts = el => {
    const k = el.dataset.social, on = data.mine.includes(k), like = el.querySelector(".like");
    like.setAttribute("aria-pressed", on); like.querySelector("i").textContent = on ? "♥" : "♡"; like.querySelector("b").textContent = data.likes[k] || 0;
    el.querySelector(".talk b").textContent = data.comments[k] || 0;
  };
  const fill = () => data && $$("[data-social]:empty").forEach(el => {
    el.innerHTML = `<div class="sbar"><button class="like" aria-label="Like"><i></i> <b></b></button><button class="talk" aria-expanded="false">${L("댓글", "Comments")} <b></b></button></div><div class="thread" hidden><ul></ul><form><input name="name" maxlength="20" placeholder="이름 (선택) / Name"><input name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><textarea name="text" maxlength="300" rows="2" required placeholder="익명 댓글 / Anonymous comment"></textarea><button>${L("등록", "Post")}</button><p class="err" aria-live="polite"></p></form></div>`;
    counts(el);
  });
  const list = (el, comments) => {
    const ul = el.querySelector("ul");
    ul.replaceChildren(...comments.map(c => { const li = document.createElement("li"), b = document.createElement("b"), time = document.createElement("time"); b.textContent = c.name; time.textContent = new Date(c.t * 1000).toLocaleDateString("sv"); li.append(b, " ", c.text, time); return li }));
    data.comments[el.dataset.social] = comments.length; counts(el);
  };
  const fail = (el, e) => { el.querySelector(".thread").hidden = false; el.querySelector(".err").innerHTML = L(...msg(e)) };
  document.addEventListener("click", async ev => {
    const el = ev.target.closest("[data-social]"); if (!el) return;
    const key = el.dataset.social;
    const like = ev.target.closest(".like"), talk = ev.target.closest(".talk");
    if (like) {
      like.disabled = true;
      try { const r = await call({ action: "like", key }, true); data.likes[key] = r.count; data.mine = data.mine.filter(k => k !== key).concat(r.liked ? [key] : []); $$(`[data-social="${key}"]`).forEach(counts) } catch (e) { fail(el, e) }
      like.disabled = false;
    }
    if (talk) {
      const t = el.querySelector(".thread"); t.hidden = !t.hidden; talk.setAttribute("aria-expanded", !t.hidden);
      if (!t.hidden) try { list(el, (await call({ key })).comments) } catch (e) { fail(el, e) }
    }
  });
  document.addEventListener("submit", async ev => {
    const el = ev.target.closest("[data-social]"); if (!el) return;
    ev.preventDefault();
    const f = ev.target, btn = f.querySelector("button"), v = Object.fromEntries(new FormData(f));
    btn.disabled = true; f.querySelector(".err").textContent = "";
    try { list(el, (await call({ ...v, action: "comment", key: el.dataset.social }, true)).comments); f.text.value = "" } catch (e) { fail(el, e) }
    btn.disabled = false;
  });
  call({}).then(r => { data = r; fill(); new MutationObserver(fill).observe(document.querySelector("main"), { childList: true, subtree: true }) }).catch(() => {});
}
