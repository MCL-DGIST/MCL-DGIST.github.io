// 메일 주소 복사
$("#mail").onclick = () => { const m = ["sehoon", "dgist.ac.kr"].join("@"); navigator.clipboard?.writeText(m).then(() => toast(isKo() ? "메일 주소를 복사했습니다" : "Email address copied"), () => prompt("", m)) ?? prompt("", m) };
