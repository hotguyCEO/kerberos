# Kerberos — kbrs.co.kr

Next.js 15 (App Router) + Tailwind CSS 기반 회사 홈페이지입니다.
2026년 12월 전면 리뉴얼(v3)은 **일반 CSS 디자인 시스템**(`app/v3.css`)으로 작성되어 있습니다.

## 구조

```
app/
  layout.tsx        메타데이터, 루트 레이아웃 (Pretendard는 v3.css의 @font-face로 로드)
  page.tsx          섹션 조립 (Header → Hero → Pillars → Showcase → Performance
                    → Portfolio → Pricing → Process → Contact → Footer → Modal)
  v3.css            디자인 토큰 · 전체 스타일
  v3/
    data.ts         내비게이션, 사업영역, 데모 영상, 성과 수치, 포트폴리오,
                    파트너, 프로세스, 문의 폼 설정
    Header.tsx Hero.tsx Pillars.tsx Showcase.tsx Performance.tsx
    Portfolio.tsx Pricing.tsx Process.tsx Contact.tsx Footer.tsx Modal.tsx
public/
  v3.js             스크롤 등장, 모바일 메뉴, 영상 모달, 라이트박스, 문의 폼 전송
  img/ cardnews/ partners/ fonts/    v3 에셋 (로고 · 스틸컷 · 카드뉴스 · Pretendard 서브셋)
```

## 콘텐츠 수정 지점

- 문구·수치·링크: `app/v3/data.ts` (섹션 제목/카피는 각 섹션 컴포넌트에 있습니다)
- 색·타입·여백: `app/v3.css` 상단 `:root` 토큰
- 데모 영상: `FILMS` 배열의 `id`가 Google Drive 파일 ID입니다. 링크 공개 상태를 함께 확인하세요.
- 문의 폼: `FORM`의 `action`/`entries`가 기존 kbrs.co.kr Google Form의 응답 주소입니다.
  (폼을 새로 만들면 `FORM` 값만 교체하면 됩니다.)

## 스크립트

```bash
npm run dev    # 개발 서버
npm run build  # 프로덕션 빌드
npm run start  # 프로덕션 서버
```

## 커밋 메시지 규칙

`type: subject` (feat / fix / docs / style / refactor / test / perf / chore)
