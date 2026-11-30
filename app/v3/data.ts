/* Content & assets for the v3 site. One source used by both the Next.js page
   and the standalone HTML build (the prefix is swapped at render time). */

const PREFIX: string =
  (globalThis as unknown as { __ASSET_PREFIX__?: string }).__ASSET_PREFIX__ ?? "/";

export const asset = (path: string) => `${PREFIX}${path}`;

export const SITE = {
  name: "주식회사 켈베로스",
  nameEn: "KERBEROS",
  ceo: "유승 (Eddy Yu)",
  ceoTitle: "대표",
  tel: "031-340-3939",
  telHref: "tel:0313403939",
  email: "corp.kerberos@gmail.com",
  address: "경기도 안양시 동안구 벌말로 102번길 49, 안양스마트베이2 410-2호",
  zip: "14057",
  domain: "kbrs.co.kr",
};

export const NAV = [
  { id: "business", label: "사업영역", num: "01" },
  { id: "film", label: "브랜드 필름", num: "02" },
  { id: "reference", label: "케이스 스터디", num: "03" },
  { id: "portfolio", label: "포트폴리오", num: "04" },
  { id: "pricing", label: "패키지", num: "05" },
  { id: "process", label: "프로세스", num: "06" },
  { id: "contact", label: "문의", num: "07" },
];

export const PILLARS = [
  {
    num: "01",
    title: "AI 하이브리드 브랜드 필름",
    en: "AI Brand Film",
    body:
      "기획과 스토리보드, 제품 실사 컷 정밀 합성, 성우와 사운드까지 한 팀이 담당합니다. 실사 촬영 없이도 제품의 색과 형태가 실제와 어긋나지 않도록 관리하며, 착수 후 2주 이내에 납품합니다.",
    tags: ["기획·스토리보드", "정밀 합성", "사운드", "2주 이내", "3개 비율"],
  },
  {
    num: "02",
    title: "인스타그램 퍼포먼스 마케팅",
    en: "Instagram Performance",
    body:
      "계정 진단과 초기 세팅에서 시작해 캐러셀 제작, 광고 집행, 소재 A/B 테스트, CTR·ROAS 최적화, 월간 성과 리포트까지 이어서 운영합니다. 영상에서 확정한 도입 3초 구성을 광고 소재 버전별로 나누어 집행합니다.",
    tags: ["진단·세팅", "캐러셀 제작", "광고 집행", "A/B 테스트", "CTR·ROAS"],
  },
  {
    num: "03",
    title: "팝업 · 전시 · 브랜드 경험",
    en: "Pop-up & Exhibition",
    body:
      "스타필드, 코코하, 농심, 서울 스트로베리 페스타 등 오프라인 현장에서 축적한 기획·운영 역량을 바탕으로, 공간 설계부터 현장 운영과 사후 집계까지 담당합니다.",
    tags: ["팝업스토어", "전시·박람회", "프로모션", "현장 운영"],
  },
  {
    num: "04",
    title: "전 산업 분야 대응",
    en: "Any Industry",
    body:
      "F&B와 장비를 비롯해 뷰티, 리빙, 펫, 가전, 라이프스타일까지 대응합니다. 제품 실사 컷이 있으면 동일한 정밀 합성 기준이 적용됩니다.",
    tags: ["F&B", "뷰티", "리빙", "펫", "가전", "라이프스타일"],
  },
];

export type Film = {
  id: string;
  code: string;
  src: string;
  title: string;
  client: string;
  format: string;
  duration: string;
  orient: "wide" | "vertical";
  body: string;
};

/* Featured film first, then the strip. Client names are anonymised where the
   brand asked for it; the two equipment films are product films. */
export const FILMS: Film[] = [
  {
    id: "1VCuB098eZ9xmK9f80IEDPdXMKxcZWvxT",
    code: "KF–01",
    src: "img/film-fruit.jpg",
    title: "과채 · 음료 브랜드 필름",
    client: "자체 스펙 필름",
    format: "16:9",
    duration: "10초",
    orient: "wide",
    body: "원물이 갈리고 병에 담기는 장면만으로 무첨가를 설명합니다.",
  },
  {
    id: "1TxwJitmnDVNs8QkrNu3ooY3ixGqVGvoQ",
    code: "KF–02",
    src: "img/film-macaron.jpg",
    title: "마카롱 · 디저트 브랜드 필름",
    client: "비공개",
    format: "16:9",
    duration: "46초",
    orient: "wide",
    body: "질감과 단면을 클로즈업으로 구성하고, 도입 3초에서 시선을 확보합니다.",
  },
  {
    id: "1th61uG5Xykd39NCk9kZnThLS1iQzGIGh",
    code: "KF–03",
    src: "img/film-merrychef.jpg",
    title: "MERRYCHEF 커머셜 오븐",
    client: "MERRYCHEF",
    format: "9:16",
    duration: "15초",
    orient: "vertical",
    body: "장비가 놓이는 공간과 사용 장면까지 합성했습니다.",
  },
  {
    id: "1RDwEMl-liGmNwuAsHU0xc3KZWA0Hem5X",
    code: "KF–04",
    src: "img/film-egro.jpg",
    title: "EGRO NEXT 커피머신",
    client: "EGRO",
    format: "9:16",
    duration: "11초",
    orient: "vertical",
    body: "제품 컷과 매장 환경을 한 프레임에 정리했습니다.",
  },
];

export const FILM_SPECS = [
  { k: "납품 비율", v: "9:16 · 4:5 · 16:9" },
  { k: "제작 기간", v: "착수 후 2주 이내" },
  { k: "제작 방식", v: "AI 생성 + 제품 실사 합성" },
  { k: "대응 산업", v: "F&B · 장비 · 뷰티 · 리빙 · 펫" },
];

export const STATS = [
  { k: "조회", big: "29,695", delta: "+1,686.7%", sub: "10월 30일 대비" },
  { k: "팔로워", big: "333", delta: "+2,675%", sub: "10월 30일 대비" },
  { k: "순 팔로워", big: "+321", delta: "순증", sub: "10.31 – 11.29" },
];

/* 성장 지수: 10월 30일 값을 100으로 둔 상대값 (인스타그램 인사이트 기준) */
export const INDEX_BARS = [
  { k: "조회", to: 1787, label: "+1,686.7%" },
  { k: "팔로워", to: 2775, label: "+2,675%" },
];

export const CASE_INFO = [
  { k: "기간", v: "2026.10.31 – 11.29" },
  { k: "채널", v: "Instagram" },
  { k: "범위", v: "콘텐츠 · 퍼포먼스" },
];

export const CASE_BODY = [
  {
    k: "과제",
    body: "운영을 시작한 지 얼마 되지 않은 브랜드 계정이었습니다. 게시물 수보다 도달과 저장, 팔로우 전환이 먼저였습니다.",
  },
  {
    k: "실행",
    body: "계정 진단과 프로필 세팅, 제품 카드뉴스 8컷 제작, 도입부를 나눈 소재 테스트, 주 단위 성과 점검을 함께 진행했습니다.",
  },
  {
    k: "결과",
    body: "30일간 조회 29,695회, 팔로워 333명(순증 321명). 10월 30일 대비 조회 1,686.7%, 팔로워 2,675%입니다.",
  },
];

/* 8컷 전체. 앞의 4컷만 케이스 스터디에 노출하고 나머지는 갤러리에서 본다. */
export const CARDS = [
  { src: "cardnews/allion-01.jpg", tag: "ALLION 01", set: "ALLION 스티머", shown: true },
  { src: "cardnews/allion-02.jpg", tag: "ALLION 02", set: "ALLION 스티머", shown: false },
  { src: "cardnews/allion-03.jpg", tag: "ALLION 03", set: "ALLION 스티머", shown: true },
  { src: "cardnews/allion-04.jpg", tag: "ALLION 04", set: "ALLION 스티머", shown: false },
  { src: "cardnews/a1-01.jpg", tag: "A1 01", set: "AllRound A1 그라인더", shown: true },
  { src: "cardnews/a1-02.jpg", tag: "A1 02", set: "AllRound A1 그라인더", shown: false },
  { src: "cardnews/a1-03.jpg", tag: "A1 03", set: "AllRound A1 그라인더", shown: true },
  { src: "cardnews/a1-04.jpg", tag: "A1 04", set: "AllRound A1 그라인더", shown: false },
];

export type PortfolioItem = {
  title: string;
  partner: string;
  date: string;
  sub: string;
  body: string;
  src: string;
  fit?: "cover" | "contain";
};

export const PORTFOLIO: PortfolioItem[] = [
  {
    title: "나따오비까",
    partner: "나따오비까",
    date: "2025.02",
    sub: "스타필드 팝업스토어 기획 및 운영",
    body: "공간 구성과 운영 인력, 현장 프로모션을 한 팀이 진행했습니다.",
    src: "img/pf-nattaovie-starfield.jpg",
  },
  {
    title: "코코하 롯데 본점",
    partner: "코코하",
    date: "2025.02",
    sub: "팝업스토어 기획 및 운영",
    body: "백화점 식품관 안에서 브랜드 단위 매장을 기획하고 운영했습니다.",
    src: "img/pf-kokohaa-popup-store.jpg",
  },
  {
    title: "열혈사제2",
    partner: "길스토리 IP",
    date: "2024.12",
    sub: "골목팝업 기획 및 운영",
    body: "드라마 IP와 지역 상권을 연결한 골목형 팝업을 운영했습니다.",
    src: "img/pf-brand-connection.png",
  },
  {
    title: "삼열이네",
    partner: "㈜이안스푸드글로벌",
    date: "2024.10",
    sub: "전시 기획 및 운영",
    body: "제품 라인업을 한눈에 보여주는 전시 부스를 기획·운영했습니다.",
    src: "img/pf-sam-yeols.jpg",
  },
  {
    title: "농심 빵부장",
    partner: "농심",
    date: "2024.09",
    sub: "프로모션 진행",
    body: "캐릭터 마스코트를 활용한 현장 프로모션을 진행했습니다.",
    src: "img/pf-nongshim-mascot-event.jpg",
  },
  {
    title: "서울 스트로베리 페스타",
    partner: "서울스트로베리페스타",
    date: "2024.01",
    sub: "SETEC 전시 주최 기획 및 운영",
    body: "전시 주최사로서 기획, 참가사 모집, 현장 운영을 총괄했습니다.",
    src: "img/pf-seoul-strawberry-festa.png",
    fit: "contain",
  },
  {
    title: "마법의딸기",
    partner: "마법의딸기",
    date: "2023.10",
    sub: "전시 기획 및 운영",
    body: "체험형 전시 공간을 기획하고 운영했습니다.",
    src: "img/pf-magic-strawberry-exhibition.jpg",
  },
];

export const PARTNERS = [
  { name: "스타필드", logo: "starfield-logo.png" },
  { name: "코코하", logo: "kokohaa-logo.png" },
  { name: "농심", logo: "nongshim-logo.png" },
  { name: "길스토리", logo: "gilstory-logo.png" },
  { name: "이지푸드글로벌", logo: "easyfood-global-logo.png" },
  { name: "셀롱디저트", logo: "selong-dessert-logo.png" },
  { name: "서울딸기축제", logo: "seoul-strawberry-festa-logo.png" },
  { name: "나따오비까", logo: "nattaobica-logo.png" },
  { name: "매직스트로베리", logo: "magic-strawberry-logo.png" },
  { name: "에이빙뉴스네트워크", logo: "aving-news-network-logo.png" },
  { name: "유림", logo: "yuarim-logo.png" },
  { name: "한국산업미래연구원", logo: "kimr-logo.png" },
  { name: "올리젠", logo: "alregen-logo.png" },
  { name: "델리텐더", logo: "delitender-logo.png" },
];

export const STEPS = [
  {
    num: "01",
    title: "콘셉트 기획 · 자료 전달",
    body: "브랜드 가이드와 제품 컷을 받고, 콘셉트·카피·스토리보드를 직접 기획합니다.",
  },
  {
    num: "02",
    title: "스토리보드 · 스틸컷 확정",
    body: "컷 구성과 톤을 스틸컷으로 먼저 합의합니다. 방향은 이 단계에서 정해집니다.",
  },
  {
    num: "03",
    title: "1차 시안 검수",
    body: "1차 시안으로 질감과 라벨, 색을 확인하고 수정을 반영합니다.",
  },
  {
    num: "04",
    title: "최종 납품",
    body: "9:16 · 4:5 · 16:9 세 비율로 납품합니다. 편집 없이 바로 집행할 수 있는 상태입니다.",
  },
];

export const FORM = {
  action:
    "https://docs.google.com/forms/d/1Z2tBYb3upOjF9ecQxywNiaFTB_NEn4KqDbvm97wWFJc/formResponse",
  entries: {
    name: "entry.1156846131",
    position: "entry.1575866853",
    phone: "entry.1339872820",
    company: "entry.1511193410",
    industry: "entry.1836725107",
    inquiry: "entry.1163691208",
  },
};
