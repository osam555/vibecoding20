"use client";

import { useEffect } from "react";

/**
 * 강좌 상세 페이지를 열면 조회수를 1 올린다.
 * 같은 브라우저에서는 하루에 한 번만 세어 새로고침으로 숫자가 부풀지 않게 한다.
 */
export function CourseViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date());
    const key = `course-view:${slug}:${today}`;
    try {
      if (window.localStorage.getItem(key)) return;
      window.localStorage.setItem(key, "1");
    } catch {
      // 저장소를 못 쓰는 브라우저에서는 그대로 한 번 보낸다.
    }
    fetch("/api/course-views", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
      keepalive: true,
    }).catch(() => {
      // 조회수 기록 실패는 강좌 보기를 막지 않는다.
    });
  }, [slug]);

  return null;
}
