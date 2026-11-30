import { PILLARS } from "./data";

export default function Pillars() {
  return (
    <section className="pillars" id="business">
      <div className="wrap">
        <p className="label rv">
          <span className="n">01</span> Business areas
        </p>
        <div className="sec-head">
          <h2 className="h2 rv d1">
            제작과 유통, 현장 운영을
            <br />
            한 팀이 담당합니다.
          </h2>
          <p className="lead rv d2">
            콘텐츠 제작과 유통, 오프라인 현장 운영, 성과 측정을 한 팀이 이어서 수행합니다. 네 개 영역은
            각각 별도 계약으로 진행되며, 같은 제작 기준이 적용됩니다.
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
