import { asset } from "./data";

export default function Hero() {
  return (
    /* .hero-stage = 3D 무대. 데스크톱(v3.js)에서 스테이지 높이를
       (히어로 높이 + 핀 거리)로 잡아 히어로가 잠시 고정되고,
       다음 섹션(01 사업영역)이 그 앞을 덮으며 올라옵니다. */
    <div className="hero-stage">
      <section className="hero" id="top">
      <div className="hero-media" aria-hidden="true">
        <video
          src={asset("video/hero-macaron.mp4")}
          poster={asset("img/film-macaron-band.jpg")}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
        />
        <span className="hero-grain" />
      </div>
      <span className="hero-scrim" aria-hidden="true" />

      <div className="wrap hero-top">
        <div className="hero-in">
          <p className="eyebrow">
            <span className="dot" />
            CHALLENGE EVERYTHING <span style={{ opacity: 0.4 }}>/</span> 올인원 솔루션 마케팅
          </p>
          <h1 className="h1">
            브랜드의 제품력을
            <br />
            가장 빠르게, 가장 선명하게
          </h1>
          <p className="lead">
            비주얼 콘텐츠 제작팀을 직접 운영하며 기획·제작·집행·성과까지 맡습니다. AI 브랜드 필름과
            인스타그램 퍼포먼스, 팝업·전시를 아우르는 브랜드 프로덕션 &amp; 마케팅입니다.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#contact">
              프로젝트 문의 <span className="ar">→</span>
            </a>
            <a className="btn btn-ghost" href="#film">
              브랜드 필름 보기 <span className="ar">→</span>
            </a>
          </div>
        </div>

        <dl className="hero-facts">
          <div>
            <dt>제작 기간</dt>
            <dd>착수 후 2주 이내 · 기획부터 납품까지</dd>
          </div>
          <div>
            <dt>납품 사양</dt>
            <dd>9:16 · 4:5 · 16:9 동시 납품</dd>
          </div>
          <div>
            <dt>견적 안내</dt>
            <dd>프로젝트별 맞춤 견적 · 상세 제안서 제공</dd>
          </div>
        </dl>
      </div>
      </section>
    </div>
  );
}
