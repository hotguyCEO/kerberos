import { SITE, FORM } from "./data";

export default function Contact() {
  return (
    <section className="contact sec" id="contact">
      <div className="wrap">
        <p className="label rv">
          <span className="n">07</span> Contact
        </p>
        <div className="sec-head">
          <h2 className="h2 rv d1">
            제품 사진과 희망 일정을
            <br />
            보내 주시면 검토합니다.
          </h2>
          <p className="lead rv d2">
            스토리보드 초안을 먼저 보내드리고, 방향이 확정되면 착수합니다. 아래 양식은 켈베로스 공식 문의
            채널로 바로 접수됩니다.
          </p>
        </div>

        <div className="contact-grid">
          <div className="rv">
            <dl className="c-info">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  <span>공식 문의는 이 주소 하나로 받습니다.</span>
                </dd>
              </div>
              <div>
                <dt>Tel</dt>
                <dd>
                  <a href={SITE.telHref}>{SITE.tel}</a>
                </dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>
                  {SITE.address}
                  <span>우 {SITE.zip}</span>
                </dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>
                  {SITE.ceo} {SITE.ceoTitle}
                  <span>{SITE.name} · 사업자등록번호 675‑87‑03272</span>
                </dd>
              </div>
            </dl>
          </div>

          <form
            className="form rv d2"
            id="inquiry-form"
            action={FORM.action}
            method="post"
            target="kerberos_hidden_frame"
            data-done-text="문의가 접수되었습니다."
          >
            <div className="f-body">
              <h3>프로젝트 문의</h3>
              <p className="hint">필수 항목 6개 · 약 1분 소요</p>
              <div className="f-grid">
                <div className="field">
                  <label htmlFor="f-name">
                    담당자 이름<i>*</i>
                  </label>
                  <input id="f-name" name={FORM.entries.name} type="text" required placeholder="홍길동" maxLength={20} />
                </div>
                <div className="field">
                  <label htmlFor="f-position">
                    직책<i>*</i>
                  </label>
                  <input id="f-position" name={FORM.entries.position} type="text" required placeholder="마케팅 담당" maxLength={30} />
                </div>
                <div className="field">
                  <label htmlFor="f-phone">
                    연락처<i>*</i>
                  </label>
                  <input id="f-phone" name={FORM.entries.phone} type="tel" required placeholder="010-0000-0000" maxLength={20} />
                </div>
                <div className="field">
                  <label htmlFor="f-company">
                    회사명<i>*</i>
                  </label>
                  <input id="f-company" name={FORM.entries.company} type="text" required placeholder="회사명" maxLength={40} />
                </div>
                <div className="field full">
                  <label htmlFor="f-industry">
                    산업군<i>*</i>
                  </label>
                  <input id="f-industry" name={FORM.entries.industry} type="text" required placeholder="예) F&B / 카페 장비 / 뷰티" maxLength={40} />
                </div>
                <div className="field full">
                  <label htmlFor="f-inquiry">
                    문의 내용<i>*</i>
                  </label>
                  <textarea
                    id="f-inquiry"
                    name={FORM.entries.inquiry}
                    required
                    placeholder="제품과 희망 일정을 간단히 적어 주세요. (40자 내외)"
                    maxLength={200}
                  />
                </div>
              </div>
              <div className="submit">
                <button className="btn btn-primary" type="submit">
                  문의 보내기 <span className="ar">→</span>
                </button>
                <p>* 표시는 필수 항목입니다.</p>
              </div>
              <p className="msg" id="form-msg" role="status" aria-live="polite" />
            </div>

            <div className="done" aria-hidden="false">
              <h4>문의가 접수되었습니다.</h4>
              <p>
                보내주신 내용은 {SITE.email}으로 접수됩니다. 확인 후 빠른 시일 안에 회신드립니다.
                급한 건은 <a href={`mailto:${SITE.email}`}>{SITE.email}</a>로 직접 보내주셔도 됩니다.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
