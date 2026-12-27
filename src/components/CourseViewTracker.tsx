"use client";

import { useEffect } from "react";
import { recordCourseView } from "@/lib/course-view-client";

/**
 * 강좌 상세 페이지를 열면 조회수를 1 올린다.
 * 같은 브라우저에서는 하루에 한 번만 센다(홈 히어로에서 본 경우와 중복 없음).
 */
export function CourseViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    void recordCourseView(slug);
  }, [slug]);

  return null;
}
