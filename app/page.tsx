import "./v3.css";
import Header from "./v3/Header";
import Hero from "./v3/Hero";
import Pillars from "./v3/Pillars";
import Showcase from "./v3/Showcase";
import Performance from "./v3/Performance";
import Portfolio from "./v3/Portfolio";
import Pricing from "./v3/Pricing";
import Process from "./v3/Process";
import Contact from "./v3/Contact";
import Footer from "./v3/Footer";
import Modal from "./v3/Modal";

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
        <Performance />
        <Portfolio />
        <Pricing />
        <Process />
        <Contact />
      </main>
      <Footer />
      <Modal />
      <iframe name="kerberos_hidden_frame" id="kerberos_hidden_frame" title="문의 전송" style={{ display: "none" }} />
      <script src="/v3.js" defer />
    </>
  );
}
