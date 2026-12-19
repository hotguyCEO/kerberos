import { asset } from "./data";

export default function Hero() {
  return (
    <section className="hero hero-v4" id="top">
      <div className="hero-word" aria-hidden="true">KERBEROS</div>
      <div className="wrap hero-top">
        <div className="hero-grid">
          <div className="hero-in">
            <p className="eyebrow">
              <span className="dot" />
              CHALLENGE EVERYTHING <span style={{ opacity: 0.4 }}>/</span> 올인원 솔루션 마케팅
            </p>
            <h1 className="h1">
              브랜드의
              <br />
              제품력을
              <br />
              <em>가장 빠르게,</em>
              <br />
              가장 선명하게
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

          <div className="hero-collage" aria-hidden="true">
            <figure className="hc-main">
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
              <figcaption>AI BRAND FILM</figcaption>
            </figure>
            <figure className="hc-card hc-a">
              <img src={asset("img/film-egro.jpg")} alt="" />
              <figcaption>9:16</figcaption>
            </figure>
            <figure className="hc-card hc-b">
              <img src={asset("img/film-fruit.jpg")} alt="" />
              <figcaption>16:9</figcaption>
            </figure>
            <div className="hc-badge">
              <strong>2주</strong>
              <span>착수 후 납품까지</span>
            </div>
          </div>
        </div>

        <dl className="hero-facts">
          <div>
            <dt>제작 기간</dt>
            <dd><strong>2주 이내</strong><span>기획부터 납품까지</span></dd>
          </div>
          <div>
            <dt>납품 사양</dt>
            <dd><strong>3개 비율</strong><span>9:16 · 4:5 · 16:9 동시 납품</span></dd>
          </div>
          <div>
            <dt>견적 안내</dt>
            <dd><strong>맞춤 견적</strong><span>프로젝트별 상세 제안서 제공</span></dd>
          </div>
          <div>
            <dt>운영 방식</dt>
            <dd><strong>한 팀</strong><span>기획 · 제작 · 집행 · 성과까지</span></dd>
          </div>
        </dl>
      </div>
      <div className="hero-marquee" aria-hidden="true">
        <div>
          <span>AI BRAND FILM</span><i>✦</i><span>INSTAGRAM PERFORMANCE</span><i>✦</i>
          <span>POP-UP &amp; EXHIBITION</span><i>✦</i><span>CHALLENGE EVERYTHING</span><i>✦</i>
          <span>AI BRAND FILM</span><i>✦</i><span>INSTAGRAM PERFORMANCE</span><i>✦</i>
          <span>POP-UP &amp; EXHIBITION</span><i>✦</i><span>CHALLENGE EVERYTHING</span><i>✦</i>
        </div>
      </div>
      <a className="hero-scroll" href="#business" aria-label="사업 영역으로 이동">
        <span>Scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
