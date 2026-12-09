import { PF_FEATURED, PF_FILM, PF_HISTORY, PARTNERS, asset } from "./data";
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

        {/* 제품 필름 — 02 브랜드 필름의 카드·모달을 그대로 씁니다.
            카드는 데스크톱에서 5초 무음 프리뷰, 누르면 모달에서 소리와 함께 전체가 재생됩니다. */}
        <div className="pf-film">
          <div className="pf-film-head rv">
            <h3>제품 필름</h3>
            <p>1편</p>
          </div>
          <div className="pf-film-body">
            <button
              className="bcard bcard-wide pf-film-card rv"
              type="button"
              data-src={asset(PF_FILM.full)}
              data-title={PF_FILM.title}
              data-meta={PF_FILM.meta}
              data-bar="제품 필름"
              data-orient="wide"
              aria-label={`${PF_FILM.title} 영상 보기`}
            >
              <span className="bcard-media">
                <img
                  src={asset(PF_FILM.poster)}
                  alt="나따오비까 커스터드 타르트 제품 필름 스틸컷"
                  width={1200}
                  height={675}
                  loading="lazy"
                />
                <video
                  className="bcard-video"
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  data-preview={asset(PF_FILM.preview)}
                  aria-hidden="true"
                />
                <span className="bcard-shade" aria-hidden="true" />
                <span className="bcard-cat">제품 필름</span>
                <span className="bcard-play" aria-hidden="true">
                  <i />
                  재생
                </span>
              </span>
            </button>
            <div className="pf-film-note rv d1">
              <h3 className="pf-film-title">{PF_FILM.title}</h3>
              <p className="pf-film-meta">{PF_FILM.meta}</p>
              <p className="pf-film-lead">{PF_FILM.lead}</p>
              <p className="pf-film-hint">
                <span className="only-pc">마우스를 올리면 5초 미리보기, 누르면 소리와 함께 전체가 재생됩니다.</span>
                <span className="only-mo">카드를 누르면 소리와 함께 재생됩니다.</span>
              </p>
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
