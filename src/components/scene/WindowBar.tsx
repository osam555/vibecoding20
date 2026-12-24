/** 모든 창틀·썸네일 위에 붙는 점 세 개짜리 막대. 장식이라 화면 낭독기에는 숨긴다. */
export function WindowBar({ label }: { label?: string }) {
  return (
    <span className="sc-bar" aria-hidden="true">
      <i />
      <i />
      <i />
      {label && <span>{label}</span>}
    </span>
  );
}
