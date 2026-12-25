import type { ReactNode } from "react";
import { MiniScene, type SceneKind } from "./MiniScene";
import { WindowBar } from "./WindowBar";

/**
 * 목록·상세 페이지가 함께 쓰는 머리.
 * scene 을 주면 오른쪽에 작은 장면이 붙고, 읽는 페이지처럼 scene 이 없으면 창틀만 두른다.
 */
export function PageHeader({
  scene,
  className = "",
  children,
}: {
  scene?: SceneKind;
  className?: string;
  children: ReactNode;
}) {
  return (
    <header className={`sc-panel ${className}`}>
      {!scene && <WindowBar />}
      <div className="flex items-center justify-between gap-8 p-6 sm:p-8">
        <div className="min-w-0 flex-1">{children}</div>
        {scene && <MiniScene kind={scene} />}
      </div>
    </header>
  );
}
