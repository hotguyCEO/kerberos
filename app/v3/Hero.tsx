import { asset } from "./data";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-top">
        <div className="hero-in">
          <p className="eyebrow">
            <span className="dot" />
            CHALLENGE EVERYTHING <span style={{ opacity: 0.4 }}>/</span> 외부 마케팅 파트너
          </p>
          <h1 className="h1">
            브랜드의 제품력을
            <br />
            가장 빠르게, 가장 선명하게
          </h1>
          <p className="lead">
            기획부터 제작, 집행과 성과 확인까지 한 팀이 맡습니다. AI 하이브리드 브랜드 필름과
            인스타그램 퍼포먼스, 팝업과 전시까지 — 켈베로스는 브랜드의 실행을 대신 설계하는 외부
            마케팅 파트너입니다.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#contact">
              프로젝트 문의 <span className="ar">→</span>
            </a>
            <a className="btn btn-ghost" href="#film">
              데모 영상 보기 <span className="ar">→</span>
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
            <dt>공식 단가</dt>
            <dd>15~20초 350만 원 / 40초 800만 원 (VAT 별도)</dd>
          </div>
        </dl>
      </div>

      <div className="hero-band">
        <img src={asset("img/film-macaron-band.jpg")} alt="마카롱 브랜드 필름 스틸컷" />
        <span className="cap">Brand Film 2026 — 마카롱 · 디저트 / 46초</span>
      </div>
    </section>
  );
}
