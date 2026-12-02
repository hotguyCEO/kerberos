import { PILLARS, asset } from "./data";

export default function Pillars() {
  return (
    <section className="pillars with-bg" id="business">
      {/* 산업·프로덕션 시네마틱 루프 — 섹션 근처에서 지연 로드(v3.js).
          모바일은 경량판(960×540)을 뷰포트 높이 sticky 로 깔고, 동작 줄이기·데이터 절약에서는
          소스를 붙이지 않아 포스터가 그대로 배경이 됩니다. */}
      <div className="pillars-bg" aria-hidden="true">
        <div className="pillars-bg-inner">
          <video
            className="sec-bg"
            poster={asset("images/industrial-bg-poster.jpg")}
            data-bg-src={asset("video/industrial-bg.mp4")}
            data-bg-src-mobile={asset("video/industrial-bg-mobile.mp4")}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            tabIndex={-1}
          />
          <span className="pillars-scrim" />
        </div>
      </div>

      <div className="wrap">
        <p className="label rv">
          <span className="n">01</span> Business areas · Signature service
        </p>
        <div className="sec-head">
          <h2 className="h2 rv d1">
            올인원 솔루션 마케팅,
            <br />
            한 팀이 끝까지 맡습니다.
          </h2>
          <p className="lead rv d2">
            브랜드 필름, 인스타그램 퍼포먼스, 팝업·전시, 산업별 제작 — 네 영역을 같은 팀과 같은 제작
            기준으로 진행합니다. 필요한 영역만 따로 계약하셔도 됩니다.
          </p>
        </div>

        <div className="pgrid">
          {PILLARS.map((p, i) => (
            <article key={p.num} className={`pcell rv d${i + 1}`}>
              <span className="num">{p.num}</span>
              <h3 className="h3">{p.title}</h3>
              <span className="en">{p.en}</span>
              <p>{p.body}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
