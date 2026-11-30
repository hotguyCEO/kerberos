import { FILMS, FILM_SPECS, asset } from "./data";

type Film = (typeof FILMS)[number];

function FilmCard({ film }: { film: Film }) {
  return (
    <button
      className={`shot ${film.orient === "vertical" ? "shot-tall" : "shot-wide"} rv`}
      type="button"
      data-video={film.id}
      data-title={film.title}
      data-meta={`${film.format} · ${film.duration}`}
      data-orient={film.orient}
      aria-label={`${film.title} 영상 보기`}
    >
      <span className="shot-media">
        <img src={asset(film.src)} alt={`${film.title} 스틸컷`} loading="lazy" />
        <span className="shot-play" aria-hidden="true">
          <i />
        </span>
      </span>
      <span className="shot-body">
        <span className="shot-line">
          <span className="shot-code">{film.code}</span>
          <span className="shot-spec">
            {film.format} · {film.duration}
          </span>
        </span>
        <strong className="shot-title">{film.title}</strong>
        <span className="shot-client">클라이언트 {film.client}</span>
      </span>
    </button>
  );
}

export default function Showcase() {
  const featured = FILMS[0];
  const rest = FILMS.slice(1);
  const wide = rest.filter((f) => f.orient === "wide");
  const tall = rest.filter((f) => f.orient === "vertical");

  return (
    <section className="showcase sec" id="film">
      <div className="wrap">
        <p className="label rv">
          <span className="n">02</span> AI brand film
        </p>
        <div className="sec-head">
          <h2 className="h2 rv d1">브랜드 필름</h2>
          <p className="lead rv d2">
            AI 생성과 제품 실사 합성을 함께 쓰는 제작 방식을 필름 4편으로 정리했습니다. 기획·스토리보드·
            합성·사운드까지 한 팀이 진행합니다.
          </p>
        </div>

        <button
          className="feature rv"
          type="button"
          data-video={featured.id}
          data-title={featured.title}
          data-meta={`${featured.format} · ${featured.duration}`}
          data-orient={featured.orient}
          aria-label={`${featured.title} 영상 보기`}
        >
          <span className="feature-media">
            <img className="feature-img" src={asset(featured.src)} alt={`${featured.title} 스틸컷`} />
            <span className="feature-scrim" aria-hidden="true" />
            <span className="feature-tag">Showreel 2026 — AI brand film</span>
            <span className="feature-play" aria-hidden="true">
              <i />
              필름 재생
            </span>
            <span className="feature-title">
              <span className="feature-code">{featured.code}</span>
              <strong>{featured.title}</strong>
            </span>
          </span>
          <span className="feature-meta">
            <span>
              <b>클라이언트</b>
              <em>{featured.client}</em>
            </span>
            <span>
              <b>포맷</b>
              <em>{featured.format} · {featured.duration}</em>
            </span>
            <span>
              <b>제작</b>
              <em>AI 생성 · 제품 실사 합성</em>
            </span>
          </span>
        </button>

        <div className="films">
          <div className="films-a">
            {wide.map((f) => (
              <FilmCard key={f.id} film={f} />
            ))}
            <div className="films-note rv d2">
              <h3>제품이 놓이는 공간까지 함께 설계합니다.</h3>
              <p>
                장비·원료 브랜드에는 사용 장면과 매장 환경을 합성한 세로형 필름을 함께 납품합니다. 9:16은
                릴스·스토리 광고에, 16:9는 홈페이지와 유튜브에 그대로 사용합니다.
              </p>
              <dl className="film-specs">
                {FILM_SPECS.map((s) => (
                  <div key={s.k}>
                    <dt>{s.k}</dt>
                    <dd>{s.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          {tall.map((f, i) => (
            <div className="films-tall" key={f.id}>
              <FilmCard film={f} />
              <p className={`tall-note rv d${i + 2}`}>{f.body}</p>
            </div>
          ))}
        </div>

        <p className="film-foot small rv">
          네 편 모두 원본으로 재생됩니다. 영상은 세로·정방·가로 비율로 함께 납품합니다.
        </p>
      </div>
    </section>
  );
}
