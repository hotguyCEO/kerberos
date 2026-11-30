import { SITE, asset } from "./data";

export default function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-top">
          <div className="ft-logo">
            <img src={asset("img/logo-word-light.png")} alt="KERBEROS" width={1226} height={132} />
            <p>Challenge everything</p>
          </div>
          <div className="ft-info">
            <div>
              <b>상호</b>
              {SITE.name}
            </div>
            <div>
              <b>대표이사</b>
              {SITE.ceo}
            </div>
            <div>
              <b>사업자등록번호</b>
              675‑87‑03272
            </div>
            <div>
              <b>대표전화</b>
              {SITE.tel}
            </div>
            <div>
              <b>이메일</b>
              {SITE.email}
            </div>
            <div>
              <b>주소</b>
              {SITE.address}
            </div>
          </div>
        </div>

        <div className="ft-bot">
          <span>© 2026 KERBEROS. All rights reserved.</span>
          <div className="links">
            <button type="button" className="strong" data-policy="open">
              개인정보처리방침
            </button>
            <a href={`mailto:${SITE.email}`}>이메일 문의</a>
            <a href="#top">맨 위로</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
