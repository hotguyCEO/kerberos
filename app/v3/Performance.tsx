import { STATS, CARDS, asset } from "./data";

export default function Performance() {
  return (
    <section className="perf sec" id="reference">
      <div className="wrap">
        <p className="label rv">
          <span className="n">03</span> Performance &amp; contents
        </p>
        <div className="sec-head">
          <h2 className="h2 rv d1">
            운영한 계정의 30일,
            <br />
            숫자로 남았습니다.
          </h2>
          <p className="lead rv d2">
            켈베로스가 운영하는 올리젠(ALREGEN) 인스타그램의 최근 30일(10월 31일~11월 29일) 기록입니다.
            계정 진단과 초기 세팅, 캐러셀 제작, 광고 집행을 같은 팀이 맡았을 때의 결과입니다.
          </p>
        </div>

        <div className="perf-grid">
          <div className="stats rv">
            {STATS.map((s) => (
              <div className="stat" key={s.k}>
                <div>
                  <div className="k">{s.k}</div>
                  <div className="big">{s.big}</div>
                </div>
                <div className="delta">
                  {s.delta}
                  <small>{s.sub}</small>
                </div>
              </div>
            ))}
            <p className="perf-note">
              인스타그램 인사이트 화면 캡처 기준. 조회·팔로워 수치는 기간과 집계 방식에 따라 달라질 수
              있습니다.
            </p>
          </div>

          <figure className="perf-shot rv d2">
            <img
              src={asset("img/perf-dashboard.jpg")}
              alt="올리젠 인스타그램 최근 30일 성과 대시보드"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="cards-block">
          <div className="cards-head rv">
            <h3>올리젠 카드뉴스 · 캐러셀 실물</h3>
            <p>ALLION 스티머 / AllRound A1 그라인더 — 각 4장, 실제 게시물</p>
          </div>
          <div className="cards">
            {CARDS.map((c, i) => (
              <button
                className={`card-shot rv d${(i % 4) + 1}`}
                key={c.src}
                type="button"
                data-image={asset(c.src)}
                data-title={`${c.set} 카드뉴스 ${c.tag.split(" ").pop()}`}
                data-meta="1080 × 1350"
                aria-label={`${c.set} 카드뉴스 확대 보기`}
              >
                <img src={asset(c.src)} alt={`${c.set} 카드뉴스`} loading="lazy" />
                <span className="tag">{c.tag}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
