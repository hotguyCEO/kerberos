import { SITE } from "./data";

export default function Modal() {
  return (
    <>
      <div className="modal" id="video-modal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="video-title">
        <div className="veil" data-close="video" />
        <div className="box">
          <div className="bar">
            <span className="bar-t">브랜드 필름</span>
            <button className="close" type="button" data-close="video" aria-label="닫기">
              닫기 ×
            </button>
          </div>
          <div className="frame">
            <iframe
              id="video-frame"
              title="브랜드 필름 재생"
              src="about:blank"
              allow="autoplay; fullscreen; encrypted-media"
              allowFullScreen
            />
          </div>
          <div className="mcap">
            <strong id="video-title" />
            <em id="video-meta" />
            <a id="video-link" href="#film" target="_blank" rel="noopener noreferrer">
              새 창에서 열기
            </a>
          </div>
        </div>
      </div>

      <div
        className="modal gallery"
        id="gallery-modal"
        role="dialog"
        aria-modal="true"
        aria-hidden="true"
        aria-labelledby="gallery-title"
      >
        <div className="veil" data-close="gallery" />
        <div className="gbox">
          <div className="bar">
            <span className="bar-t" id="gallery-title">
              올리젠 카드뉴스
            </span>
            <button className="close" type="button" data-close="gallery" aria-label="닫기">
              닫기 ×
            </button>
          </div>
          <div className="gstage">
            <button className="gnav prev" id="g-prev" type="button" aria-label="이전 컷">
              ←
            </button>
            <img id="g-img" src="" alt="" />
            <button className="gnav next" id="g-next" type="button" aria-label="다음 컷">
              →
            </button>
          </div>
          <div className="gmeta">
            <strong id="g-title" />
            <em id="g-count" />
          </div>
          <div className="gthumbs" id="g-thumbs" />
        </div>
      </div>

      <div className="modal" id="policy-modal" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="policy-title">
        <div className="veil" data-close="policy" />
        <div className="box narrow">
          <div className="bar light">
            <span className="bar-t">KERBEROS</span>
            <button className="close" type="button" data-close="policy" aria-label="닫기">
              닫기 ×
            </button>
          </div>
          <div className="policy">
            <h3 id="policy-title">개인정보처리방침</h3>
            <p>
              {SITE.name}(이하 &ldquo;회사&rdquo;)는 개인정보보호법에 따라 정보주체의 동의를 기반으로
              개인정보를 수집·이용 및 제공하고 있으며, 관계 법령 및 개인정보 보호 규정을 준수하고
              있습니다.
            </p>

            <h4>1. 개인정보 수집</h4>
            <p>수집하는 개인정보 항목</p>
            <ul>
              <li>담당자 성함, 직책, 연락처</li>
              <li>회사명, 산업군, 문의내용</li>
            </ul>
            <p>개인정보 수집 목적</p>
            <ul>
              <li>문의사항 응대 및 상담</li>
              <li>서비스 제공을 위한 연락 및 의사소통</li>
              <li>고객 맞춤 서비스 제공</li>
            </ul>
            <p>개인정보의 보유 및 이용기간</p>
            <p>
              수집된 개인정보는 문의 처리 완료 후 3년간 보관되며, 이후 즉시 파기됩니다. 다만, 관계 법령에
              따라 보존할 필요가 있는 경우 해당 법령에서 정한 기간 동안 보관됩니다.
            </p>

            <h4>2. 개인정보의 파기</h4>
            <p>
              회사는 개인정보 보유기간(3년)의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는
              지체없이 해당 개인정보를 파기합니다.
            </p>

            <h4>3. 정보주체의 권리·의무 및 행사방법</h4>
            <p>
              정보주체는 회사에 대해 언제든지 개인정보 열람·정정·삭제·처리정지 요구 등의 권리를 행사할
              수 있습니다. 개인정보 처리담당자에게 서면, 전화 또는 이메일로 연락하여 요청하실 수 있으며,
              회사는 정보주체의 요청에 대해 지체 없이 조치합니다.
            </p>

            <h4>4. 개인정보의 안전성 확보조치</h4>
            <ul>
              <li>관리적 조치: 내부관리계획 수립 및 시행, 정기적 직원 교육</li>
              <li>
                기술적 조치: 개인정보처리시스템의 접근권한 관리, 접근통제시스템 설치, 고유식별정보 등의
                암호화
              </li>
              <li>물리적 조치: 전산실, 자료보관실 등의 접근통제</li>
            </ul>

            <h4>5. 개인정보 처리담당자</h4>
            <p>
              {SITE.name} {SITE.ceo} {SITE.ceoTitle} · {SITE.email} · {SITE.tel}
            </p>
            <h4>6. 고지의 의무</h4>
            <p>
              이 방침의 내용 추가, 삭제 및 수정이 있을 경우 시행 전에 홈페이지를 통해 공지합니다.
              시행일: 2026년 12월 1일
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
