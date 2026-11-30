import { FILMS, asset } from "./data";

function Film({
  film,
}: {
  film: (typeof FILMS)[number];
}) {
  return (
    <button
      className="film rv"
      type="button"
      data-video={film.id}
      data-title={film.title}
      data-meta={film.meta}
      data-orient={film.orient}
      aria-label={`${film.title} 영상 보기`}
    >
      <span className={film.orient === "wide" ? "media ratio-169" : "media ratio-916"}>
        <img src={asset(film.src)} alt={`${film.title} 스틸컷`} loading="lazy" />
        <span className="dur">{film.duration}</span>
        <span className="play">
          <i />
          영상 보기
        </span>
      </span>
      <span className="cap">
        <strong>{film.title}</strong>
        <em>{film.meta}</em>
      </span>
    </button>
  );
}

export default function Showcase() {
  const wide = FILMS.filter((f) => f.orient === "wide");
  const vertical = FILMS.filter((f) => f.orient === "vertical");

  return (
    <section className="showcase sec" id="film">
      <div className="wrap">
        <p className="label rv">
          <span className="n">02</span> AI brand film
        </p>
        <div className="sec-head">
          <h2 className="h2 rv d1">브랜드 필름 레퍼런스</h2>
          <p className="lead rv d2">
            실제 납품된 AI 하이브리드 브랜드 필름입니다. 기획·스토리보드·정밀 합성·사운드까지 전 과정을
            직접 제작했습니다.
          </p>
        </div>

        <div className="shows">
          {wide.map((f) => (
            <Film key={f.id} film={f} />
          ))}
        </div>

        <div className="shows vert">
          {vertical.map((f) => (
            <Film key={f.id} film={f} />
          ))}
          <div className="film-note rv d3">
            <div className="nt-top">
              <h3>
                제품이 놓이는 공간까지
                <br />
                함께 설계합니다.
              </h3>
              <p>
                장비·원료 브랜드에는 사용 장면과 매장 환경을 합성한 세로형 필름을 우선 제공합니다. 9:16은
                릴스·스토리 광고에, 16:9는 홈페이지와 유튜브에 그대로 사용할 수 있습니다.
              </p>
            </div>
            <dl>
              <div>
                <dt>납품 비율</dt>
                <dd>9:16 · 4:5 · 16:9</dd>
              </div>
              <div>
                <dt>제작 기간</dt>
                <dd>착수 후 2주 이내</dd>
              </div>
              <div>
                <dt>대응 산업</dt>
                <dd>F&B · 장비 · 뷰티 · 리빙 · 펫 · 가전</dd>
              </div>
            </dl>
            <a className="lnk" href="#pricing">
              영상 제작 단가 보기 <span className="ar">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
