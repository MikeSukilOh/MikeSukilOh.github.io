// =========================================================
// main.js — 페이지의 "동작"을 담당하는 파일
// (문장 사전 translations 는 js/lang.js 에 있고, 이 파일보다 먼저 불러온다)
// =========================================================

// ---------- 1) 스크롤하면 헤더 배경을 어둡게 ----------

// 헤더 요소를 찾아서 변수(variable)에 담아 둔다.
// (매번 찾지 않도록 한 번만 찾아 저장 — 측정 채널을 미리 지정해 두는 것과 비슷)
const header = document.getElementById("site-header");

// 함수(function): 현재 스크롤 위치를 보고 헤더 모양을 결정한다.
// 입력 = window.scrollY (페이지가 위에서 몇 px 내려왔는지), 출력 = 헤더의 이름표(class)
function updateHeader() {
  if (window.scrollY > 50) {
    // 50px 넘게 내려왔으면 → 어두운 배경 이름표 붙이기
    header.classList.add("header-scrolled");
  } else {
    // 맨 위 근처면 → 이름표 떼기 (다시 투명)
    header.classList.remove("header-scrolled");
  }
}

// 이벤트(event) 등록: "스크롤이 일어날 때마다 updateHeader 를 실행해 달라"고 브라우저에 부탁
window.addEventListener("scroll", updateHeader);

// 페이지를 처음 열 때도 한 번 실행
// (새로고침하면 브라우저가 이전 스크롤 위치를 기억해 중간에서 시작할 수 있기 때문)
updateHeader();


// ---------- 1-1) 경력 연수 자동 계산 ----------
// 매년 "30년"을 손으로 고치지 않도록, 페이지를 열 때 오늘 날짜로 계산한다.

// 경력 시작: 삼성중공업 입사 1996년 2월 (일(day)은 몰라서 그 달 1일로 간주)
const CAREER_START = { year: 1996, month: 2 };

// 만(滿) 연수 계산 함수. 입력 = 날짜(Date), 출력 = 꽉 채운 햇수(정수)
// 예: 2026년 12월 → 30, 2027년 1월 → 30, 2027년 2월 → 31
// 날짜를 입력으로 받게 만든 이유: 미래 날짜를 넣어 보며 시험할 수 있도록
function getCareerYears(today) {
  // 우선 연도 차이를 구함 (2027 - 1996 = 31)
  let years = today.getFullYear() - CAREER_START.year;

  // getMonth()는 0~11을 돌려주므로 +1 해서 1~12월로 맞춤
  const currentMonth = today.getMonth() + 1;

  // 올해 입사 기념월(2월)이 아직 안 왔으면 1년을 빼야 "만 연수"가 됨
  if (currentMonth < CAREER_START.month) {
    years = years - 1;
  }
  return years;
}

// new Date() = 방문자 컴퓨터의 "지금" 날짜·시각
const careerYears = getCareerYears(new Date());

// 숫자 칸(<span data-career-years>)에 계산 결과를 넣음
const yearNumberElements = document.querySelectorAll("[data-career-years]");
for (const element of yearNumberElements) {
  element.textContent = careerYears;
}


// ---------- 2) 한/영 언어 전환 ----------

let currentLang = "ko"; // 현재 언어 (처음엔 한국어)

// 이름표(key)를 주면 현재 언어의 문장을 돌려주는 함수
// 예: t("contact.linkedin") → "LinkedIn 프로필 보기" 또는 "View LinkedIn Profile"
function t(key) {
  return translations[currentLang][key];
}

// 언어를 바꾸는 함수. 입력 = "ko" 또는 "en"
function setLanguage(lang) {
  currentLang = lang;

  // (1) data-i18n 이름표가 붙은 요소를 전부 찾아서 글자를 바꿈
  //     querySelectorAll = 조건에 맞는 요소를 "모두" 찾아 목록으로 돌려줌
  const elements = document.querySelectorAll("[data-i18n]");
  for (const element of elements) {
    const key = element.dataset.i18n;           // 예: "intro.p2"
    const text = translations[lang][key];       // 사전에서 문장 찾기

    if (text === undefined) {
      // 사전에 이름표가 없으면 경고만 남기고 원래 글자 유지 (F12 콘솔에서 확인 가능)
      console.warn("번역 없음:", lang, key);
    } else {
      // 문장 안의 {years} 자리표시를 계산한 경력 연수로 바꿔 끼움
      // 예: "경력 {years}년" → "경력 30년"
      // textContent = 요소 안의 글자. (HTML 태그로 해석하지 않으므로 안전)
      element.textContent = text.replace("{years}", careerYears);
    }
  }

  // (2) 페이지 언어 표시와 브라우저 탭 제목도 바꿈
  //     <html lang="..."> 는 검색엔진·화면 낭독기가 언어를 알아보는 데 사용
  document.documentElement.lang = lang;
  document.title = translations[lang]["meta.title"];

  // (3) 선택된 언어 버튼만 밝게 표시
  const buttons = document.querySelectorAll(".lang-btn");
  for (const button of buttons) {
    if (button.dataset.lang === lang) {
      button.classList.add("lang-active");
      button.setAttribute("aria-pressed", "true");   // 화면 낭독기용: "눌린 상태"
    } else {
      button.classList.remove("lang-active");
      button.setAttribute("aria-pressed", "false");
    }
  }

  // (4) 선택한 언어를 브라우저에 저장 → 다음에 열어도 그 언어로 시작
  //     localStorage = 브라우저 안의 작은 저장 공간 (사이트별로 따로, 껐다 켜도 유지)
  localStorage.setItem("lang", lang);
}

// KO / EN 버튼마다 클릭 이벤트 등록
const langButtons = document.querySelectorAll(".lang-btn");
for (const button of langButtons) {
  button.addEventListener("click", function () {
    setLanguage(button.dataset.lang);
  });
}

// 페이지를 열 때: 저장된 언어가 있으면 그것으로, 없으면 한국어로 시작
const savedLang = localStorage.getItem("lang");
if (savedLang === "en") {
  setLanguage("en");
} else {
  setLanguage("ko");
}


// ---------- 3) 휴대폰용 햄버거 메뉴 ----------
// (이전의 "이메일 복사" 기능은 이메일을 사이트에서 지우면서 함께 삭제함)

const menuButton = document.getElementById("menu-button");

// 메뉴를 열거나 닫는 함수. 입력 = true(열기) 또는 false(닫기)
function setMenuOpen(isOpen) {
  if (isOpen) {
    header.classList.add("menu-open");
  } else {
    header.classList.remove("menu-open");
  }
  // 화면 낭독기용 상태 표시. String(true) → "true"
  menuButton.setAttribute("aria-expanded", String(isOpen));
}

// 햄버거 버튼 클릭: 열려 있으면 닫고, 닫혀 있으면 엶 (토글 toggle)
menuButton.addEventListener("click", function () {
  const isOpen = header.classList.contains("menu-open"); // 지금 열려 있는지 확인
  setMenuOpen(!isOpen);                                   // ! = 반대로 (true ↔ false)
});

// 펼침 메뉴의 링크를 누르면: 해당 섹션으로 이동하면서 메뉴는 닫기
const mobileLinks = document.querySelectorAll(".mobile-link");
for (const link of mobileLinks) {
  link.addEventListener("click", function () {
    setMenuOpen(false);
  });
}
