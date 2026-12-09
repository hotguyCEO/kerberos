import type { CSSProperties } from "react";
import { SHOOTS, asset } from "./data";

/* 05 포트폴리오 안의 제품 촬영 아카이브.
   스크롤 진행값으로 실린더 rotateY 를 돌리고(v3.js), 데스크톱에서는 마우스 드래그로도
   조금 더 돌려 볼 수 있습니다. 동작 줄이기에서는 회전 없이 정면 한 장 중심으로 멈춥니다. */
export default function ShootArchive() {
  return (
    <section className="cyl-band" id="shoot" aria-labelledby="shoot-title">
      <div className="wrap">
        <div className="cyl-head">
          <div>
            <p className="cyl-kicker">
              제품 촬영 아카이브
              <span>{SHOOTS.length}컷 · 2026.12</span>
            </p>
            <h2 className="h2 cyl-title" id="shoot-title">
              제품이 도는 각도까지,
              <br />
              촬영으로 증명합니다
            </h2>
          </div>
          <p className="cyl-lead">
            올리젠 스팀머신과 올라운드 A1을 스튜디오에서 직접 촬영한 컷입니다. 같은 제품을 각도만
            바꿔 찍어 두면, 어떤 매체에 놓아도 톤이 흔들리지 않습니다.
          </p>
        </div>
      </div>

      <div className="cyl-viewport">
        <div className="cyl-stage" data-cyl-stage>
          <ul className="cyl" data-cyl>
            {SHOOTS.map((s, i) => (
              <li className="cyl-card" key={s.src} style={{ "--i": i } as CSSProperties}>
                <span className="cyl-shot">
                  <img
                    src={asset(s.src)}
                    alt={`${s.name} 제품 촬영컷 ${i + 1}`}
                    width={640}
                    height={800}
                    loading="lazy"
                    draggable={false}
                  />
                </span>
                <span className="cyl-cap">{s.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap">
        <p className="cyl-foot">
          <span className="only-pc">
            스크롤하면 실린더가 돌아갑니다. 사진을 좌우로 끌어 각도를 바꿀 수 있습니다.
          </span>
          <span className="only-mo">스크롤하면 실린더가 돌아갑니다.</span>
        </p>
      </div>
    </section>
  );
}
