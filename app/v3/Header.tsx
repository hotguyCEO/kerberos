import { SITE, NAV, asset } from "./data";

export default function Header() {
  return (
    <>
      <header className="hd over-hero" id="site-header">
        <div className="wrap hd-in">
          <a className="hd-logo" href="#top" aria-label="켈베로스 홈으로">
            <img className="lg-dark" src={asset("img/logo-word-dark.png")} alt="KERBEROS" width={1226} height={132} />
            <img className="lg-light" src={asset("img/logo-word-light.png")} alt="" width={1226} height={132} aria-hidden="true" />
          </a>
          <nav className="hd-nav" aria-label="주요 메뉴">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="hd-right">
            <a className="btn btn-dark" href="#contact">
              프로젝트 문의
            </a>
            <button
              className="menu-btn"
              id="menu-btn"
              type="button"
              aria-label="메뉴 열기"
              aria-expanded="false"
              aria-controls="mobile-nav"
            >
              <i />
              <i />
              <i />
            </button>
          </div>
        </div>
      </header>

      <div className="mnav" id="mobile-nav">
        <nav aria-label="모바일 메뉴">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
              <span>{n.num}</span>
            </a>
          ))}
        </nav>
        <div className="m-cta">
          <a className="btn btn-primary" href="#contact">
            프로젝트 문의 <span className="ar">→</span>
          </a>
          <a className="mail" href={`mailto:${SITE.email}`}>
            {SITE.email}
          </a>
        </div>
      </div>
    </>
  );
}
