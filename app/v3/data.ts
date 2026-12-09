/* Content & assets for the v3 site. One source used by both the Next.js page
   and the standalone HTML build (the prefix is swapped at render time). */

const PREFIX: string =
  (globalThis as unknown as { __ASSET_PREFIX__?: string }).__ASSET_PREFIX__ ?? "/";

export const asset = (path: string) => `${PREFIX}${path}`;

export const SITE = {
  name: "주식회사 켈베로스",
  nameEn: "KERBEROS",
  ceo: "유승 (Eddy Yu)",
  ceoTitle: "대표이사",
  tel: "031-340-3939",
  telHref: "tel:0313403939",
  email: "corp.kerberos@gmail.com",
  address: "경기도 안양시 동안구 벌말로 102번길 49, 안양스마트베이2 410-2호",
  zip: "14057",
  domain: "kbrs.co.kr",
};

/* 섹션 순서: 01 사업영역 → 02 브랜드 필름 → 03 프로세스 → 04 패키지 →
   05 포트폴리오 & 파트너 → 06 문의. 네비게이션도 같은 순서와 번호를 씁니다. */
export const NAV = [
  { id: "business", label: "사업영역", num: "01" },
  { id: "film", label: "브랜드 필름", num: "02" },
  { id: "process", label: "프로세스", num: "03" },
  { id: "pricing", label: "패키지", num: "04" },
  { id: "portfolio", label: "포트폴리오", num: "05" },
  { id: "contact", label: "문의", num: "06" },
];

export const PILLARS = [
  {
    num: "01",
    title: "AI 하이브리드 브랜드 필름",
    en: "AI Brand Film",
    body:
      "기획·스토리보드부터 제품 실사 컷 정밀 합성, 성우·사운드까지 한 팀이 담당합니다. 착수 후 2주 이내에 세 가지 비율로 납품합니다.",
    tags: ["기획·스토리보드", "정밀 합성", "사운드", "2주 이내", "3개 비율"],
  },
  {
    num: "02",
    title: "인스타그램 퍼포먼스 마케팅",
    en: "Instagram Performance",
    body:
      "계정 진단과 초기 세팅, 캐러셀 제작, 광고 집행, 소재 A/B 테스트, 월간 성과 리포트까지 이어서 운영합니다.",
    tags: ["진단·세팅", "캐러셀 제작", "광고 집행", "A/B 테스트", "CTR·ROAS"],
  },
  {
    num: "03",
    title: "팝업 · 전시 · 브랜드 경험",
    en: "Pop-up & Exhibition",
    body:
      "스타필드, 코코하, 농심, 서울스트로베리페스타 등 현장에서 쌓은 기획·운영 역량으로 공간 설계부터 사후 집계까지 맡습니다.",
    tags: ["팝업스토어", "전시·박람회", "프로모션", "현장 운영"],
  },
  {
    num: "04",
    title: "산업별 제작",
    en: "Any Industry",
    body:
      "F&B와 장비부터 뷰티, 리빙, 펫, 가전까지. 제품 실사 컷이 있으면 같은 합성 기준을 그대로 적용합니다.",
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
    client: "자체 제작",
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

/* 02 섹션 탭 2 — LIVE-ACTION · K-BEAUTY.
   김태현 디렉터가 BENTON(2019.11–2021.11) 재직 시절 직접 촬영·편집한
   실사 레퍼런스 가운데 모델 연출과 제형 컷의 대표 2편만 남겼다.
   AI 생성 필름과 구분하기 위해 별도 탭으로 분리했고,
   클립·포스터는 원본에서 4:5로 크롭해 5초 무음 프리뷰로 인코딩한 파일이다. */
export type BeautyFilm = {
  id: string;
  code: string;
  category: "모델" | "제품" | "공정";
  title: string;
  product: string;
  client?: string;
  year: string;
  meta: string;
  orient: "vertical" | "square" | "wide";
  poster: string;
  preview: string;
  full: string;
  role: string;
  point: string;
};

export const BEAUTY_FILMS: BeautyFilm[] = [
  {
    id: "beauty-green-tea",
    code: "KB–01",
    category: "모델",
    title: "그린티 클렌징 폼 — 세안의 감각",
    product: "BENTON Deep Green Tea Cleansing Foam",
    year: "2021.05",
    meta: "9:16 · 16초",
    orient: "vertical",
    poster: "images/beauty/beauty-green-tea.jpg",
    preview: "video/beauty/beauty-green-tea.mp4",
    full: "video/beauty/beauty-green-tea-full.mp4",
    role: "기획 70% · 촬영 100% · 편집 100%",
    point:
      "거품이 손등에 닿는 순간과 눈을 감는 표정만으로 세안의 감각을 전달했습니다. 제품 컷보다 쓰는 시간을 먼저 보여 주는 구성입니다.",
  },
  {
    id: "beauty-carrot-oil",
    code: "KB–02",
    category: "제품",
    title: "캐롯 멀티 오일 — 한 방울의 밀도",
    product: "BENTON Let's Carrot Multi Oil",
    year: "2021.12",
    meta: "1:1 · 14초",
    orient: "square",
    poster: "images/beauty/beauty-carrot-oil.jpg",
    preview: "video/beauty/beauty-carrot-oil.mp4",
    full: "video/beauty/beauty-carrot-oil-full.mp4",
    role: "기획 90% · 촬영 100% · 편집 100%",
    point:
      "오렌지를 배경 컬러로 쓴 제형 컷입니다. 드로퍼에서 떨어지는 한 방울과 손등의 광을 이어 붙여, 텍스처만으로 라인을 기억하게 만들었습니다.",
  },
];

/* 02 섹션 탭 3 — FACTORY FILM · 제조공장 촬영.
   같은 감독의 제조공정 기록 영상. 현장 촬영본을 그대로 쓰기 위해
   원본(YouTube)에서 5초 무음 프리뷰와 전체 재생용 640×360 파일로 인코딩했다.
   포스터는 영상 오프닝 타이틀 컷. */
export const FACTORY_FILMS: BeautyFilm[] = [
  {
    id: "factory-benton",
    code: "FF–01",
    category: "공정",
    title: "화장품 제조공정 랜선투어",
    product: "벤튼 제품은 이렇게 만듭니다",
    client: "BENTON Cosmetic · 벤튼",
    year: "2021.02",
    meta: "16:9 · 2분 9초",
    orient: "wide",
    poster: "images/factory/factory-benton.jpg",
    preview: "video/factory/factory-benton.mp4",
    full: "video/factory/factory-benton-full.mp4",
    role: "촬영 100% · 편집 100%",
    point:
      "원료 분산에서 혼합, 미생물 검사, 제형 충전, 단상자 포장·밀봉, 박스 포장·창고 보관까지 실제 공정 순서를 그대로 따라갑니다. 구간마다 국·영문 자막으로 공정명을 고정해, 한 번 보고 제품이 만들어지는 흐름을 이해할 수 있게 구성했습니다.",
  },
];

/* 공장 촬영본이 거치는 공정 순서 — 탭 3 설명 패널에 그대로 씁니다. */
export const FACTORY_STEPS = [
  { k: "01", v: "원료 분산", en: "Raw material dispersion" },
  { k: "02", v: "혼합", en: "Compounding" },
  { k: "03", v: "미생물 검사", en: "Microbial testing" },
  { k: "04", v: "제형 충전", en: "Formula filling" },
  { k: "05", v: "단상자 포장·밀봉", en: "Packaging & sealing" },
  { k: "06", v: "박스 포장 · 창고 보관", en: "Box packing & storage" },
];

export const BEAUTY_METRICS = [
  { k: "평균 조회수", v: "3배 상승" },
  { k: "채널 팔로워", v: "2만 → 4.5만" },
  { k: "제작 편수", v: "150편 이상" },
];

export const FILM_SPECS = [
  { k: "납품 비율", v: "9:16 · 4:5 · 16:9" },
  { k: "제작 기간", v: "착수 후 2주 이내" },
  { k: "제작 방식", v: "AI 생성 + 제품 실사 합성" },
  { k: "대응 산업", v: "F&B · 장비 · 뷰티 · 리빙 · 펫" },
];

/* 05 포트폴리오는 대표 1건(이미지) + 나머지 6건(이력 리스트)로만 보여 줍니다.
   사진 카드 7장 그리드를 없애 섹션 높이와 시각적 비중을 줄인 구성입니다. */
export const PF_FEATURED = {
  title: "열혈사제2",
  client: "길스토리 IP",
  year: "2024.12",
  role: "골목팝업 기획 및 운영",
  src: "img/pf-priest-1000.jpg",
  body:
    "드라마 IP와 지역 상권을 연결한 골목형 팝업을 기획하고, 현장 운영과 사후 집계까지 담당했습니다.",
};

export type PortfolioRow = {
  year: string;
  client: string;
  project: string;
  role: string;
};

export const PF_HISTORY: PortfolioRow[] = [
  { year: "2025.02", client: "나따오비까", project: "스타필드 팝업스토어", role: "기획·운영" },
  { year: "2025.02", client: "코코하", project: "롯데 본점 팝업스토어", role: "기획·운영" },
  { year: "2024.10", client: "㈜이안스푸드글로벌", project: "삼열이네 전시", role: "기획·운영" },
  { year: "2024.09", client: "농심", project: "빵부장 캐릭터 프로모션", role: "현장 진행" },
  { year: "2024.01", client: "서울스트로베리페스타", project: "SETEC 전시 주최", role: "기획·운영 총괄" },
  { year: "2023.10", client: "매직스트로베리", project: "체험형 전시", role: "기획·운영" },
];

/* 05 포트폴리오 안의 제품 필름 — 나따오비까 제품 필름(2026.12).
   원본 13.43초 1280×720 4.9MB를 720p·crf22 그대로 다시 인코딩해 1.8MB로 줄였고
   (첫 프레임·마지막 워드마크 무손실 구간 유지), 카드 호버용으로 5초 무음 프리뷰를 따로 뒀습니다.
   포스터는 커피와 함께 놓인 7.2초 컷을 1200×675 webp(q80)로 뽑았습니다.
   카드 영상은 preload="metadata" — 모바일에서는 탭하기 전까지 내려받지 않습니다. */
export const PF_FILM = {
  title: "NATA O BICA — 제품 필름",
  meta: "13초 · 제품 필름 · 1280×720",
  lead: "오븐에서 나온 순간부터 식탁 위 한 컷까지, 제품 하나로 13초를 채웁니다.",
  poster: "img/pf/nataobica-poster.webp",
  preview: "video/product/nataobica-preview.mp4",
  full: "video/product/nataobica-product.mp4",
};

/* 05 안의 제품 촬영 아카이브 — 2026.12 올리젠 제품 촬영에서 나온 컷 중
   제품이 온전히 보이는 스튜디오 컷만 골랐습니다(손·디테일 클로즈업 제외).
   4:5로 크롭해 640×800 webp(장당 10~24KB)로 넣었습니다. */
export type Shoot = { src: string; name: string };

export const SHOOTS: Shoot[] = [
  { src: "img/shoot/steamer-01.webp", name: "ALLION STEAMER" },
  { src: "img/shoot/a1-white-01.webp", name: "ALLROUND A1" },
  { src: "img/shoot/a1-black-01.webp", name: "ALLROUND A1" },
  { src: "img/shoot/steamer-02.webp", name: "ALLION STEAMER" },
  { src: "img/shoot/a1-white-02.webp", name: "ALLROUND A1" },
  { src: "img/shoot/a1-black-02.webp", name: "ALLROUND A1" },
  { src: "img/shoot/steamer-03.webp", name: "ALLION STEAMER" },
  { src: "img/shoot/a1-white-03.webp", name: "ALLROUND A1" },
  { src: "img/shoot/a1-black-03.webp", name: "ALLROUND A1" },
  { src: "img/shoot/steamer-04.webp", name: "ALLION STEAMER" },
  { src: "img/shoot/a1-white-04.webp", name: "ALLROUND A1" },
  { src: "img/shoot/a1-black-04.webp", name: "ALLROUND A1" },
];

export type Partner = { name: string; logo: string; h: number };

export const PARTNERS: Partner[] = [
  { name: "스타필드", logo: "starfield-logo.png", h: 52 },
  { name: "코코하", logo: "kokohaa-logo.png", h: 22 },
  { name: "농심", logo: "nongshim-logo.png", h: 32 },
  { name: "길스토리", logo: "gilstory-logo.png", h: 26 },
  { name: "이안스푸드글로벌", logo: "easyfood-global-logo.png", h: 44 },
  { name: "셀롱디저트", logo: "selong-dessert-logo.png", h: 48 },
  { name: "서울스트로베리페스타", logo: "seoul-strawberry-festa-logo.png", h: 44 },
  { name: "나따오비까", logo: "nattaobica-logo.png", h: 44 },
  { name: "매직스트로베리", logo: "magic-strawberry-logo.png", h: 44 },
  { name: "에이빙뉴스네트워크", logo: "aving-news-network-logo.png", h: 26 },
  { name: "유림", logo: "yuarim-logo.png", h: 28 },
  { name: "한국산업미래연구원", logo: "kimr-logo.png", h: 22 },
  { name: "올리젠", logo: "alregen-logo.png", h: 28 },
  { name: "델리텐더", logo: "delitender-logo.png", h: 32 },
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
    body: "컷 구성과 톤을 스틸컷으로 먼저 합의합니다. 방향은 이 단계에서 확정됩니다.",
  },
  {
    num: "03",
    title: "1차 시안 검수",
    body: "질감·라벨·색을 1차 시안에서 확인하고, 수정 사항을 반영합니다.",
  },
  {
    num: "04",
    title: "최종 납품",
    body: "9:16 · 4:5 · 16:9 세 비율로 납품합니다. 다시 손대지 않고 바로 집행할 수 있는 상태입니다.",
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
