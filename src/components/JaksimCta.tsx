/**
 * 「2027 대충영어 작심 3개월 과정」 신청 전환 CTA.
 * 질의응답 7편 본문 하단(`<div data-widget="jaksim-cta"></div>`), 질의응답·작심 특강 강좌 페이지에서
 * 같은 문구·같은 모양으로 쓴다. 수치는 라이브 brain-hz.com/jaksim 실측(2026-12-28) 기준.
 */
export function JaksimCta() {
  return (
    <section className="jaksim-cta" aria-label="2027 대충영어 작심 3개월 과정 안내·신청">
      <div className="jaksim-cta-kicker">🎓 2027 대충영어 작심 3개월 과정</div>
      <p className="jaksim-cta-title">2027년 1월 3일(일) 밤 9시 정식 오픈 · 1차 측정</p>
      <ul className="jaksim-cta-list">
        <li>월 3회(1·2·3주차 일요일 밤 9시) · 총 9회 · 정원 50명</li>
        <li>신규 30만 원(소개 링크 27만 원) · 기존 수강 기간 지난 분 10만 원 · 남은 분 무료</li>
        <li>과정 기간 중 앱 무료</li>
      </ul>
      <div className="jaksim-cta-links">
        <a className="jaksim-cta-primary" href="https://brain-hz.com/jaksim" target="_blank" rel="noopener noreferrer">
          과정 안내·신청 →
        </a>
        <a href="https://brain-hz.com/classes" target="_blank" rel="noopener noreferrer">
          과정 소개
        </a>
        <a href="https://brain-hz.com/hearing-age" target="_blank" rel="noopener noreferrer">
          청각나이 1분 맛보기
        </a>
      </div>
    </section>
  );
}
