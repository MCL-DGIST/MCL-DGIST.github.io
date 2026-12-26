// 구성원 명단. 사람을 추가하려면 한 줄을 복사해서 고치고, 사진은 assets/people/ 에 넣으세요.
// team: precision(정밀 제어) quadruped(사족 보행) dualarm(양팔·지능) vehicle(차량). 두 팀이면 "precision vehicle"처럼 띄어 씁니다. 비워 두면 화면에 표시되지 않습니다.
// mail: @dgist.ac.kr 앞부분만 적습니다. 다른 도메인이면 전체 주소를 적으세요. 비워 두면 표시되지 않습니다.
window.PEOPLE = {
  members: [
    { ko: "서영훈", en: "Younghoon Seo", course: "phd", team: "vehicle", mail: "younghoonseo", img: "m00.webp" },
    { ko: "신경식", en: "Kyeongsik Shin", course: "phd", team: "quadruped", mail: "sks510", img: "m01.webp" },
    { ko: "나현빈", en: "Hyunbin Na", course: "phd", team: "quadruped", mail: "hbin.na", img: "m02.webp" },
    { ko: "여호영", en: "Hoyeong Yeo", course: "phd", team: "precision", mail: "hoyeong23", img: "m03.webp" },
    { ko: "최준우", en: "Junwoo Choi", course: "phd", team: "precision", mail: "junwoo.choi", img: "m04.webp" },
    { ko: "", en: "Arkhipova Aleksandra", course: "phd", team: "dualarm", mail: "aleksandra_01", img: "m05.webp" },
    { ko: "이창민", en: "Changmin Lee", course: "phd", team: "dualarm", mail: "dlckdals123ckd", img: "m06.webp" },
    { ko: "고영오", en: "Youngoh Ko", course: "phd", team: "dualarm", mail: "yeongoh.ko", img: "m07.webp" },
    { ko: "정영훈", en: "Younghun Chung", course: "int", team: "vehicle", mail: "yjun1995", img: "m08.webp" },
    { ko: "최원혁", en: "Wonhyeok Choi", course: "int", team: "vehicle", mail: "wonhyeak", img: "m09.webp" },
    { ko: "공태준", en: "Taejune Kong", course: "int", team: "precision", mail: "hanulktj", img: "m10.webp" },
    { ko: "김태훈", en: "Taehoon Kim", course: "int", team: "dualarm", mail: "sean9595", img: "m11.webp" },
    { ko: "최기영", en: "Kiyoung Choi", course: "int", team: "dualarm", mail: "kychoi", img: "m12.webp" },
    { ko: "윤제권", en: "Jekwon Yoon", course: "int", team: "precision", mail: "jekwon", img: "m13.webp" },
    { ko: "홍진송", en: "Jinsong Hong", course: "int", team: "quadruped", mail: "hn05198", img: "m14.webp" },
    { ko: "여창민", en: "Changmin Yeo", course: "int", team: "vehicle", mail: "minichangmin", img: "m15.webp" },
    { ko: "송준호", en: "Junho Song", course: "int", team: "dualarm", mail: "optimus120", img: "m16.webp" },
    { ko: "이지환", en: "Jihwan Lee", course: "int", team: "quadruped", mail: "fist5678", img: "m17.webp" },
    { ko: "이재찬", en: "Jaechan Lee", course: "int", team: "quadruped", mail: "leejc", img: "m18.webp" },
    { ko: "장재호", en: "Jaeho Jang", course: "int", team: "dualarm", mail: "jjho10", img: "m19.webp" },
    { ko: "김장호", en: "Jangho Kim", course: "ms", team: "quadruped", mail: "jangho123.dgist", img: "m20.webp" },
    { ko: "곽진", en: "Jin Kwak", course: "ms", team: "vehicle", mail: "jinjinjara", img: "m21.webp" },
    { ko: "김도훈", en: "Dohoon Kim", course: "ms", team: "quadruped", mail: "dohoonkim011", img: "m22.webp" },
    { ko: "공민수", en: "Minsu Gong", course: "ms", team: "vehicle", mail: "minsukong", img: "m23.webp" },
    { ko: "마태은", en: "Taeeun Ma", course: "ms", team: "dualarm", mail: "taeeun", img: "m24.webp" },
    { ko: "정승원", en: "Seungwon Jung", course: "ms", team: "quadruped", mail: "seungwon1263", img: "m25.webp" },
    { ko: "배상진", en: "Sangjin Bae", course: "res", team: "quadruped", mail: "jinee", img: "m26.webp" },
    { ko: "", en: "Ibrahim Gorgulu", course: "res", team: "dualarm", mail: "ibrahimcan.gorgulu", img: "m28.webp" }
  ],
  courses: [
    ["phd", "박사과정", "Ph.D. course"],
    ["int", "석박사통합과정", "Integrated M.S. & Ph.D. course"],
    ["ms", "석사과정", "Master course"],
    ["res", "연구원", "Researchers"]
  ],
  // [한글 이름, 영문 이름, 구분, 연도, 현재 소속(한글), 현재 소속(영문)]
  // 구분: phd(박사) ms(석사) postdoc(박사후연구원) etc(그 외). 연도를 모르면 0. 화면에서는 최근 연도부터 자동으로 정렬됩니다.
  alumni: [
    ["이덕진", "Deokjin Lee", "phd", 2026, "한국기계연구원(KIMM)", "Korea Institute of Machinery & Materials (KIMM)"],
    ["천다솔", "Dasol Cheon", "phd", 2025, "한국전자통신연구원(ETRI)", "Electronics and Telecommunications Research Institute (ETRI)"],
    ["윤원범", "Wonbum Yun", "phd", 2025, "한국로봇융합연구원(KIRO)", "Korea Institute of Robotics and Technology Convergence (KIRO)"],
    ["정하늘", "Hanul Jung", "phd", 2024, "한국전자통신연구원(ETRI)", "Electronics and Telecommunications Research Institute (ETRI)"],
    ["", "Kangwagye Samuel", "phd", 2023, "올보르대학교(덴마크) 조교수", "Assistant professor, Department of Materials and Production, Aalborg University"],
    ["이현욱", "Hyunwook Lee", "phd", 2022, "경상국립대학교 메카트로닉스공학 조교수", "Assistant professor, Mechatronics Engineering, Gyeongsang National University"],
    ["이찬", "Chan Lee", "phd", 2021, "영남대학교 로봇공학과 조교수", "Assistant professor, Robotics Engineering, Yeungnam University"],
    ["최정현", "Junghyun Choi", "phd", 2021, "계명대학교 자동차공학과 조교수", "Assistant professor, Automotive Engineering, Keimyung University"],
    ["최위하", "Wiha Choi", "phd", 2026, "KAIST 박사후연구원", "Postdoctoral researcher, KAIST"],
    ["노경석", "Kyoungseok Noh", "phd", 0, "", ""],
    ["전기호", "Kiho Jeon", "phd", 0, "", ""],
    ["윤하은", "Haeun Yoon", "ms", 2026, "한화시스템", "Hanwha Systems"],
    ["황지훈", "Jihoon Hwang", "ms", 2026, "DGIST 석사후연구원", "Post-master's researcher, DGIST"],
    ["홍정우", "Jeongwoo Hong", "ms", 2024, "한국로봇융합연구원(KIRO)", "Korea Institute of Robotics and Technology Convergence (KIRO)"],
    ["주성필", "Seongpil Ju", "ms", 2024, "현대자동차", "Hyundai Motor Company"],
    ["한우석", "Wooseok Han", "ms", 2023, "현대로보틱스", "Hyundai Robotics"],
    ["강우송", "Woosong Kang", "ms", 2021, "KAIST 박사과정", "Ph.D. student, KAIST"],
    ["이하윤", "Hayoon Lee", "ms", 2021, "한국표준과학연구원(KRISS)", "Korea Research Institute of Standards and Science (KRISS)"],
    ["곽수희", "Su-hui Kwak", "ms", 2019, "", ""],
    ["곽지후", "Jihoo Kwak", "ms", 2018, "", ""],
    ["박용수", "Yongsu Park", "ms", 2017, "한화시스템", "Hanwha Systems"],
    ["정주원", "Juwon Jeong", "ms", 2025, "삼성중공업", "Samsung Heavy Industries"],
    ["김준영", "Junyoung Kim", "postdoc", 2021, "한국로봇융합연구원(KIRO)", "Korea Institute of Robotics and Technology Convergence (KIRO)"],
    ["", "Asignacion Abner", "postdoc", 2019, "치바대학교(일본)", "Chiba University, Japan"],
    ["김가영", "", "etc", 0, "", ""],
    ["조영준", "", "etc", 0, "", ""],
    ["이정훈", "", "etc", 0, "", ""],
    ["조민재", "", "etc", 0, "", ""]
  ]
};
