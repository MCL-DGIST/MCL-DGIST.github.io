// 구성원과 졸업생
{
  const card = (m, i) => {
    const nm = m.ko ? L(m.ko, m.en) : esc(m.en), teams = m.team.split(" ").map(id => TEAMS.find(t => t.id === id)).filter(Boolean), mail = m.mail && (m.mail.includes("@") ? m.mail : m.mail + "@dgist.ac.kr");
    return `<article class="folk enter" style="--i:${i}"><div class="ph"><img src="assets/people/${m.img}" alt="${esc(m.en)}" loading="lazy"></div><b>${nm}</b>${m.ko ? `<small lang="ko">${esc(m.en)}</small>` : ""}
      ${teams.map(t => `<a class="team-tag" href="research.html#${t.id}">${L(t.ko, t.en)}</a>`).join(" ")}${mail ? `<a class="mail" href="mailto:${esc(mail)}">${esc(mail).replace("@", "<wbr>@")}</a>` : ""}</article>`;
  };
  let cur = "";
  const draw = () => {
    $("#tabs").innerHTML = [["", "전체", "All"], ...PEOPLE.courses].map(([id, ko, en]) => `<button class="chip" data-c="${id}" aria-pressed="${cur === id}">${L(ko, en)}</button>`).join("");
    let i = 0; $("#members").innerHTML = PEOPLE.courses.filter(c => !cur || c[0] === cur).map(([id, ko, en]) => `<section class="sec"><h3>${L(ko, en)}</h3><div class="folks">${PEOPLE.members.filter(m => m.course === id).map(m => card(m, i++)).join("")}</div></section>`).join("");
  };
  $("#tabs").onclick = e => { const b = e.target.closest("[data-c]"); if (b) { cur = b.dataset.c; draw(); $(`#tabs [data-c="${cur}"]`).focus() } }; draw();
  $("#alumni").innerHTML = [["phd", "박사 졸업", "Ph.D. graduates"], ["ms", "석사 졸업", "M.S. graduates"], ["postdoc", "박사후연구원", "Postdoctoral researchers"], ["etc", "함께했던 구성원", "Former members"]].map(([id, ko, en]) => {
    const a = PEOPLE.alumni.filter(x => x[2] === id).sort((x, y) => y[3] - x[3]), dated = a.some(x => x[3]);
    return `<section class="sec"><h3>${L(ko, en)}</h3><ul class="alum${dated ? "" : " plain"}">${a.map((x, i) => `<li data-r style="--i:${i % 6}">${dated ? `<span class="y">${x[3] || ""}</span>` : ""}<b>${L(x[0] || x[1], x[1] || x[0])} ${x[0] && x[1] ? `<small lang="ko">${esc(x[1])}</small>` : ""}</b>${dated ? `<span class="now">${L(x[4], x[5])}</span>` : ""}</li>`).join("")}</ul></section>`;
  }).join("");
}
