import "./v3.css";
import Header from "./v3/Header";
import Hero from "./v3/Hero";
import Pillars from "./v3/Pillars";
import Showcase from "./v3/Showcase";
import Process from "./v3/Process";
import Pricing from "./v3/Pricing";
import Portfolio from "./v3/Portfolio";
import Contact from "./v3/Contact";
import Footer from "./v3/Footer";
import Modal from "./v3/Modal";

/* 섹션 순서: 01 사업영역 → 02 브랜드 필름 → 03 프로세스 → 04 패키지 →
   05 포트폴리오 & 파트너 → 06 문의 (팝업·전시 비중을 줄이기 위해 03과 05를 맞바꿈) */
export default function Home() {
  return (
    <>
      <a className="skip" href="#business">
        본문으로 건너뛰기
      </a>
      <Header />
      <main>
        <Hero />
        <Pillars />
        <Showcase />
        <Process />
        <Pricing />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      <a className="floating-cta" id="floating-cta" href="#contact" aria-label="프로젝트 문의로 이동">
        <span>프로젝트 문의</span>
        <span aria-hidden="true">→</span>
      </a>
      <Modal />
      <iframe name="kerberos_hidden_frame" id="kerberos_hidden_frame" title="문의 전송" style={{ display: "none" }} />
      <script src="/v3.js" defer />
    </>
  );
}
