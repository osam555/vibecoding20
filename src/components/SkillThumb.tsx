"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

type Props = { src: string; alt: string; children: ReactNode };

// 실제 렌더 이미지를 보여주고, 불러오지 못하면 children(SVG 도식)으로 되돌린다.
export default function SkillThumb({ src, alt, children }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{children}</>;
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={450}
      sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 100vw"
      className="h-full w-full object-cover"
      onError={() => setFailed(true)}
    />
  );
}
