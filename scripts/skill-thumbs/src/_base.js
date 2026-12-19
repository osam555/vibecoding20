// 페이지의 CSS 애니메이션/Web Animations 를 모두 멈추고 t(초) 시점으로 고정한다. 렌더러가 window.seek(t) 로 호출.
window.seek ??= (t) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t * 1000; });
window.ready ??= true;
