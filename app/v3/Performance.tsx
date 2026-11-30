import { STATS, INDEX_BARS, CASE_INFO, CASE_BODY, CARDS, asset } from "./data";

export default function Performance() {
  const max = Math.max(...INDEX_BARS.map((b) => b.to));
  const shown = CARDS.filter((c) => c.shown).length;

  return (
    <section className="perf sec" id="reference">
      <div className="wrap">
        <p className="label rv">
          <span className="n">03</span> Performance &amp; case study
        </p>
        <div className="sec-head">
          <h2 className="h2 rv d1">케이스 스터디</h2>
          <p className="lead rv d2">
            올리젠 인스타그램 30일 운영 기록입니다. 계정 진단부터 카드뉴스 제작, 소재 테스트까지 담당한
            결과를 수치와 함께 정리했습니다.
          </p>
        </div>

        <div className="case rv">
          <div className="case-top">
            <div className="case-id">
              <span className="case-eyebrow">Case study 01</span>
              <strong>올리젠 ALREGEN</strong>
              <span className="case-sub">인스타그램 콘텐츠 · 퍼포먼스</span>
            </div>
            <dl className="case-info">
              {CASE_INFO.map((c) => (
                <div key={c.k}>
                  <dt>{c.k}</dt>
                  <dd>{c.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="case-kpis">
            {STATS.map((s) => (
              <div className="kpi" key={s.k}>
                <span className="kpi-k">{s.k}</span>
                <strong className="kpi-v">{s.big}</strong>
                <span className="kpi-d">
                  {s.delta} <small>{s.sub}</small>
                </span>
              </div>
            ))}
          </div>

          <div className="case-chart">
            <div className="chart-head">
              <span>성장 지수</span>
              <span>10.30 = 100 기준</span>
            </div>
            {INDEX_BARS.map((b) => (
              <div className="bar-row" key={b.k}>
                <span className="bar-k">{b.k}</span>
                <span className="bar-track">
                  <span className="bar-base" aria-hidden="true" />
                  <span className="bar-fill" style={{ width: `${(b.to / max) * 100}%` }}>
                    <span className="bar-val">{b.to.toLocaleString()}</span>
                  </span>
                </span>
                <span className="bar-d">{b.label}</span>
              </div>
            ))}
            <p className="chart-note">
              인스타그램 인사이트 화면(10.30–11.29) 기준. 지수는 10월 30일 값을 100으로 둔 상대값이며,
              기간과 집계 방식에 따라 달라질 수 있습니다.
            </p>
          </div>

          <div className="case-body">
            {CASE_BODY.map((b) => (
              <div className="case-col" key={b.k}>
                <span className="case-k">{b.k}</span>
                <p>{b.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="creative">
          <div className="creative-head rv">
            <div>
              <h3>Selected creative</h3>
              <p>인스타그램 카드뉴스 8컷 중 4컷 · 1080 × 1350</p>
            </div>
            <button className="creative-all" type="button" data-gallery-open>
              8컷 전체 보기 <span className="ar">→</span>
            </button>
          </div>

          <div className="creative-grid">
            {CARDS.map((c, i) => (
              <button
                className={`cshot rv d${(i % 4) + 1}${c.shown ? "" : " is-off"}`}
                key={c.src}
                type="button"
                data-gallery
                data-image={asset(c.src)}
                data-title={`${c.set} 카드뉴스 ${c.tag.split(" ").pop()}`}
                data-meta={`${c.set} · 1080 × 1350`}
                tabIndex={c.shown ? 0 : -1}
                aria-hidden={c.shown ? undefined : true}
                aria-label={`${c.set} 카드뉴스 ${c.tag} 크게 보기`}
              >
                <span className="cshot-media">
                  <img src={asset(c.src)} alt={`${c.set} 카드뉴스 ${c.tag}`} loading="lazy" />
                </span>
                <span className="cshot-cap">
                  <span>{c.tag}</span>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                </span>
              </button>
            ))}

            <button className="cmore rv d4" type="button" data-gallery-open aria-label="카드뉴스 전체 보기">
              <span className="cmore-plus">+{CARDS.length - shown}</span>
              <span className="cmore-t">전체 {CARDS.length}컷</span>
              <span className="cmore-s">카드뉴스 갤러리</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
