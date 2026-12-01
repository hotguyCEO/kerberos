import {
  FILMS,
  FILM_SPECS,
  BEAUTY_FILMS,
  BEAUTY_METRICS,
  FACTORY_FILMS,
  FACTORY_STEPS,
  asset,
} from "./data";

type Film = (typeof FILMS)[number];
type ArchiveFilm = (typeof BEAUTY_FILMS)[number];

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

/* 실사 디렉팅 아카이브 · 팩토리 필름 공용 카드.
   데스크톱은 마우스 오버 시 5초 무음 프리뷰가 포스터 위로 페이드인되고,
   클릭하면 모달에서 전체 영상과 클라이언트·기여도·연출 포인트를 봅니다.
   터치 환경에서는 우하단 PREVIEW 인디케이터가 재생 안내를 대신합니다. */
function ArchiveCard({ film, bar }: { film: ArchiveFilm; bar: string }) {
  const wide = film.orient === "wide";
  return (
    <button
      className={`bcard${wide ? " bcard-wide" : ""} rv`}
      type="button"
      data-src={asset(film.full)}
      data-title={film.title}
      data-meta={`${film.category} · ${film.year} · ${film.meta}`}
      data-bar={bar}
      data-client={film.client}
      data-role={film.role}
      data-point={film.point}
      data-orient={film.orient}
      aria-label={`${film.title} 영상 보기`}
    >
      <span className="bcard-media">
        <img src={asset(film.poster)} alt={`${film.title} 스틸컷`} loading="lazy" />
        <video
          className="bcard-video"
          muted
          loop
          playsInline
          preload="none"
          data-preview={asset(film.preview)}
          aria-hidden="true"
        />
        <span className="bcard-shade" aria-hidden="true" />
        <span className="bcard-cat">{film.category}</span>
        <span className="bcard-code">{film.code}</span>
        <span className="bcard-play" aria-hidden="true">
          <i />
          Preview
        </span>
      </span>
      <span className="bcard-body">
        <strong className="bcard-title">{film.title}</strong>
        <span className="bcard-sub">{film.product}</span>
        <span className="bcard-year">
          {film.client ? `${film.client} · ` : ""}
          {film.year} · {film.meta}
        </span>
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
    <section className="showcase sec" id="film" data-tab="ai">
      <div className="wrap">
        <p className="label rv">
          <span className="n">02</span> Brand film &amp; directing
        </p>
        <div className="sec-head">
          <h2 className="h2 rv d1">브랜드 필름</h2>
          <p className="lead rv d2">
            AI 생성과 제품 실사 합성으로 만든 필름, 뷰티 브랜드의 모델·제형 실사 디렉팅 아카이브,
            그리고 제조공장 촬영까지 나눠 담았습니다. 기획·스토리보드·합성·사운드와 현장 촬영을 한
            팀이 진행합니다.
          </p>
        </div>

        <div className="tabs rv d2" role="tablist" aria-label="브랜드 필름 구분">
          <button
            className="tab is-on"
            id="tab-ai"
            type="button"
            role="tab"
            aria-selected="true"
            aria-controls="panel-ai"
            data-tab-btn="ai"
          >
            <span className="tab-en">AI Brand Film</span>
            <span className="tab-ko">AI 생성 필름</span>
            <span className="tab-n">4</span>
          </button>
          <button
            className="tab"
            id="tab-beauty"
            type="button"
            role="tab"
            aria-selected="false"
            aria-controls="panel-beauty"
            data-tab-btn="beauty"
          >
            <span className="tab-en">Live-Action · K-Beauty</span>
            <span className="tab-ko">실사 디렉팅 아카이브</span>
            <span className="tab-n">2</span>
          </button>
          <button
            className="tab"
            id="tab-factory"
            type="button"
            role="tab"
            aria-selected="false"
            aria-controls="panel-factory"
            data-tab-btn="factory"
          >
            <span className="tab-en">Factory Film</span>
            <span className="tab-ko">제조공장 촬영</span>
            <span className="tab-n">1</span>
          </button>
        </div>

        <div className="panel is-on" id="panel-ai" role="tabpanel" aria-labelledby="tab-ai" data-panel="ai">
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
                <em>
                  {featured.format} · {featured.duration}
                </em>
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
                  장비·원료 브랜드에는 사용 장면과 매장 환경을 합성한 세로형 필름을 함께 납품합니다.
                  9:16은 릴스·스토리 광고에, 16:9는 홈페이지와 유튜브에 그대로 사용합니다.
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

        <div
          className="panel"
          id="panel-beauty"
          role="tabpanel"
          aria-labelledby="tab-beauty"
          data-panel="beauty"
          hidden
        >
          <div className="bhead rv">
            <p className="barchive">
              <span className="barchive-k">Director directing archive</span>
              BENTON · 2019.11 – 2021.11
            </p>
            <p className="bmetric">
              평균 조회수 <b>3배</b> · 채널 팔로워 <b>2만 → 4.5만</b>
            </p>
          </div>

          <p className="bdisclaim rv">
            아래 2편은 AI 생성물이 아닌 실사 촬영·편집물입니다. 켈베로스 영상 디렉터가 BENTON
            콘텐츠 제작자로 재직하며 직접 연출·촬영·편집한 이전 경력 레퍼런스로, 현재 프로젝트의
            AI 필름과는 제작 방식이 다릅니다.
          </p>

          <div className="bgrid bgrid-duo">
            {BEAUTY_FILMS.map((f) => (
              <ArchiveCard key={f.id} film={f} bar="실사 디렉팅 아카이브" />
            ))}
            <div className="bnote rv">
              <p className="bnote-k">Archive note</p>
              <h3>
                모델 연출과 제형 컷,
                <br />
                두 축의 대표작만 남겼습니다.
              </h3>
              <p className="bnote-p">
                모델이 제품을 쓰는 시간(KB–01), 제형이 움직이는 순간(KB–02) — 두 축에서 기준이 되는
                두 편입니다. 편집 리듬과 색은 촬영 원본 그대로입니다.
              </p>
              <dl className="bspecs">
                {BEAUTY_METRICS.map((m) => (
                  <div key={m.k}>
                    <dt>{m.k}</dt>
                    <dd>{m.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="bfoot rv">
            <p className="bfoot-line">
              <span className="only-pc">카드에 마우스를 올리면 5초 무음 프리뷰가 재생됩니다. 클릭하면 전체 영상과 기여도를 볼 수 있습니다.</span>
              <span className="only-mo">카드의 PREVIEW를 탭하면 전체 영상과 기여도를 볼 수 있습니다.</span>
            </p>
          </div>
        </div>

        <div
          className="panel"
          id="panel-factory"
          role="tabpanel"
          aria-labelledby="tab-factory"
          data-panel="factory"
          hidden
        >
          <div className="bhead rv">
            <p className="barchive">
              <span className="barchive-k">Factory film</span>
              BENTON 화장품 제조공장 · 2021.02
            </p>
            <p className="bmetric">
              국·영문 자막 <b>2개 언어</b> · 공정 구간 <b>6</b>
            </p>
          </div>

          <p className="bdisclaim rv">
            제조 현장을 직접 촬영·편집한 기록 영상입니다. AI 생성이나 스톡 소재 없이 실제 라인을
            따라갔고, 촬영은 방역 수칙을 지키며 진행했습니다. 공정을 공개하는 브랜드 콘텐츠에 그대로
            쓰는 포맷입니다.
          </p>

          <div className="bgrid bgrid-solo">
            {FACTORY_FILMS.map((f) => (
              <ArchiveCard key={f.id} film={f} bar="팩토리 필름 · 제조공장 촬영" />
            ))}
            <div className="bnote rv">
              <p className="bnote-k">Process on camera</p>
              <h3>
                원료가 제품이 되기까지,
                <br />
                여섯 구간을 그대로.
              </h3>
              <ol className="fsteps">
                {FACTORY_STEPS.map((s) => (
                  <li key={s.k}>
                    <span className="k">{s.k}</span>
                    <span className="v">
                      {s.v}
                      <span className="en">{s.en}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="bfoot rv">
            <p className="bfoot-line">
              <span className="only-pc">카드에 마우스를 올리면 5초 무음 프리뷰가 재생됩니다. 클릭하면 전체 영상과 기여도를 볼 수 있습니다.</span>
              <span className="only-mo">카드의 PREVIEW를 탭하면 전체 영상과 기여도를 볼 수 있습니다.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
