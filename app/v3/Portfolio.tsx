import { PF_FEATURED, PF_HISTORY, PARTNERS, asset } from "./data";
import ShootArchive from "./ShootArchive";

export default function Portfolio() {
  return (
    <section className="sec pf-sec" id="portfolio">
      <div className="wrap">
        <p className="label rv">
          <span className="n">05</span> Portfolio &amp; partners
        </p>
        <div className="sec-head">
          <h2 className="h2 rv d1">
            팝업과 전시로 축적한
            <br />
            기획·운영 레퍼런스
          </h2>
          <p className="lead rv d2">
            2023년부터 2025년까지 진행한 팝업·전시·프로모션 가운데 대표 1건과 주요 이력 6건입니다.
            현장에서 검증된 운영 기준은 영상 제작과 퍼포먼스 마케팅에도 그대로 적용합니다.
          </p>
        </div>

        <div className="pf-wrap">
          <article className="pf-feat rv d1">
            <div className="pf-feat-media">
              <img
                src={asset(PF_FEATURED.src)}
                alt={`${PF_FEATURED.title} ${PF_FEATURED.role} 현장`}
                width={1000}
                height={624}
                loading="lazy"
              />
            </div>
            <div className="pf-feat-body">
              <span className="pf-feat-code">Featured project</span>
              <h3 className="pf-feat-title">{PF_FEATURED.title}</h3>
              <p className="pf-feat-line">
                {PF_FEATURED.client} · {PF_FEATURED.role} · {PF_FEATURED.year}
              </p>
              <p className="pf-feat-desc">{PF_FEATURED.body}</p>
            </div>
          </article>

          <div className="pf-hist rv d2">
            <div className="pf-hist-head">
              <h3>주요 프로젝트 이력</h3>
              <p>6건</p>
            </div>
            <ul className="pf-hist-list">
              {PF_HISTORY.map((h) => (
                <li key={h.project}>
                  <span className="yr">{h.year}</span>
                  <span className="prj">
                    {h.project}
                    <span className="cl">{h.client}</span>
                  </span>
                  <span className="role">{h.role}</span>
                </li>
              ))}
            </ul>
            <div className="pf-hist-foot">
              <p>
                공개 가능한 프로젝트 기준입니다. 비공개·진행 중인 프로젝트는 문의 주시면 따로 안내드립니다.
              </p>
              <a className="pf-link" href="#contact">
                프로젝트 문의 <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <ShootArchive />

      <div className="wrap">
        <div className="partners">
          <div className="partners-head">
            <h3>주요 파트너사</h3>
            <p>14개사</p>
          </div>
          <div className="pgrid2">
            {PARTNERS.map((p) => (
              <div className="tile" key={p.logo}>
                <img src={asset(`partners/${p.logo}`)} alt={`${p.name} 로고`} loading="lazy" style={{ maxHeight: p.h }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
