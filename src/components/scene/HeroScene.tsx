import type { CSSProperties } from "react";
import { TiltStage } from "./TiltStage";
import { WindowBar } from "./WindowBar";

const piece = (z: number, order: number) => ({ "--z": `${z}px`, "--o": order }) as CSSProperties;

const Bread = () => (
  <svg viewBox="0 0 100 100">
    <path d="M18 46c-8-18 10-28 32-28s40 10 32 28c-2 5-5 6-5 9v20c0 5-3 7-7 7H30c-4 0-7-2-7-7V55c0-3-3-4-5-9z" fill="#c9833f" />
    <path d="M25 45c-6-13 8-20 25-20s31 7 25 20c-2 4-5 5-5 9v17c0 3-1 4-4 4H34c-3 0-4-1-4-4V54c0-4-3-5-5-9z" fill="#f3cf94" />
    <path d="M38 40l7 9M50 37l7 9M61 39l5 7" stroke="#d99e58" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

const Cup = () => (
  <svg viewBox="0 0 100 100">
    <ellipse cx="48" cy="82" rx="36" ry="7" fill="#d9bd97" />
    <path d="M70 46h7a11 11 0 0 1 0 22h-9" fill="none" stroke="#fff" strokeWidth="6" />
    <path d="M22 40h50v20c0 13-9 21-25 21s-25-8-25-21z" fill="#fff" />
    <ellipse cx="47" cy="41" rx="25" ry="8" fill="#6b3a1b" />
    <path d="M47 46c-7-4-9-9-5-10 3-1 5 2 5 2s2-3 5-2c4 1 2 6-5 10z" fill="#f3dcbc" />
    <path d="M38 26c-4-6 4-8 0-14M54 26c-4-6 4-8 0-14" fill="none" stroke="#c9a77d" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const Donut = () => (
  <svg viewBox="0 0 100 100">
    <circle cx="50" cy="52" r="36" fill="#d1914f" />
    <path d="M50 18a32 32 0 0 1 32 33c0 7-5 5-8 10s-8 2-12 7-9 2-14 5-9-4-15-5-6-7-10-10-5-5-5-10a32 32 0 0 1 32-30z" fill="#ff9fb8" />
    <circle cx="50" cy="50" r="12" fill="#8a4a2a" opacity=".55" />
    <path d="M32 38l5 3M46 27l5-2M66 33l-3 5M74 50l-5 2M30 54l5-2M60 65l4-3" stroke="#fff6d8" strokeWidth="4" strokeLinecap="round" />
  </svg>
);

const CHART = [38, 62, 48, 80, 66, 94];

/**
 * 홈 첫 화면: 한마디 요청으로 홈페이지·앱·쇼츠가 조립되는 장면.
 * 서버에서 그려지는 HTML + CSS 라서 다른 페이지에 다녀와도 사라지지 않는다.
 * 가게 이름과 숫자는 모두 지어낸 예시다.
 */
export function HeroScene() {
  return (
    <div className="sc-stage" data-hero-scene aria-hidden="true">
      <TiltStage>
        <div className="sc-world">
          <div className="sc-window">
            <WindowBar label="예시 · 동네빵집 홈페이지" />
            <div className="sc-page">
              <div className="sc-banner sc-piece" style={piece(34, 1)}>
                <div>
                  <strong>
                    아침마다
                    <br />
                    굽는 빵
                  </strong>
                  <em>예약하기</em>
                </div>
                <Bread />
              </div>
              <div className="sc-goods">
                <div className="sc-good sc-piece" style={piece(52, 2)}><Bread />식빵</div>
                <div className="sc-good sc-piece" style={piece(62, 3)}><Cup />커피</div>
                <div className="sc-good sc-piece" style={piece(72, 4)}><Donut />도넛</div>
              </div>
            </div>
          </div>

          <div className="sc-phone sc-piece" style={piece(120, 5)}>
            <div>
              <span className="sc-tag">예시 앱</span>
              <p className="mt-2">오늘 예약</p>
              <strong>12건</strong>
              <div className="sc-chart">
                {CHART.map((h) => <i key={h} style={{ height: `${h}%` }} />)}
              </div>
              <em>예약 받기</em>
            </div>
          </div>

          <div className="sc-short sc-piece" style={piece(86, 6)}>
            <span className="sc-tag">예시 쇼츠</span>
            <Donut />
            <span className="sc-play"><span className="sc-tri" /></span>
            <strong>새 도넛 나왔어요</strong>
          </div>

          <div className="sc-ask sc-piece" style={piece(150, 0)}>
            <small>나</small>
            우리 빵집 홈페이지 만들어줘
          </div>
        </div>
      </TiltStage>
    </div>
  );
}
