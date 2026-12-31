// 소식. 새 소식은 맨 위에 추가하세요. 사진은 assets/news/ 에 넣고 파일 이름만 적습니다.
// 사진마다 설명을 달려면 이름 대신 { f: "14", ko: "설명", en: "Caption" } 로 적습니다. 예) img: [{ f: "14", ko: "개회식" }, "13"]
// c: paper(논문) award(수상·선정) conf(학회) visit(교류) life(일상) robot(로봇)
window.NEWS = [
  { d: "2026.09.17", c: "life", ko: "오세훈 교수님 생신을 축하드립니다!", en: "Happy birthday, Professor Oh!", img: ["00"] },
  { d: "2026.08.31", c: "award", ko: "공태준 통합과정생이 2026년 한국연구재단 박사과정생연구장려금지원사업에 선정되었습니다.", en: "Taejune Kong has been selected for the 2026 Ph.D. Student Research Incentive Support Program by the NRF of Korea.", img: [] },
  { d: "2026.08.31", c: "award", ko: "김태훈 통합과정생이 2026년 한국연구재단 박사과정생연구장려금지원사업에 선정되었습니다.", en: "Taehoon Kim has been selected for the 2026 Ph.D. Student Research Incentive Support Program by the NRF of Korea.", img: [] },
  { d: "2026.08.26", c: "life", ko: "하계 워크샵을 다녀왔습니다. 맛있는 음식과 다양한 활동으로 다시 연구할 힘을 충전했습니다.", en: "We went on our summer workshop: good food, activities, and new energy for research.", img: ["01"] },
  { d: "2026.07.02", c: "life", ko: "윤제권 통합과정생의 생일을 축하했습니다.", en: "We celebrated Jekwon Yoon's birthday at the lab.", img: ["02"] },
  { d: "2026.06.30", c: "life", ko: "퀸 한화, 취업을 축하드립니다!", en: "Queen Hanhwa, congratulations on joining the company!", img: ["05"] },
  { d: "2026.04.10", c: "life", ko: "이창민 박사과정생의 생일을 축하했습니다.", en: "We celebrated Changmin Lee's birthday at the lab.", img: ["06"] },
  { d: "2026.03.27", c: "life", ko: "연구실 단체 회식을 했습니다.", en: "We enjoyed a lab dinner together.", img: ["07", "09"] },
  { d: "2026.03.06", c: "conf", ko: "오세훈 교수님이 General Chair를 맡은 SAMCON·AMC 2026 학회가 성공적으로 개최되었습니다. 도쿄대, AIST 등 다양한 배경의 학생·연구자들과 교류했습니다.", en: "SAMCON & AMC 2026, chaired by Prof. Sehoon Oh as General Chair, was successfully held. We met students and researchers from the University of Tokyo, AIST and more.", img: ["14", "13", "16", "17", "15", "18"] },
  { d: "2026.03.06", c: "visit", ko: "SAMCON 기간 동안 오세훈 교수님의 지도교수이신 Yoichi Hori 교수님을 비롯한 많은 분이 연구실을 방문해 주셨습니다.", en: "During SAMCON, many professors and students visited our lab, including Prof. Yoichi Hori, the Ph.D. advisor of Prof. Oh.", img: ["10", "11", "12"] },
  { d: "2026.02.11", c: "robot", ko: "처음부터 끝까지 직접 만든 새로운 4족 로봇이 완성되었습니다!", en: "Our new quadruped robot is complete, built entirely from scratch.", img: ["21", "20", "19"] },
  { d: "2026.02.04", c: "life", ko: "동계 워크샵을 다녀왔습니다.", en: "We went on our winter workshop.", img: ["23", "22", "24", "25"] },
  { d: "2025.12.10", c: "life", ko: "송준호 통합과정생의 생일을 축하했습니다.", en: "We celebrated Junho Song's birthday at the lab.", img: ["27"] },
  { d: "2025.11.07", c: "conf", ko: "정영훈, 윤제권, 여창민 통합과정생, 여호영 박사과정생, 김장호 석사과정생이 인천에서 열린 ICCAS 2025에서 발표했습니다. (Kouhei Ohnishi 교수님과 한 컷!)", en: "Younghun Chung, Jekwon Yoon, Changmin Yeo, Hoyeong Yeo and Jangho Kim presented at ICCAS 2025 in Incheon, Korea. (Snapshot with Professor Kouhei Ohnishi!)", img: ["28", "31", "30", "29", "32"] },
  { d: "2025.10.18", c: "conf", ko: "윤제권, 홍진송 통합과정생, 여호영 박사과정생이 중국 항저우에서 열린 IROS 2025에서 발표했습니다.", en: "Jekwon Yoon, Jinsong Hong and Hoyeong Yeo presented at IROS 2025 in Hangzhou, China.", img: ["34", "35"] },
  { d: "2025.09.30", c: "life", ko: "나현빈 박사과정생의 생일을 축하했습니다.", en: "We celebrated Hyunbin Na's birthday at the lab.", img: ["36"] },
  { d: "2025.09.18", c: "life", ko: "오세훈 교수님 생신을 축하드립니다!", en: "Happy birthday, Professor Oh!", img: ["37"] },
  { d: "2025.08.29", c: "award", ko: "김장호 석사과정생이 2025년 한국연구재단 석사과정생연구장려금지원사업에 선정되었습니다.", en: "Jangho Kim has been selected for the 2025 Master's Student Research Incentive Support Program by the NRF of Korea.", img: [] },
  { d: "2025.08.07", c: "life", ko: "여름학기 인턴 학생들과 한 컷, 고생하셨습니다!", en: "A group photo with our summer interns. Thank you, everyone!", img: ["39"] },
  { d: "2025.07.21", c: "paper", ko: "최원혁 통합과정생의 능동 서스펜션 논문이 IEEE/ASME Transactions on Mechatronics에 게재되었습니다.", en: "Wonhyeok Choi's paper on a series-elastic active suspension was published in IEEE/ASME Transactions on Mechatronics.", img: ["42", "41", "40"], doi: "10.1109/TMECH.2025.3570348" },
  { d: "2025.07.10", c: "life", ko: "하계 인턴 학생들과 함께 회식을 했습니다.", en: "We enjoyed a lab dinner with our summer interns.", img: ["43"] },
  { d: "2025.07.10", c: "life", ko: "Sasha 박사과정생, 윤하은 석사과정생의 생일을 축하했습니다.", en: "We celebrated the birthdays of Sasha and Haeun Yoon.", img: ["26"] },
  { d: "2025.07.07", c: "life", ko: "윤제권, 홍진송 통합과정생의 생일을 축하했습니다.", en: "We celebrated the birthdays of Jekwon Yoon and Jinsong Hong.", img: ["44"] },
  { d: "2025.01.06", c: "paper", ko: "윤원범 박사 졸업생의 다중 작업 제어 논문이 IEEE/ASME Transactions on Mechatronics에 게재되었습니다.", en: "Ph.D. graduate Wonbum Yun's paper on robust multitask control was published in IEEE/ASME Transactions on Mechatronics.", img: ["46", "45"], doi: "10.1109/TMECH.2024.3519594" },
  { d: "2024.10.14", c: "conf", ko: "최기영, 홍진송, 여창민 통합과정생이 아랍에미리트 아부다비에서 열린 IROS 2024에서 발표했습니다.", en: "Kiyoung Choi, Jinsong Hong and Changmin Yeo presented at IROS 2024 in Abu Dhabi, UAE.", img: ["47", "48", "49"] },
  { d: "2024.09.27", c: "award", ko: "홍정우 석사 졸업생이 산업혁신인재 성장지원(해외연계) 사업에 선발되어 독일 프라운호퍼 IPK에서 6개월간 파견 연구를 수행합니다.", en: "Master's graduate Jeongwoo Hong was selected as a Research Fellow and will spend six months at Fraunhofer IPK in Germany.", img: [] },
  { d: "2024.09.10", c: "paper", ko: "강우송, 홍정우 석사 졸업생과 여창민 통합과정생의 다리 로봇 달리기 제어 논문이 IEEE RA-L에 게재되었습니다.", en: "A paper on running control by Woosong Kang, Jeongwoo Hong and Changmin Yeo was published in IEEE RA-L.", img: ["52", "51"], doi: "10.1109/LRA.2024.3458592" },
  { d: "2024.08.29", c: "award", ko: "여호영 석사과정생이 2024년 한국연구재단 석사과정생연구장려금지원사업에 선정되었습니다.", en: "Hoyeong Yeo has been selected for the 2024 Master's Student Research Incentive Support Program by the NRF of Korea.", img: [] },
  { d: "2024.07.19", c: "conf", ko: "여호영 석사과정생이 미국 보스턴에서 열린 AIM 2024에서 발표했습니다.", en: "Hoyeong Yeo presented at AIM 2024 in Boston, USA.", img: ["54"] },
  { d: "2024.06.20", c: "conf", ko: "천다솔 박사후연구원, 김태훈, 여창민, 홍진송 통합과정생, 여호영 석사과정생이 울산에서 열린 ISIE 2024에서 발표했습니다.", en: "Dasol Cheon, Taehoon Kim, Changmin Yeo, Jinsong Hong and Hoyeong Yeo presented at ISIE 2024 in Ulsan, Korea.", img: ["55", "56", "57", "58"] },
  { d: "2023.12.16", c: "visit", ko: "고려대 인공지능학과 최성준 교수님이 MCL을 방문해 교류의 시간을 가졌습니다.", en: "Professor Sungjoon Choi of Korea University visited MCL.", img: ["59", "60", "61"] },
  { d: "2023.11.28", c: "conf", ko: "정하늘 박사과정생이 일본 요코하마에서 열린 제22회 IFAC World Congress에서 발표했습니다.", en: "Hanul Jung presented at the 22nd IFAC World Congress in Yokohama, Japan.", img: ["62"] },
  { d: "2023.10.20", c: "award", ko: "Kangwagye Samuel 박사후연구원이 여수에서 열린 ICCAS 2023에서 Outstanding Paper Award Finalist로 선정되었습니다.", en: "Kangwagye Samuel was a finalist for the Outstanding Paper Award at ICCAS 2023.", img: ["63"] },
  { d: "2023.10.19", c: "conf", ko: "윤제권 통합과정생이 싱가포르에서 열린 IECON 2023에서 발표했습니다.", en: "Jekwon Yoon presented at IECON 2023 in Singapore.", img: ["64"] },
  { d: "2023.10.05", c: "conf", ko: "윤원범 박사과정생, 배상진 연구원이 디트로이트에서 열린 IROS 2023에서 발표했습니다.", en: "Wonbum Yun and Sangjin Bae presented at IROS 2023 in Detroit, USA.", img: ["65", "66", "67"] },
  { d: "2023.06.16", c: "visit", ko: "에인트호번 공과대학의 Tom Oomen 교수님이 MCL을 방문해 교류의 시간을 가졌습니다.", en: "Professor Tom Oomen of Eindhoven University of Technology visited MCL and met with our students.", img: ["68", "69", "70", "71"] }
];

// 유튜브 영상: [유튜브 ID, 연도, 제목, 발표처]
window.VIDEOS = [
  ["1hw11WknKo8", 2025, "EffiDynaMix: A Novel Gaussian Mixture Model for Robot Inertia Model Derivation with Dynamics-Motivated Optimal Excitation", "ICRA 2025"],
  ["urpXYhm0nL0", 2024, "Identification of Flexible Joint Robot Inertia Matrix Using Frequency Response Analysis", "IROS 2024"],
  ["EIwAW2uqI5Q", 2024, "Spring Loaded Inverted Pendulum Nature Embodied Robust Quadruped Robot Control", "IROS 2024"],
  ["VGKLQNBDh8k", 2024, "Robust Elastic Structure Preserving Control for High Impedance Rendering of Series Elastic Actuator", "IEEE RA-L 2024"],
  ["hRTu4nycJkY", 2024, "Robust Elastic Structure Preserving Control for High Impedance Rendering of Series Elastic Actuator (2)", "IEEE RA-L 2024"],
  ["8XfkdHEdWDs", 2024, "Improved Contact Stability for Admittance Control of Industrial Robots with Inverse Model Compensation", "IROS 2024"],
  ["Rc5AljF3JOA", 2024, "Novel Series Elastic Actuator Towards High Torque Capacity With High Sensitive Torque Measurement", "IEEE RA-L 2024"],
  ["aD_p5574y-A", 2024, "Iterative Periodic Running Control Through Swept Angle Adjustment With Modified SLIP Model", "IEEE RA-L 2024"],
  ["X6dbFN0fN40", 2024, "Dynamic Contact Force Estimation via Integration of Soft Sensor Based on Fiber Bragg Grating and Series Elastic Actuator", "IEEE RA-L 2024"],
  ["yjFhr-6wI3Q", 2023, "Task Space Outer-Loop Integrated DOB-Based Admittance Control of an Industrial Robot", "IEEE T-CST 2024"]
];
