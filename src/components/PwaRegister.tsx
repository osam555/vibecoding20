"use client";

import { useEffect } from "react";

// 서비스 워커 등록 (Android Chrome 설치 가능 요건 + 오프라인 fallback)
// useEffect 안에서만 등록해 SSR/hydration 경고를 만들지 않는다.
export function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;
    if (!window.isSecureContext) return;

    const register = () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
        // 등록 실패는 사이트 사용에 영향이 없으므로 조용히 무시한다.
      });
    };

    if (document.readyState === "complete") {
      register();
      return;
    }

    window.addEventListener("load", register, { once: true });
    return () => window.removeEventListener("load", register);
  }, []);

  return null;
}
