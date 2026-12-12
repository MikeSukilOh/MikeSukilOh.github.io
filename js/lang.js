// =========================================================
// lang.js — 한국어 / 영어 문장 사전(dictionary)
//
// 구조: translations.언어["이름표"] = "문장"
//   index.html 에서 data-i18n="intro.p2" 처럼 이름표가 붙은 요소를 찾아
//   main.js 가 여기 있는 문장으로 바꿔 넣는다.
//
// 문장을 고치고 싶으면 이 파일만 고치면 된다. (HTML은 건드리지 않아도 됨)
// 주의: 한국어(ko)와 영어(en)에 같은 이름표가 모두 있어야 한다.
// =========================================================

const translations = {

  // ---------------- 한국어 ----------------
  ko: {
    "meta.title": "오석일 (Mike Oh) | 자동차 시험평가검증 엔지니어",

    // 첫 화면
    "hero.subtitle": "오석일 · 자동차 시험평가검증 엔지니어",
    "hero.tagline": "경력 {years}년 · 소음진동기술사 · 차량기술사",

    // INTRO
    "intro.sub": "소개",
    "intro.p1.before": "기계공학(소음진동) 석사 졸업 후 1996년부터 {years}년간 일해 온 엔지니어로, 그중 ",
    "intro.p1.strong": "28년을 소음진동(NVH) 개발",
    "intro.p1.after": "에 전념했습니다.",
    "intro.p2": "상용차, 광디스크 드라이브(ODD), 승용차 파워트레인까지 다양한 제품의 소음진동 문제를 다뤘습니다. 문제를 정확히 정의하고, 계측으로 물리적 원인을 규명한 뒤 해답을 찾는 것을 원칙으로 삼고 있습니다. 2024년부터는 제어기 협조제어 Fail Safety 검증을 맡아, 시험평가 경험을 새로운 분야로 넓혀 가고 있습니다.",
    "stat.unit.years": "년",
    "stat.unit.count": "개",
    "stat1.label": "경력",
    "stat2.label": "소음진동 개발",
    "stat3.label": "기술사 자격",

    // 경력 타임라인 (연도 순서)
    "t1.title": "기계공학 석사 (소음진동)",
    "t1.desc": "소음진동을 세부 전공으로 석사 과정 졸업",
    "t2.title": "삼성중공업",
    "t2.desc": "상용차 NVH 개발",
    "t3.title": "삼성전자",
    "t3.desc": "광디스크 드라이브(ODD) 소음진동 개발",
    "t4.title": "소음진동기술사 취득",
    "t4.desc": "국가기술자격 최상위 등급(기술사)",
    "t5.title": "현대자동차 · 파워트레인 NVH",
    "t5.desc": "자동변속기·수동변속기·CVT 개발, 구동계 NVH (2017년부터 파트장)",
    "t6.title": "차량기술사 취득",
    "t6.desc": "두 번째 기술사 자격",
    "t7.title": "현대자동차 · 제어 안전 검증",
    "t7.desc": "제어기 협조제어 Fail Safety 검증",
    "t8.title": "건설기계설비기사 취득",
    "t8.desc": "국가기술자격 기사 · 기계장비설비·설치 분야",
    "t9.title": "일반기계기사 취득",
    "t9.desc": "국가기술자격 기사 · 기계제작 분야",
    "t10.title": "소음진동기사 취득",
    "t10.desc": "국가기술자격 기사 · 환경 분야",

    // SKILLS
    "skills.sub": "기술 스펙",
    "skills.fields": "차량 · 기계 · 공장 · 건물 · 환경",
    "skills.strength": " — 다양한 소음진동 문제 해결 경험과 역량",
    "skills.expertise": "전문 분야",
    "ex1": "차량 소음진동(NVH) 문제 해결",
    "ex2": "기계·설비 진동 진단",
    "ex3": "공장·건물 소음진동 저감",
    "ex4": "환경 소음진동 평가",
    "ex5": "제어기 협조제어 Fail Safety 검증",
    "skills.certs": "자격",
    "cert1.name": "소음진동기술사",
    "cert1.sub": "Professional Engineer, Noise & Vibration · 2002",
    "cert2.name": "차량기술사",
    "cert2.sub": "Professional Engineer, Vehicle · 2020",
    "cert3.name": "소음진동기사",
    "cert3.sub": "Engineer, Noise & Vibration · 1998",
    "cert4.name": "일반기계기사",
    "cert4.sub": "Engineer, General Machinery · 1995",
    "cert5.name": "건설기계설비기사",
    "cert5.sub": "Engineer, Construction Machinery & Equipment · 1993",
    "skills.tools": "도구 · 계측 장비",
    "skills.toolsNote": "그 밖에 각종 소음진동 계측기 사용 가능",

    // WORK
    "work.sub": "프로젝트 · 포트폴리오",
    "card1.title": "파워트레인·구동계 NVH",
    "card1.sub": "Powertrain NVH",
    "card1.desc": "현대자동차에서 자동변속기·수동변속기·CVT 개발과 구동계 NVH 담당. 계측과 분석으로 원인을 규명하고 대책을 수립·검증.",
    "card2.title": "협조제어 Fail Safety 검증",
    "card2.sub": "Control Safety Validation",
    "card2.desc": "2024년부터 여러 제어기가 협조하는 기능이 고장 상황에서도 안전하게 동작하는지(Fail Safety) 검증.",
    "card3.title": "소음진동 문제 해결",
    "card3.sub": "Noise & Vibration Troubleshooting",
    "card3.desc": "차량뿐 아니라 기계·공장·건물·환경 소음진동 문제도 계측으로 정의하고, 원인 규명과 저감 대책을 세울 수 있습니다.",
    "card4.title": "Python 계측 데이터 분석",
    "card4.sub": "Data Analysis",
    "card4.desc": "Python·MATLAB으로 계측 데이터 후처리를 자동화. FFT·필터링·통계 분석과 리포트 생성까지 한 번에.",

    // CONTACT
    "contact.sub": "연락처",
    "contact.line1": "소음진동 · 시험평가 분야의 기술 교류와 연락을 환영합니다.",
    "contact.line2": "LinkedIn으로 연락 주세요.",
    "contact.linkedin": "LinkedIn 프로필 보기",

    // FOOTER
    "footer.updated": "최근 업데이트 2026.12"
  },

  // ---------------- 영어 ----------------
  en: {
    "meta.title": "Mike Oh | Automotive Test & Validation Engineer",

    // Hero
    "hero.subtitle": "Suk Il Oh · Automotive Test & Validation Engineer",
    "hero.tagline": "{years} Years of Experience · P.E. Noise & Vibration · P.E. Vehicle",

    // INTRO
    "intro.sub": "About Me",
    "intro.p1.before": "An engineer with {years} years of experience since 1996, following a master's degree in mechanical engineering — including ",
    "intro.p1.strong": "28 years in noise & vibration (NVH) development",
    "intro.p1.after": ".",
    "intro.p2": "I have worked on noise and vibration across commercial vehicles, optical disc drives (ODD) and passenger-car powertrains. My principle is to define the problem precisely, identify the physical root cause through measurement, and only then look for the solution. Since 2024, I have been validating the fail-safety of cooperative control between vehicle controllers, extending my test and evaluation experience into a new field.",
    "stat.unit.years": " yrs",
    "stat.unit.count": "",
    "stat1.label": "Experience",
    "stat2.label": "NVH Development",
    "stat3.label": "P.E. Licenses",

    // Career timeline
    "t1.title": "M.S. in Mechanical Engineering",
    "t1.desc": "Specialized in noise and vibration",
    "t2.title": "Samsung Heavy Industries",
    "t2.desc": "Commercial vehicle NVH development",
    "t3.title": "Samsung Electronics",
    "t3.desc": "Optical disc drive (ODD) noise & vibration development",
    "t4.title": "P.E., Noise & Vibration",
    "t4.desc": "Highest grade of Korea's national technical qualifications",
    "t5.title": "Hyundai Motor Company · Powertrain NVH",
    "t5.desc": "Automatic, manual and CVT transmission development; driveline NVH (Part Manager from 2017)",
    "t6.title": "P.E., Vehicle",
    "t6.desc": "Second Professional Engineer license",
    "t7.title": "Hyundai Motor Company · Control Safety Validation",
    "t7.desc": "Fail-safety validation of cooperative control between controllers",
    "t8.title": "Engineer, Construction Machinery & Equipment",
    "t8.desc": "Korean national technical qualification (Engineer grade)",
    "t9.title": "Engineer, General Machinery",
    "t9.desc": "Korean national technical qualification (Engineer grade)",
    "t10.title": "Engineer, Noise & Vibration",
    "t10.desc": "Korean national technical qualification (Engineer grade)",

    // SKILLS
    "skills.sub": "Technical Skills",
    "skills.fields": "Vehicles · Machinery · Factories · Buildings · Environment",
    "skills.strength": " — experience and expertise in solving diverse noise & vibration problems",
    "skills.expertise": "Areas of Expertise",
    "ex1": "Vehicle NVH troubleshooting",
    "ex2": "Machinery & equipment vibration diagnosis",
    "ex3": "Factory & building noise and vibration reduction",
    "ex4": "Environmental noise & vibration assessment",
    "ex5": "Fail-safety validation of cooperative control",
    "skills.certs": "Licenses",
    "cert1.name": "P.E., Noise & Vibration",
    "cert1.sub": "소음진동기술사 (Korea) · 2002",
    "cert2.name": "P.E., Vehicle",
    "cert2.sub": "차량기술사 (Korea) · 2020",
    "cert3.name": "Engineer, Noise & Vibration",
    "cert3.sub": "소음진동기사 (Korea) · 1998",
    "cert4.name": "Engineer, General Machinery",
    "cert4.sub": "일반기계기사 (Korea) · 1995",
    "cert5.name": "Engineer, Construction Machinery & Equipment",
    "cert5.sub": "건설기계설비기사 (Korea) · 1993",
    "skills.tools": "Tools & Instruments",
    "skills.toolsNote": "Plus a wide range of noise & vibration measurement instruments",

    // WORK
    "work.sub": "Projects · Portfolio",
    "card1.title": "Powertrain & Driveline NVH",
    "card1.sub": "파워트레인·구동계 NVH",
    "card1.desc": "At Hyundai Motor Company: NVH for automatic, manual and CVT transmission development, and driveline NVH. Root causes identified through measurement and analysis, then countermeasures defined and validated.",
    "card2.title": "Cooperative Control Fail-Safety",
    "card2.sub": "협조제어 Fail Safety 검증",
    "card2.desc": "Since 2024: verifying that functions coordinated across multiple controllers stay safe when faults occur.",
    "card3.title": "Noise & Vibration Troubleshooting",
    "card3.sub": "소음진동 문제 해결",
    "card3.desc": "Beyond vehicles, I can define noise and vibration problems in machinery, factories, buildings and the environment through measurement, identify root causes and plan reduction measures.",
    "card4.title": "Measurement Data Analysis",
    "card4.sub": "Python 계측 데이터 분석",
    "card4.desc": "Automated post-processing of measurement data with Python and MATLAB — FFT, filtering, statistics and report generation in one flow.",

    // CONTACT
    "contact.sub": "Get in Touch",
    "contact.line1": "I'm always glad to connect with people in noise & vibration and test & validation.",
    "contact.line2": "Feel free to reach out on LinkedIn.",
    "contact.linkedin": "View LinkedIn Profile",

    // FOOTER
    "footer.updated": "Last updated Dec 2026"
  }
};
