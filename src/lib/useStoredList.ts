"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

// localStorage 목록을 렌더 중 안전하게 읽는 훅. 서버/하이드레이션 첫 렌더는 빈 목록이고,
// 이후 저장된 값으로 바뀐다. 같은 탭의 다른 컴포넌트와 다른 탭의 변경도 함께 반영된다.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function useStoredList<T>(
  key: string,
  parse: (raw: string | null) => T[],
): [T[], (next: T[]) => void] {
  const raw = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => null,
  );
  const list = useMemo(() => parse(raw), [raw, parse]);
  const setList = useCallback(
    (next: T[]) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // 저장 실패 시 화면 값은 그대로 둔다
      }
      notify();
    },
    [key],
  );
  return [list, setList];
}
