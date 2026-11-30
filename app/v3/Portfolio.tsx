import { PORTFOLIO, PARTNERS, asset } from "./data";

export default function Portfolio() {
  return (
    <section className="sec" id="portfolio">
      <div className="wrap">
        <p className="label rv">
          <span className="n">03</span> Portfolio &amp; partners
        </p>
        <div className="sec-head">
          <h2 className="h2 rv d1">
            팝업과 전시로 축적한
            <br />
            기획·운영 레퍼런스
          </h2>
          <p className="lead rv d2">
            2023년부터 2025년까지 진행한 팝업·전시·프로모션 중 공개 가능한 일곱 건입니다. 현장에서 검증된
            운영 역량은 영상 제작과 퍼포먼스 마케팅에도 동일한 기준으로 적용됩니다.
          </p>
        </div>

        <div className="pf-grid">
          {PORTFOLIO.map((p, i) => (
            <article className={`pf-card rv d${(i % 3) + 1}`} key={p.title}>
              <div className={"pf-media" + (p.fit === "contain" ? " contain" : "")}>
                <img src={asset(p.src)} alt={`${p.title} 현장 사진`} loading="lazy" />
              </div>
              <div className="pf-meta">
                <span>{p.partner}</span>
                <span>{p.date}</span>
              </div>
              <h3 className="pf-title">{p.title}</h3>
              <p className="pf-sub">{p.sub}</p>
            </article>
          ))}

          <div className="pf-note rv d2">
            <div>
              <div className="n">
                7<span>projects</span>
              </div>
              <p>
                공개 가능한 현장 프로젝트 기준입니다. 비공개 프로젝트와 진행 중인 건은 문의 시 별도로
                안내드립니다.
              </p>
            </div>
            <a className="btn btn-line" href="#contact" style={{ marginTop: 24, alignSelf: "flex-start" }}>
              프로젝트 문의 <span className="ar">→</span>
            </a>
          </div>
        </div>

        <div className="partners">
          <div className="partners-head">
            <h3>주요 파트너사</h3>
            <p>14개사</p>
          </div>
          <div className="pgrid2">
            {PARTNERS.map((p) => (
              <div className="tile" key={p.logo}>
                <img src={asset(`partners/${p.logo}`)} alt={`${p.name} 로고`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
