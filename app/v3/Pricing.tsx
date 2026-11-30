import { SITE } from "./data";

export default function Pricing() {
  return (
    <section className="pricing sec" id="pricing">
      <div className="wrap">
        <p className="label rv">
          <span className="n">04</span> Packages &amp; scope
        </p>
        <div className="sec-head">
          <h2 className="h2 rv d1">서비스 패키지 &amp; 진행 범위</h2>
          <p className="lead rv d2">
            영상 제작과 퍼포먼스 마케팅은 별도 계약으로 운영됩니다. 프로젝트 규모와 목표에 맞춰 상세
            제안서와 맞춤 견적을 안내해 드립니다.
          </p>
        </div>

        <div className="price-grid">
          <article className="pcard rv">
            <div className="top">
              <span className="kicker">영역 1 — AI 브랜드 필름</span>
            </div>
            <h3>기획부터 납품까지 일괄 진행</h3>
            <p className="sub">
              기획 · 스토리보드 · 제품 실사 컷 정밀 합성 · 성우/사운드 · 3개 비율 납품 포함
            </p>

            <div className="prows">
              <div className="prow">
                <div className="nm">
                  <b>Standard Brand Film · 40초</b>
                  하이엔드 브랜드 필름 / 16:9 · 9:16 · 4:5 납품
                </div>
                <div className="amt txt">맞춤 견적</div>
              </div>
              <div className="prow">
                <div className="nm">
                  <b>Short-form Film · 15~20초</b>
                  릴스·스토리 광고 / 시즌 프로모션 / 9:16 · 4:5 중심
                </div>
                <div className="amt txt">다편수 협의 가능</div>
              </div>
            </div>

            <ul>
              <li>착수 후 2주 이내 — 기획·스토리보드부터 최종 납품까지</li>
              <li>다편수 진행 시 수량에 따라 견적을 조정합니다</li>
              <li>제품 실사 컷 기준 정밀 합성으로 색과 형태를 관리</li>
            </ul>
            <div className="foot">
              프로젝트 범위와 일정을 확정한 뒤 상세 견적을 안내드립니다. 금액은 VAT 별도 기준입니다.
            </div>
          </article>

          <article className="pcard rv d2">
            <div className="top">
              <span className="kicker">영역 2 — 퍼포먼스 마케팅</span>
              <span className="badge">별도 계약</span>
            </div>
            <h3>인스타그램 퍼포먼스 대행</h3>
            <p className="sub">6개월 단위 별도 계약</p>

            <div className="prows">
              <div className="prow">
                <div className="nm">
                  <b>6개월 운영</b>
                  계정 진단·세팅부터 광고 집행, 월간 리포트까지
                </div>
                <div className="amt txt">별도 계약 · 맞춤 견적</div>
              </div>
            </div>

            <ul>
              <li>SNS 계정 진단 및 초기 세팅 — 프로필 · 하이라이트 · 운영 구조</li>
              <li>인스타그램 캐러셀 콘텐츠 기획·제작</li>
              <li>광고 집행 · 소재 A/B 테스트 · CTR/ROAS 전환 최적화</li>
              <li>월간 성과 리포트</li>
            </ul>
            <div className="foot">
              영상 제작은 이 계약에 포함되지 않는 별도 영역입니다. 두 계약을 함께 진행하실 수 있지만
              견적은 각각 안내드립니다. 금액은 VAT 별도 기준입니다.
            </div>
          </article>
        </div>

        <div className="price-cta rv">
          <p>
            규모와 목표에 맞춘 패키지 구성과 일정, 견적을 제안서로 정리해 드립니다.
          </p>
          <a className="btn btn-primary" href="#contact">
            맞춤 견적 · 제안서 문의하기 <span className="ar">→</span>
          </a>
        </div>

        <p className="price-note rv">
          <span className="mk">※</span>
          <span>
            <b>영상과 퍼포먼스는 별개 영역입니다.</b> 두 영역을 함께 진행하실 수 있지만 견적은 각각
            안내드립니다. 문의는{" "}
            <a
              href={`mailto:${SITE.email}`}
              style={{ color: "#fff", borderBottom: "1px solid rgba(255,255,255,.35)" }}
            >
              {SITE.email}
            </a>
            {"으로"} 받습니다.
          </span>
        </p>
      </div>
    </section>
  );
}
