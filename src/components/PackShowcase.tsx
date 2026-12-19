"use client";

import Image from "next/image";
import { useState } from "react";

type Props = { slug: string; title: string };

// iArt 팩 쇼케이스 GIF. 불러오지 못하면 팩 이름이 들어간 자리표시 상자를 보여준다.
export default function PackShowcase({ slug, title }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 p-3 text-center text-sm font-black text-white/80">
        {title}
      </div>
    );
  }

  return (
    <Image
      src={`https://raw.githubusercontent.com/iart-ai/${slug}/main/showcase.gif`}
      alt={`${title} 실제 화면`}
      fill
      sizes="(min-width: 640px) 256px, 100vw"
      className="object-cover"
      onError={() => setFailed(true)}
    />
  );
}
