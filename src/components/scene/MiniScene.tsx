import type { CSSProperties, ReactNode } from "react";
import { WindowBar } from "./WindowBar";

export type SceneKind = "courses" | "skills" | "prompts" | "github" | "cases" | "programs" | "notes";

const piece = (z: number, order: number) => ({ "--z": `${z}px`, "--o": order }) as CSSProperties;

const Lines = ({ widths }: { widths: number[] }) =>
  widths.map((w, i) => <span key={i} className="sc-line" style={{ width: `${w}%` }} />);

const Rows = ({ count }: { count: number }) =>
  Array.from({ length: count }, (_, i) => (
    <span key={i} className="sc-row">
      <b />
      <span className="sc-line" />
    </span>
  ));

type Scene = { body: ReactNode; ask?: string; badge: ReactNode; tall?: boolean };

const SCENES: Record<SceneKind, Scene> = {
  courses: { body: <Rows count={3} />, ask: "하루 한 강", badge: <span className="sc-tri" /> },
  skills: {
    body: (
      <>
        <span className="sc-mono">&gt; 스킬 추가</span>
        <Lines widths={[88, 64, 76]} />
      </>
    ),
    badge: "완료",
  },
  prompts: {
    body: (
      <>
        <Lines widths={[92]} />
        <span className="sc-mono">[내 가게 이름]</span>
        <Lines widths={[80, 58]} />
      </>
    ),
    ask: "이렇게 말해요",
    badge: "복사",
  },
  github: { body: <Rows count={3} />, badge: "★ 추천" },
  cases: {
    body: (
      <>
        <span className="sc-block" />
        <Lines widths={[82, 56]} />
      </>
    ),
    badge: "예약",
    tall: true,
  },
  programs: {
    body: (
      <>
        <Lines widths={[60]} />
        <span className="sc-block" />
        <Lines widths={[84]} />
      </>
    ),
    ask: "소재 → 대본 → 영상",
    badge: <span className="sc-tri" />,
    tall: true,
  },
  notes: { body: <Lines widths={[70, 94, 86, 90, 48]} />, badge: "메모" },
};

/** 페이지 머리 오른쪽의 작은 장식 장면. 뜻은 제목이 전하므로 화면 낭독기에는 숨긴다. */
export function MiniScene({ kind }: { kind: SceneKind }) {
  const { body, ask, badge, tall } = SCENES[kind];
  return (
    <div className="sc-mini hidden md:block" aria-hidden="true">
      <div className="sc-mini-world">
        <div className="sc-window sc-piece" style={piece(0, 0)}>
          <WindowBar />
          <div className="sc-mini-body">{body}</div>
        </div>
        {ask && (
          <span className="sc-float sc-float-b sc-piece" style={piece(46, 1)}>
            {ask}
          </span>
        )}
        <span className={`sc-float sc-float-a sc-piece ${tall ? "sc-float-tall" : ""}`} style={piece(70, 2)}>
          {badge}
        </span>
      </div>
    </div>
  );
}
