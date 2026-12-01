import { STEPS } from "./data";

export default function Process() {
  return (
    <section className="sec" id="process">
      <div className="wrap">
        <p className="label rv">
          <span className="n">03</span> Process
        </p>
        <div className="sec-head">
          <h2 className="h2 rv d1">기획에서 납품까지, 네 단계.</h2>
          <p className="lead rv d2">
            방향은 스토리보드와 스틸컷 단계에서 먼저 확정합니다. 완성본에서 다시 조정하는 일을 줄이는
            순서입니다.
          </p>
        </div>

        <div className="steps">
          {STEPS.map((s, i) => (
            <div className={`step rv d${i + 1}`} key={s.num}>
              <span className="k">{s.num}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
