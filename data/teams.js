// 연구팀 소개. 쉬운 설명(easy)과 전문 설명(deep)을 따로 둡니다.
window.TEAMS = [
  {
    id: "precision", ko: "정밀 제어", en: "Precision Control", bg: "#d9e2ea", fg: "#10222f",
    oneKo: "머리카락보다 얇은 오차로 기계를 움직이기", oneEn: "Moving machines with errors thinner than a hair",
    easyKo: "반도체 장비는 무거운 판을 빠르게 옮기면서도 정해진 위치에 정확히 세워야 합니다. 그런데 마찰, 진동, 모터의 힘 변동이 계속 방해합니다. 정밀 제어팀은 기계를 움직여 얻은 데이터로 그 방해의 규칙을 알아내고, 미리 지워 주는 제어기를 만듭니다.",
    easyEn: "Semiconductor equipment must move heavy stages quickly and still stop exactly on target, while friction, vibration and motor ripple keep getting in the way. This team learns the pattern of those disturbances from measured data and designs controllers that cancel them in advance.",
    deepKo: ["최적 도구변수(IV)를 이용한 모델 기반 제어기의 데이터 기반 최적화", "다차원 가우시안 프로세스 회귀를 이용한 외란 제거", "선형 파라미터 변동(LPV) 시스템의 주파수 응답 함수", "데이터 기반 예측 제어(DeePC)"],
    deepEn: ["Data-driven optimization of model-based control with optimal instrumental variables", "Disturbance rejection with multi-dimensional Gaussian process regression", "Frequency response functions of linear parameter-varying systems", "Data-enabled predictive control"],
    hwKo: "리니어 모터, 하이브리드 갠트리 스테이지, 2관성 시스템, 능동 제진 장치", hwEn: "Linear motors, hybrid gantry stage, two-inertia system, active vibration isolation"
  },
  {
    id: "quadruped", ko: "사족 보행 로봇", en: "Quadruped Robot", bg: "#1a3f58", fg: "#ffffff",
    oneKo: "네 발로 걷고, 뛰고, 한 발로는 물건을 밀기", oneEn: "Walk, jump, and push objects with one foot",
    easyKo: "네 발 로봇을 부품부터 직접 설계하고 조립합니다. 세 발로 균형을 잡으면서 남은 한 발로 물건을 미는 동작도 연구합니다. 로봇은 시뮬레이션 속에서 수없이 넘어지며 걷는 법을 배우는데, 가상 세계에서 배운 동작이 진짜 로봇에서도 통하도록 둘의 차이를 줄이는 것이 핵심입니다.",
    easyEn: "We design and assemble four-legged robots from individual parts. One study has the robot balance on three legs while the fourth pushes an object. The robot learns by falling over many times in simulation, so the key is closing the gap between the virtual world and the real robot.",
    deepKo: ["평행 링크 다리 기반 사족 로봇 설계·제작과 점프·착지 실험", "RGB-D 카메라로 접촉점을 고르는 비전 기반 다리 조작", "주파수 응답 측정과 시스템 식별을 Isaac Sim에 반영하는 Sim-to-Real 정책 이전"],
    deepEn: ["Design and development of parallel-link quadruped platforms, with jumping and landing experiments", "Vision-based legged manipulation using an RGB-D camera to select contact points", "Sim-to-real policy transfer using measured frequency responses and system identification in Isaac Sim"],
    hwKo: "직접 제작한 평행 링크 사족 로봇과 구동기", hwEn: "In-house parallel-link quadruped and actuators"
  },
  {
    id: "dualarm", ko: "양팔·지능 로봇", en: "Dual-arm & Intelligent Robot", bg: "#a6b4c0", fg: "#10222f",
    posters: ["dualarm", "intelligent"],
    oneKo: "사람의 손재주를 배우고, 자기 몸을 이해하는 로봇", oneEn: "Robots that learn human skill and understand their own body",
    easyKo: "드럼 연주자의 손목 움직임 같은 숙련된 동작을 로봇이 배우고, 다시 사람에게 가르쳐 줄 수 있을까요? 관절 14개를 가진 양팔 로봇으로 이 질문을 풀고 있습니다. 로봇은 팔을 뻗을 때와 접을 때 필요한 힘이 다른데, 이 관계를 기계학습으로 데이터에서 배웁니다. 그래서 부딪히면 부드럽게 밀려나고, 필요할 땐 단단하게 버틸 수 있습니다.",
    easyEn: "Can a robot learn a skilled motion, such as a drummer's stroke, and then teach it to a person? We study this with a two-armed robot that has 14 joints. A robot needs different forces with its arm outstretched or folded, and we learn that relationship from data with machine learning. This lets it yield softly when bumped and hold firm when needed.",
    deepKo: ["14자유도 양팔 로봇과 실시간 제어 GUI 개발", "외력에 대한 정확한 임피던스 구현", "계층적 외란 관측기를 이용한 강인한 다중 작업 제어", "특징 추출 알고리즘을 통한 체화 지능 구현", "다관절 근육 구조를 가진 이종 매니퓰레이터 개발과 제어", "GMM/GMR 기반 동역학 모델링 (EffiDynaMix)", "물리 정보를 반영한 학습 데이터 생성 (CATALYST, ICRA 2026)", "학습된 동역학을 외란 관측기에 결합 (PPLM-DOB)", "미술·음악 동작의 분석과 재현"],
    deepEn: ["14-DOF dual-arm robot and real-time control GUI", "Accurate impedance rendering for external forces", "Robust multi-task control with a hierarchical disturbance observer", "Embodied intelligence through feature extraction algorithms", "Heterogeneous manipulators with multi-articular structure", "Dynamics modeling with GMM/GMR (EffiDynaMix)", "Physics-informed training data generation (CATALYST, ICRA 2026)", "Learned dynamics inside a disturbance observer (PPLM-DOB)", "Analysis and reproduction of art and music"],
    hwKo: "14자유도 양팔 로봇, 10자유도 이종 매니퓰레이터, FBG 광섬유 센서", hwEn: "14-DOF dual-arm robot, 10-DOF heterogeneous manipulator, FBG fiber sensors"
  },
  {
    id: "vehicle", ko: "차량 제어", en: "Vehicle Control", bg: "#eef2f5", fg: "#10222f",
    oneKo: "더 편안하고, 더 멀리 가는 자동차", oneEn: "Cars that ride smoother and go farther",
    easyKo: "과속방지턱을 넘어도 몸이 흔들리지 않는 차, 브레이크를 밟을 때 버려지는 에너지를 최대한 되찾는 전기차를 연구합니다. 바퀴 네 개를 각각 돌리고 꺾을 수 있으면 할 수 있는 일이 훨씬 많아집니다. 핸들과 바퀴가 전선으로만 이어진 차에서 자연스러운 손맛을 만드는 연구도 합니다.",
    easyEn: "We work on cars that stay steady over speed bumps and electric cars that recover as much braking energy as possible. When each of the four wheels can drive and steer on its own, far more becomes possible. We also create a natural steering feel for cars whose wheel is connected only by wire.",
    deepKo: ["CAV 기술 기반 4륜 구동·4륜 조향 전동화 차량의 회생에너지 극대화", "차량 동역학 기반 3륜 모바일 로봇의 횡속도 제어", "직렬 탄성 구동기(SEA) 기반 능동 서스펜션의 승차감 향상 제어"],
    deepEn: ["Regenerative energy maximization for 4WD/4WS electric vehicles using CAV technology", "Lateral velocity control of a three-wheeled mobile robot", "Ride-comfort control with a series-elastic active suspension"],
    hwKo: "쿼터카 서스펜션, 스티어 바이 와이어 장치, 3륜 모바일 로봇", hwEn: "Quarter-car suspension, steer-by-wire rig, three-wheeled mobile robot"
  }
];
// 네 팀에 딱 맞지 않는 논문 주제 (필터에만 사용)
window.TOPICS = [
  { id: "actuator", ko: "구동기·힘 제어", en: "Actuators & force" },
  { id: "rehab", ko: "재활·보조", en: "Rehab & assist" },
  { id: "other", ko: "기타", en: "Other" }
];
// 처음 보는 단어 사전: [한글, 영문, 쉬운 설명(한글), 쉬운 설명(영문)]
window.TERMS = [
  ["외란 관측기", "Disturbance observer (DOB)", "바람이나 마찰처럼 예상 못 한 힘을 계산으로 알아내 바로 지워 주는 알고리즘입니다. 우리 연구실의 기본기입니다.", "An algorithm that works out unexpected forces such as wind or friction and cancels them right away. It is the lab's core tool."],
  ["직렬 탄성 구동기", "Series elastic actuator (SEA)", "모터와 로봇 팔 사이에 스프링을 넣은 구동기입니다. 스프링이 늘어난 길이로 힘을 재고, 부딪혀도 충격이 부드럽습니다.", "A motor with a spring between it and the robot arm. The spring's stretch measures the force and softens impacts."],
  ["임피던스 제어", "Impedance control", "로봇을 원하는 만큼 물렁하거나 딱딱하게 만드는 제어입니다. 문을 열 때와 물건을 받을 때 손의 힘이 다른 것과 같습니다.", "Control that makes a robot as soft or stiff as you want, the way your hand changes between opening a door and catching a ball."],
  ["시스템 식별", "System identification", "기계를 일부러 흔들어 보고, 그 반응으로 기계의 성질을 수식으로 알아내는 일입니다.", "Shaking a machine on purpose and working out its equations from how it responds."],
  ["디커플링", "Decoupling", "한 축을 움직이면 다른 축까지 같이 흔들리는 기계가 많습니다. 이렇게 서로 얽힌 움직임을 풀어서 축마다 따로 제어할 수 있게 만드는 방법입니다.", "In many machines, moving one axis also shakes another. Decoupling untangles these linked motions so that each axis can be controlled on its own."],
  ["Sim-to-Real", "Sim-to-real", "시뮬레이션에서 배운 동작을 진짜 로봇으로 옮기는 일입니다. 가상과 현실의 차이를 줄이는 것이 어렵습니다.", "Moving a skill learned in simulation onto a real robot. The hard part is the gap between the two worlds."]
];
window.PROJECTS = {
  now: [
    ["한국연구재단", "지능형 로봇의 빠르고 정확한 동작을 위한 새로운 로봇제어 이론체계 구축연구"],
    ["산업통상자원부", "행성 지표 탐사용 로버 현가장치, 작업기 및 통합 모듈 개발"],
    ["산업통상자원부", "다양한 조건의 커스터마이징이 가능한 프레임리스 모터 기반 저기어비 일체형 스마트 구동기 개발"],
    ["산업통상자원부", "Digital Neuralwalk Project: 척수 신경 신호 디코딩과 인공 근육을 통한 자연스러운 보행"],
    ["나우로보틱스", "좌우 특성이 다른 운동특성을 가지는 양팔로봇 개발"],
    ["뉴로메카", "Bi-lateral Drive Gear 구동기: 협동·휴머노이드 관절용 고성능 구동 플랫폼"],
    ["현대로보틱스", "고중량 로봇 이동시의 잔여진동 억제를 위한 제어알고리즘 개발"],
    ["파크시스템스", "디지털 제어기 기반 능동 제진 제어연구"]
  ],
  past: [
    ["한국산업기술평가관리원", "다중안전 설계기반 4륜 조향 SBW시스템 개발"],
    ["민군기술협력사업", "상호연동 모듈형 근력보조 엑소수트 기술 개발"],
    ["연구재단 이공분야기초연구사업", "멀티모달 제어 및 관측을 이용한 로봇의 인간 신체 지능 학습 및 구현"],
    ["연구재단 이공분야기초연구사업", "소형 모빌리티의 주행거리 향상을 위한 모델예측 제어기반의 구동/조향 토크 최적분배 알고리즘에 대한 연구"],
    ["한국산업기술평가관리원", "충격량 최소화 및 충돌 대응이 가능한 사용자 안전성 보장형 연성 드라이빙 모듈 및 연성 매니퓰레이터 개발"],
    ["한국산업기술평가관리원", "일반인의 근기능 향상을 위하여 근육의 상태를 측정/평가하고 다양한 운동부하를 생성하는 운동로봇의 원천기술개발"],
    ["정보통신기획평가원", "경기전략을 수립하고 경기 수행이 가능한 인공지능 컬링 로봇 기술 개발"],
    ["연구재단 교육인력양성사업", "임피던스 제어기반의 인체 근육구조 모방형 로봇을 이용한 근력운동시스템 개발"],
    ["연구재단 이공분야기초연구사업", "고성능 탄성구동기 기반 로봇이용 스포츠 트레이닝 시스템 연구"],
    ["연구재단 이공분야기초연구사업", "극한지 탐사 시스템을 위한 자연 동역학 기반의 초고효율 이동 메커니즘 연구"],
    ["현대엔지비 (현대자동차)", "자율주행 전기차의 승차감 성능 극대화를 위한 탄성메커니즘을 활용한 전자-기계식 댐퍼 기술 개발"],
    ["현대엔지비 (현대자동차)", "CAV 기술 기반 4륜 조향/4륜 구동 전동화 차량의 회생에너지 극대화 주행 기술"],
    ["현대엔지비 (현대자동차)", "E코너모듈 시스템 대조향 제어 알고리즘 개발 및 검증"],
    ["나우로보틱스", "무인이동로봇의 정밀 주행에 관련된 제어 연구"],
    ["현대엔지비 (현대자동차)", "서스펜션의 승차감 성능 향상을 위한 Fully-Active Strut Top Mount System 연구"],
    ["현대엔지비 (현대자동차)", "E-Corner Module 신개념 서스펜션 및 조향 연구"],
    ["현대엔지비 (현대자동차)", "AWD 전동화 차량의 CAV 기술 기반 에너지 회생 극대화 기술 연구"],
    ["삼성전자미래기술육성센터", "로봇 피부의 분산형 5감 인지용 말초신경계 광섬유센서망 개발"],
    ["한화테크윈", "외란관측기 기반 안정화 제어 알고리즘의 개발"],
    ["한국정공", "장력제어를 이용한 가정용 운동기구 개발"],
    ["현대엔지비 (현대자동차)", "스티어링 드라이브라인 토크변동 보상로직 개발을 위한 수학적 모델 개발"],
    ["아진엑스텍", "Cross-Coupled Gantry용 제어기의 자동 튜닝 과정 개발"],
    ["아진엑스텍", "Cross-Coupled Gantry Control 구현을 위한 리니어 모터용 제어기 설계"],
    ["Y.T.M", "전동 휠체어의 고사양 운동구현을 위한 제어기 설계"]
  ]
};
