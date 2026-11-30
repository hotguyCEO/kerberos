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
            영상 한 편으로 끝나지 않습니다.
            <br />
            만들고, 알리고, 현장에서 확인합니다.
          </h2>
          <p className="lead rv d2">
            콘텐츠를 만들고 유통하고, 오프라인에서 경험하게 하고, 결과를 숫자로 확인하는 일을 한 팀이
            이어서 합니다. 네 개의 축은 서로 다른 계약이지만 같은 기준으로 움직입니다.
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
