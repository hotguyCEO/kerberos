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

export const NAV = [
  { id: "business", label: "사업영역", num: "01" },
  { id: "film", label: "브랜드 필름", num: "02" },
  { id: "portfolio", label: "포트폴리오", num: "03" },
  { id: "pricing", label: "패키지", num: "04" },
  { id: "process", label: "프로세스", num: "05" },
  { id: "contact", label: "문의", num: "06" },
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

/* 02 섹션 우측 탭 — LIVE-ACTION · K-BEAUTY.
   김태현 디렉터가 BENTON(2019.11–2021.11) 재직 시절 직접 촬영·편집한
   실사 레퍼런스 중 4편. AI 생성 필름과 구분하기 위해 별도 탭으로 분리했다.
   클립·포스터는 원본에서 4:5로 크롭해 5초 무음 프리뷰로 인코딩한 파일이다. */
export type BeautyFilm = {
  id: string;
  code: string;
  category: "모델" | "제품";
  title: string;
  product: string;
  year: string;
  meta: string;
  orient: "vertical" | "square";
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
    id: "beauty-snailbee",
    code: "KB–02",
    category: "모델",
    title: "스네일비 에센스 — 손끝에서 얼굴로",
    product: "BENTON Snail Bee High Content Essence",
    year: "2021.06",
    meta: "9:16 · 15초",
    orient: "vertical",
    poster: "images/beauty/beauty-snailbee.jpg",
    preview: "video/beauty/beauty-snailbee.mp4",
    full: "video/beauty/beauty-snailbee-full.mp4",
    role: "기획 70% · 촬영 100% · 편집 100%",
    point:
      "블랙 앰플과 베이지 배경의 대비를 먼저 잡고, 손끝에서 얼굴로 이어지는 한 컷으로 제품의 점도와 사용감을 설명했습니다.",
  },
  {
    id: "beauty-aloe-gel",
    code: "KB–03",
    category: "제품",
    title: "알로에 수딩 젤 — 제형을 손으로 확인하다",
    product: "BENTON Aloe Real Cool Soothing Gel",
    year: "2021.08",
    meta: "1:1 · 5초",
    orient: "square",
    poster: "images/beauty/beauty-aloe-gel.jpg",
    preview: "video/beauty/beauty-aloe-gel.mp4",
    full: "video/beauty/beauty-aloe-gel-full.mp4",
    role: "기획 90% · 촬영 100% · 편집 100%",
    point:
      "노란 배경 위에서 손이 젤을 들어 올리는 한 컷입니다. 조명 하나로 제형의 탄성과 투명도를 잡아, 카탈로그 없이도 쿨링 라인이 읽히게 만들었습니다.",
  },
  {
    id: "beauty-carrot-oil",
    code: "KB–04",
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

export const BEAUTY_METRICS = [
  { k: "재직", v: "2019.11 – 2021.11" },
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

/* 03 포트폴리오는 대표 1건(이미지) + 나머지 6건(이력 리스트)로만 보여 줍니다.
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
  { year: "2023.10", client: "마법의딸기", project: "체험형 전시", role: "기획·운영" },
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
