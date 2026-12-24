'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });
}



// testimonials variables (guarded — section may be removed)
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

if (modalContainer && modalCloseBtn && overlay) {

  // modal toggle function
  const testimonialsModalFunc = function () {
    modalContainer.classList.toggle("active");
    overlay.classList.toggle("active");
  }

  // add click event to all modal items
  for (let i = 0; i < testimonialsItem.length; i++) {

    testimonialsItem[i].addEventListener("click", function () {

      modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
      modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
      modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
      modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

      testimonialsModalFunc();

    });

  }

  // add click event to modal close button
  modalCloseBtn.addEventListener("click", testimonialsModalFunc);
  overlay.addEventListener("click", testimonialsModalFunc);

}



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

// 언어 전환과 무관하게 필터가 동작하도록, 로드 시점의 영어 라벨을 데이터 속성에 고정
for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].dataset.filterValue = filterBtn[i].innerText.trim().toLowerCase();
}
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].dataset.filterValue = selectItems[i].innerText.trim().toLowerCase();
}

if (select) {
  select.addEventListener("click", function () { elementToggleFunc(this); });
}

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = (this.dataset.filterValue || this.innerText).toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = (this.dataset.filterValue || this.innerText).toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables (guarded — form replaced with direct links)
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

if (form && formBtn) {
  // add event to all form input field
  for (let i = 0; i < formInputs.length; i++) {
    formInputs[i].addEventListener("input", function () {

      // check form validation
      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }

    });
  }
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// 언어 전환과 무관하게 탭 전환이 동작하도록, 로드 시점의 영어 라벨을 데이터 속성에 고정
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].dataset.navTarget = navigationLinks[i].innerHTML.trim().toLowerCase();
}

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    const target = (this.dataset.navTarget || this.innerHTML).trim().toLowerCase();
    for (let i = 0; i < pages.length; i++) {
      if (target === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}



/* ─────────────────────────────────────────────────────────────
   i18n — 한국어/영어 토글
   토글 버튼은 네비바에 동적으로 추가되며, 선택 언어는 localStorage에 저장
   ───────────────────────────────────────────────────────────── */

(function () {

  // [selector, 한국어] — 셀렉터는 요소 하나만 가리켜야 함
  const KO = [
    // 사이드바
    [".sidebar .title", "사업개발 · 프로젝트 관리"],
    ["[data-sidebar-btn] span", "연락처 보기"],
    ["#resume-download span", "이력서 다운로드"],
    [".contacts-list .contact-item:nth-child(1) .contact-title", "이메일"],
    [".contacts-list .contact-item:nth-child(2) .contact-title", "링크드인"],
    [".contacts-list .contact-item:nth-child(3) .contact-title", "깃허브"],
    [".contacts-list .contact-item:nth-child(4) .contact-title", "위치"],
    [".contacts-list .contact-item:nth-child(4) address", "부산 · 원격 근무"],

    // 네비바
    [".navbar-list .navbar-item:nth-child(1) .navbar-link", "소개"],
    [".navbar-list .navbar-item:nth-child(2) .navbar-link", "이력"],
    [".navbar-list .navbar-item:nth-child(3) .navbar-link", "포트폴리오"],
    [".navbar-list .navbar-item:nth-child(4) .navbar-link", "연락처"],

    // About
    [".about .article-title", "소개"],
    [".about-text p:nth-of-type(1)", "국제통상학을 공부하면서 공장이 실제로 어떻게 돌아가는지는 미시간에서 6개월 동안 배웠습니다. 미시간에 가기까지는 부경대 교환학생으로서 전례가 없던 과정을 거쳤습니다. 원래 교환 대학은 한 곳만 지원할 수 있지만 학교 승인을 받아 미국 대학 두 곳에서 공부했습니다. 또 부경대 교환학생 중 아무도 활용한 적 없던 J-1 Academic Training(전공과 관련된 실무 연수)이라는 길을 찾아 양교 국제교류 담당 부서에 협약을 제안했습니다. 두 학교가 협약을 맺을 때까지 함께 절차를 밟았고 승인을 받아 교환학생을 마친 뒤에도 미국에 남을 수 있었습니다. 그렇게 일하게 된 곳이 자동차 부품사(Tier-1)의 품질관리 부서였습니다. 현장 감사와 문서관리, 리워크 재고 실사를 직접 했습니다. 일 자체보다 그 일을 둘러싼 서류가 문제였습니다. QC 매니저와 요건을 정리하고 경영진 승인을 받은 뒤 시스템을 직접 만들었고 지금 그 시스템을 쓰는 현장 감독자 교육까지 맡았습니다."],
    [".about-text p:nth-of-type(2)", "이 일이 계기가 되어 한국에서 개인사업자를 등록하고 Hansae Mobility USA와 외주 계약을 맺었습니다. 지금은 부산에서 SOP 작성과 프로젝트 마무리를 맡고 미국 QC·IT팀과 함께 시스템을 유지하고 있습니다. 분석 쪽 일도 합니다. AI 하드웨어 제품의 스웨덴 시장 진입 리서치를 했고 부산항만공사·부산연구원 무역물류 공모전에서 1위를 했습니다. 올해는 고령 상권이 왜 신진대사를 멈추는지 분석해 시 빅데이터 공모전에 출품했습니다. 현장을 아는 것이 강점이 되는 사업개발·프로젝트 관리 일을 찾고 있습니다."],
    [".service-title", "하는 일"],
    [".service-list .service-item:nth-child(1) .service-item-title", "사업개발"],
    [".service-list .service-item:nth-child(1) .service-item-text", "스웨덴 시장 진출 리서치를 이끌었고 부산항만공사 무역물류 공모전에서 1위를 했습니다. 직접 등록한 개인사업자로 미국 기업과 B2B 외주 계약을 맺었습니다."],
    [".service-list .service-item:nth-child(2) .service-item-title", "프로젝트 관리"],
    [".service-list .service-item:nth-child(2) .service-item-text", "QC 체크시트 웹앱을 요건 정리부터 현장 도입까지 맡았습니다. QC 매니저와 범위를 정하고 경영진 승인을 받아 현장 감독자 약 15명을 교육했고, 지금은 프로젝트 마무리와 인수인계를 담당합니다."],
    [".service-list .service-item:nth-child(3) .service-item-title", "QC 디지털화"],
    [".service-list .service-item:nth-child(3) .service-item-text", "종이 체크시트를 운영 웹앱으로 전환. 규격 검증, SPC 관리도, 교대 추적, 자동 리포트 지원."],
    [".service-list .service-item:nth-child(4) .service-item-title", "업무 자동화"],
    [".service-list .service-item:nth-child(4) .service-item-text", "Excel/VBA·Python 도구로 몇 시간 걸리던 반복 보고 업무를 몇 분 안에 끝냅니다."],
    [".service-list .service-item:nth-child(5) .service-item-title", "AI 활용 개발"],
    [".service-list .service-item:nth-child(5) .service-item-text", "보안 가드레일을 포함한 설계 → 구현 → 검증 → 배포 표준 파이프라인. 사내 대회 수상."],
    [".service-list .service-item:nth-child(6) .service-item-title", "데이터·ERP 분석"],
    [".service-list .service-item:nth-child(6) .service-item-text", "실제 공장 데이터를 SQL로 분석해 ERD 문서화, 테이블 명세, 보고서 연동까지 진행."],

    // Resume
    [".resume .article-title", "이력"],
    [".resume section:nth-of-type(1) .title-wrapper h3", "경력"],
    [".resume section:nth-of-type(1) .timeline-item:nth-child(1) .timeline-item-title", "세이원(개인사업자) 컨설팅·소프트웨어 개발 외주"],
    [".resume section:nth-of-type(1) .timeline-item:nth-child(1) span", "2026.08 ~ 현재"],
    [".resume section:nth-of-type(1) .timeline-item:nth-child(1) .timeline-text", "인턴십 종료 후 개인사업자를 등록해 Hansae Mobility USA와 B2B 외주 계약 체결. 미국 QC·IT팀과 원격으로 협업하며 SOP·품질 문서 작성과 프로젝트 마무리·인수인계를 지원하고 QC 디지털화 시스템을 유지·확장 중. 교대 스케줄러 앱은 생산 현장 도입 완료, QC 체크시트 웹앱은 전면 도입을 앞둔 최종 파일럿 진행 중."],
    [".resume section:nth-of-type(1) .timeline-item:nth-child(2) .timeline-item-title", "Hansae Mobility USA 품질관리(QC) 인턴 (미시간 폰티악)"],
    [".resume section:nth-of-type(1) .timeline-item:nth-child(2) span", "2026.01 — 2026.06"],
    [".resume section:nth-of-type(1) .timeline-item:nth-child(2) .timeline-text", "현장 감사, 품질 알림 후속 조치, 리워크 재고 실사, 문서관리 등 품질 실무를 직접 수행한 뒤 부서 유일의 개발 담당으로서 같은 업무를 디지털화. OEM 프로그램 2개·라인 10개·파트넘버 약 50종을 커버하는 QC 체크시트 웹앱(Next.js · Prisma · SQL Server) 구축, 반복 Excel 보고서 6종 VBA 자동화, 생산 관리자 약 15명 교육."],
    [".resume section:nth-of-type(1) .timeline-item:nth-child(3) .timeline-item-title", "국제 마케팅 프로젝트 리더 (부산)"],
    [".resume section:nth-of-type(1) .timeline-item:nth-child(3) span", "2024.09 — 2024.12"],
    [".resume section:nth-of-type(1) .timeline-item:nth-child(3) .timeline-text", "AI 노트테이킹 디바이스의 스웨덴 시장 진출(GTM) 리서치 총괄. 수요 추정, 경쟁 앱 6종 벤치마크, GDPR 리스크 평가를 수행하고 경영진 브리프 및 런칭 덱 산출."],
    [".resume section:nth-of-type(1) .timeline-item:nth-child(4) .timeline-item-title", "대한민국 육군 1종 창고 보급병, 병장"],
    [".resume section:nth-of-type(1) .timeline-item:nth-child(4) span", "2020.12 — 2022.06"],
    [".resume section:nth-of-type(1) .timeline-item:nth-child(4) .timeline-text", "12개 품목군의 부대 재보급을 촉박한 일정 속에서 관리. 성과를 인정받아 조기진급, 병장 만기전역."],

    [".resume section:nth-of-type(2) .title-wrapper h3", "학력"],
    [".resume section:nth-of-type(2) .timeline-item:nth-child(1) .timeline-item-title", "부경대학교"],
    [".resume section:nth-of-type(2) .timeline-item:nth-child(1) span", "2027년 8월 졸업예정"],
    [".resume section:nth-of-type(2) .timeline-item:nth-child(1) .timeline-text", "국제통상학·빅데이터융합 복수전공. 부산. 교환 대학은 한 곳만 지원할 수 있지만 학교 승인을 받아 부경대 학생 최초로 미국 대학 두 곳에서 교환학생 과정 수료."],
    [".resume section:nth-of-type(2) .timeline-item:nth-child(2) .timeline-item-title", "Wayne State University 교환학생"],
    [".resume section:nth-of-type(2) .timeline-item:nth-child(2) span", "2025.05 — 2025.12"],
    [".resume section:nth-of-type(2) .timeline-item:nth-child(2) .timeline-text", "미국 자동차 산업의 중심지, 디트로이트에서 교환학생 과정 수료. 부경대와 웨인주립대 간 J-1 Academic Training 협약을 직접 제안하고 양교 국제교류 담당 부서와 함께 체결까지 절차를 진행. 이후 부경대 교환학생 최초로 Hansae Mobility USA에서 Academic Training을 마침."],
    [".resume section:nth-of-type(2) .timeline-item:nth-child(3) .timeline-item-title", "Georgia College & State University 교환학생"],
    [".resume section:nth-of-type(2) .timeline-item:nth-child(3) span", "2025.01 — 2025.05"],
    [".resume section:nth-of-type(2) .timeline-item:nth-child(3) .timeline-text", "미국 조지아주 밀리지빌에서 교환학생 과정 수료."],

    [".resume section:nth-of-type(3) .title-wrapper h3", "수상"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(1) .timeline-item-title", "2026 정보융합대학 융합캡스톤디자인 경진대회 우수상"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(1) span", "국립부경대 정보융합대학장상 · 2026"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(1) .timeline-text", "2개 학과 2인 팀. 회의를 실시간으로 받아 적다가 지난 결정과 어긋나는 말이 나오면 지난 합의를 보여 주며 먼저 묻고, 회의 뒤 할 일을 Jira에 올리는 AI 회의 보조 플랫폼을 만듦. 최종 20팀 포스터 발표에서 실제로 시연."],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(2) .timeline-item-title", "2026 PKNU 창업동아리 경진대회 장려상(팀) · 개인 은메달"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(2) span", "국립부경대 앵커본부 · 2026"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(2) .timeline-text", "창업동아리 대상 AI × 창업 아이디어 경진대회. 해외 공장 품질을 원격으로 관리하는 세이원(SAYWON)을 1인 팀으로 준비·발표해 팀 장려상과 개인 은메달을 함께 받음."],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(3) .timeline-item-title", "2026 수영 전국 대학생 로컬 콘텐츠 개발 경진대회 4등"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(3) span", "부산 수영구청 · 2026"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(3) .timeline-text", "3인 팀 대표. 매주 열리는 광안리 드론쇼가 끝난 뒤 지하철역으로 몰리는 귀가 인파를 지하철 승하차 자료와 보행길 지도로 진단하고, 드론 길 안내·일방통행 길·상점 할인으로 인파를 나누는 안전관리 방안을 제안. 본선 18팀 중 4등."],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(4) .timeline-item-title", "PNU 앵커톤 우수상"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(4) span", "부산대학교 창업지원단장상 · 2026"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(4) .timeline-text", "부산 지역 앵커사업 대학이 추천한 창업팀이 겨루는 1박 2일 창업 해커톤(2인 1팀). 해외 공장 품질을 원격으로 관리하는 세이원(SAYWON)으로 고객사 미션, 선배창업가의 실제 애로사항을 푸는 밤샘 미션, TIPS 선배창업가·투자사 심사의 IR 발표를 거쳐 우수상 수상."],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(5) .timeline-item-title", "제10회 대한민국 장애인인식개선 콘텐츠 공모전 교육부장관상"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(5) span", "(사)전국장애인부모연대 · 2026"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(5) .timeline-text", "글 부문 대학부. 디트로이트 8마일 일대에서 장애를 가진 분들과 함께한 봉사 경험을 바탕으로 쓴 수필 「8마일 위의 식탁」."],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(6) .timeline-item-title", "Anchor Global Camp IR 피칭 우수상"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(6) span", "부경대 앵커본부 · 싱가포르 · 2026"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(6) .timeline-text", "싱가포르 Anchor Global Camp에서 해외 공장 품질을 원격으로 관리하는 세이원(SAYWON)을 영어로 IR 피칭해 우수상 수상."],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(7) .timeline-item-title", "부산연합기술지주 투자의향서(LOI)"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(7) span", "부산연합기술지주 · 2026"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(7) .timeline-text", "싱가포르 Anchor Global Camp IR 피칭 대회 참여 기업으로 세이원(SAYWON) 원격품질관리시스템에 대한 투자의향서를 받음."],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(8) .timeline-item-title", "요즘것들 매거진 대회 입상"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(8) span", "메이캔(요즘것들) · 2026"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(8) .timeline-text", "'대학생 AI 활용법' 주제 매거진 대회. 직접 만든 DB 탐색기로 AI에게 유료 학술 DB 89곳을 대신 검색하게 한 경험을 글로 씀."],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(9) .timeline-item-title", "SEA SCOUT S-Spoke Camp 최우수상"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(9) span", "교육부 · 한국연구재단 · 2026"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(9) .timeline-text", "창업동아리 대상 창업 아이템 발표 대회(2인 1팀). 창업 아이템의 사업모델을 발표해 동남권(부·울·경) Winning Star 본선 진출."],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(10) .timeline-item-title", "Anchor Startup League 우수상"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(10) span", "부경대 앵커본부 · 교육부 · 2026"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(10) .timeline-text", "부경대 창업경진대회 A트랙. 해외 공장 품질을 원격으로 관리하는 세이원(SAYWON)으로 국립부경대학교 앵커본부장상 수상, 시상금 50만 원. 후속으로 싱가포르 Anchor Global Camp(2026년 10월)에 선발되어 현지 멘토링을 받고 현대자동차그룹 싱가포르 글로벌 혁신센터(HMGICS)와 SWITCH 2026을 방문."],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(11) .timeline-item-title", "AI Startup Studio 우수상"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(11) span", "교육부 · 부산라이즈혁신원 · 2026"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(11) .timeline-text", "1박 2일 AI 기반 MVP 구체화 실습 프로그램. 1인 팀으로 참가해 데모데이에서 해외 공장 품질을 원격으로 관리하는 세이원(SAYWON) MVP를 시연하고 IR 발표."],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(12) .timeline-item-title", "AI 활용 경진대회 최우수상"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(12) span", "Hansae Mobility · 2026"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(12) .timeline-text", "전사 대회 출품작. 현장 자동화를 위한 AI 활용 표준 개발 파이프라인."],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(13) .timeline-item-title", "BITLO 1위 (First Prize)"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(13) span", "부산연구원 · 부산항만공사 · 2024"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(13) .timeline-text", "부산국제무역물류전에서 도시 물류 혁신의 실현 가능성과 창의성을 인정받음."],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(14) .timeline-item-title", "Best Debater & Best Project"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(14) span", "동원그룹 인재육성 프로그램 · 2023"],
    [".resume section:nth-of-type(3) .timeline-item:nth-child(14) .timeline-text", "기업 인재육성 프로그램에서 팀 케이스 프로젝트 2건과 임원 발표를 리드."],

    // Portfolio
    [".portfolio .article-title", "포트폴리오"],
    [".project-list .project-item:nth-child(2) .project-highlights li:nth-child(1)", "Office 문서·PDF를 5개 언어로, 완전 오프라인"],
    [".project-list .project-item:nth-child(2) .project-highlights li:nth-child(2)", "한국어·벵골어 원어민 채점 97~99% 사용 가능"],
    [".project-list .project-item:nth-child(1) .project-highlights li:nth-child(1)", "라인의 종이 교육 서명지를 대체하도록 구축"],
    [".project-list .project-item:nth-child(1) .project-highlights li:nth-child(2)", "문서 Rev 연동 교육 기록, IATF 16949 심사 팩"],
    [".project-list .project-item:nth-child(2) .project-category", "데스크톱 앱 | Python · 오프라인 기계번역"],
    [".project-list .project-item:nth-child(1) .project-category", "웹 앱 | FastAPI · Next.js · 터치스크린"],
    [".project-list .project-item:nth-child(3) .project-highlights li:nth-child(1)", "생산라인 10개·파트넘버 약 50종, 현장 파일럿 중"],
    [".project-list .project-item:nth-child(3) .project-highlights li:nth-child(2)", "규격 검증, SPC 관리도, 일일 자동 이메일 리포트"],
    [".project-list .project-item:nth-child(4) .project-highlights li:nth-child(1)", "수작업 교대 배정 스프레드시트를 대체"],
    [".project-list .project-item:nth-child(4) .project-highlights li:nth-child(2)", "생산 현장에 도입되어 실사용 중"],
    [".project-list .project-item:nth-child(5) .project-highlights li:nth-child(1)", "DOCX·PPTX·XLSX·PDF 일괄 번역"],
    [".project-list .project-item:nth-child(5) .project-highlights li:nth-child(2)", "DeepL·OpenAI·Claude 기반 다국어 용어집 지원"],
    [".project-list .project-item:nth-child(6) .project-highlights li:nth-child(1)", "반복 Excel 보고서 6종 자동화"],
    [".project-list .project-item:nth-child(6) .project-highlights li:nth-child(2)", "월 약 10시간 수작업을 분 단위로 단축"],
    [".project-list .project-item:nth-child(7) .project-highlights li:nth-child(1)", "공장 ERP 데이터베이스 SQL 분석"],
    [".project-list .project-item:nth-child(7) .project-highlights li:nth-child(2)", "ERD·테이블 명세 문서화로 리포트 연동 기반 마련"],
    [".project-list .project-item:nth-child(8) .project-highlights li:nth-child(1)", "보안 가드레일을 갖춘 AI 활용 표준 개발 파이프라인"],
    [".project-list .project-item:nth-child(8) .project-highlights li:nth-child(2)", "사내 AI 활용 경진대회 최우수상 수상"],
    [".project-list .project-item:nth-child(9) .project-highlights li:nth-child(1)", "500m 격자 기반 랜덤포레스트 입지 스코어링"],
    [".project-list .project-item:nth-child(9) .project-highlights li:nth-child(2)", "2024년 QGIS 연구를 원커맨드 파이프라인으로 재구축"],
    [".project-list .project-item:nth-child(10) .project-highlights li:nth-child(1)", "고객이 고령일수록 가맹점이 나가지도 들어오지도 않음"],
    [".project-list .project-item:nth-child(10) .project-highlights li:nth-child(2)", "닫힘만 세는 지표가 안정으로 읽는 5개 구를 포착"],
    [".project-list .project-item:nth-child(11) .project-highlights li:nth-child(1)", "2캐비티 쌍 구조 발견, 정밀도 76% 뒤의 누수를 밝힘"],
    [".project-list .project-item:nth-child(11) .project-highlights li:nth-child(2)", "상위 10% 샷만 검사해도 불량 36% 포착"],
    [".project-list .project-item:nth-child(12) .project-highlights li:nth-child(1)", "광고를 숨기는 수법 11가지 탐지, 심어 둔 광고 28건 모두 검출"],
    [".project-list .project-item:nth-child(12) .project-highlights li:nth-child(2)", "공공기관 누리집 4곳 160페이지에서 오탐 0건"],
    [".project-list .project-item:nth-child(13) .project-highlights li:nth-child(1)", "용도에 필요한 신분증 항목만, 정해진 기간만 보여 주는 사본"],
    [".project-list .project-item:nth-child(13) .project-highlights li:nth-child(2)", "변조·위조·만료·철회된 사본을 ES256 서명으로 걸러 냄"],
    [".filter-list .filter-item:nth-child(1) button", "전체"],
    [".filter-list .filter-item:nth-child(2) button", "웹 앱"],
    [".filter-list .filter-item:nth-child(3) button", "데스크톱 앱"],
    [".filter-list .filter-item:nth-child(4) button", "자동화"],
    [".filter-list .filter-item:nth-child(5) button", "데이터 분석"],
    ["[data-selecct-value]", "카테고리 선택"],
    [".select-list .select-item:nth-child(1) button", "전체"],
    [".select-list .select-item:nth-child(2) button", "웹 앱"],
    [".select-list .select-item:nth-child(3) button", "데스크톱 앱"],
    [".select-list .select-item:nth-child(4) button", "자동화"],
    [".select-list .select-item:nth-child(5) button", "데이터 분석"],
    [".project-list .project-item:nth-child(3) .project-category", "웹 앱 | Next.js · Prisma · SQL Server"],
    [".project-list .project-item:nth-child(4) .project-category", "데스크톱 앱 | Python · FastAPI · 현장 도입"],
    [".project-list .project-item:nth-child(5) .project-category", "데스크톱 앱 | Python · DeepL / OpenAI / Claude"],
    [".project-list .project-item:nth-child(6) .project-category", "자동화 | Excel · VBA"],
    [".project-list .project-item:nth-child(7) .project-category", "데이터 분석 | SQL · ERD"],
    [".project-list .project-item:nth-child(8) .project-category", "자동화 | Claude · Codex · 최우수상"],
    [".project-list .project-item:nth-child(9) .project-category", "데이터 분석 | Python · GeoPandas · scikit-learn"],
    [".project-list .project-item:nth-child(10) .project-category", "데이터 분석 | Python · 부산 데이터 오픈랩"],
    [".project-list .project-item:nth-child(11) .project-category", "데이터 분석 | Python · LightGBM · KAMP"],
    [".project-list .project-item:nth-child(12) .project-category", "데스크톱 앱 | Python · Playwright · pywebview"],
    [".project-list .project-item:nth-child(13) .project-category", "웹 앱 | JavaScript · WebCrypto · SD-JWT"],

    // Contact
    [".contact .article-title", "연락처"],
    [".form-title", "연락 주세요"],
    [".contact-form .timeline-text", "가장 빠른 연락 수단은 이메일과 링크드인입니다. 보통 하루 안에 답변드립니다."],
  ];

  // 영어 원문 백업
  const originals = new Map();

  // 현재 언어는 메모리에만 유지 — 페이지를 새로 열면 항상 영어로 시작
  let currentLang = "en";

  function applyLang(lang) {
    KO.forEach(function (pair) {
      const el = document.querySelector(pair[0]);
      if (!el) return;
      if (!originals.has(pair[0])) originals.set(pair[0], el.textContent);
      el.textContent = (lang === "ko") ? pair[1] : originals.get(pair[0]);
    });
    document.documentElement.lang = (lang === "ko") ? "ko" : "en";
    const btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = (lang === "ko") ? "English" : "한국어";
    // 이력서 다운로드는 언어와 무관하게 영문 PDF로 고정
    currentLang = lang;
  }

  // 토글 버튼을 네비바에 동적 추가
  const navList = document.querySelector(".navbar-list");
  if (navList) {
    const li = document.createElement("li");
    li.className = "navbar-item";
    const btn = document.createElement("button");
    btn.className = "navbar-link";
    btn.id = "lang-toggle";
    btn.textContent = "한국어";
    btn.addEventListener("click", function () {
      applyLang(currentLang === "ko" ? "en" : "ko");
    });
    li.appendChild(btn);
    navList.appendChild(li);
  }

  // 명함 국문 QR(swj.app/#ko)로 들어오면 한국어로 시작
  if (location.hash === "#ko") applyLang("ko");

})();
