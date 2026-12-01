import { PILLARS } from "./data";

export default function Pillars() {
  return (
    <section className="pillars" id="business">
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
            브랜드 필름과 인스타그램 퍼포먼스, 팝업·전시 기획·운영, 산업별 제작 대응까지 —
            기획·제작·유통·성과 측정을 한 팀이 끊지 않고 수행하는 올인원 솔루션 마케팅입니다. 네
            영역은 각각 별도 계약으로 진행되지만, 어떤 조합이든 담당 팀과 제작 기준은 같습니다.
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
