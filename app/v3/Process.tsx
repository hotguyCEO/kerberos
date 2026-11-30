import { STEPS } from "./data";

export default function Process() {
  return (
    <section className="sec" id="process">
      <div className="wrap">
        <p className="label rv">
          <span className="n">06</span> Process
        </p>
        <div className="sec-head">
          <h2 className="h2 rv d1">네 단계로 진행합니다.</h2>
          <p className="lead rv d2">
            방향은 스토리보드와 스틸컷 단계에서 먼저 확정합니다. 완성본 단계에서 방향을 다시 조정하는 일을
            줄이기 위해 확인 지점을 앞에 둡니다.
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

        <dl className="spec">
          <div>
            <dt>제작 기간</dt>
            <dd>2주 이내</dd>
          </div>
          <div>
            <dt>납품 비율</dt>
            <dd>9:16 · 4:5 · 16:9</dd>
          </div>
          <div>
            <dt>수정</dt>
            <dd>1차 시안 검수 반영</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
