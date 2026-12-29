"use client";

import { useEffect, useRef, useState } from "react";

const SITE = "https://vibecoding20.vercel.app";

/**
 * 항목별 SNS 소개 버튼.
 * - 카톡·SNS로 소개: 휴대폰 공유창(navigator.share)으로 카톡·인스타 등 앱 선택
 * - 링크 복사 / 소개문구 복사: 카톡·블로그·카페에 붙여넣기
 * - 페이스북·스레드·라인·X: 각 SNS 글쓰기/공유 화면으로 바로 이동
 */
export function ShareButtons({
  title,
  description,
  path,
  compact = false,
}: {
  title: string;
  description?: string;
  path: string;
  compact?: boolean;
}) {
  const url = `${SITE}${path.startsWith("/") ? path : `/${path}`}`;
  const intro = `[대충 코딩 스쿨] ${title}${description ? `\n${description}` : ""}\n${url}\n#대충코딩스쿨 #바이브코딩`;
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function flash(msg: string) {
    setStatus(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 2500);
  }
  async function copy(text: string, msg: string) {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text);
      else {
        const ta = document.createElement("textarea");
        ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (!ok) throw new Error("copy failed");
      }
      flash(msg);
    } catch { flash("복사 실패 — 다시 눌러 주세요"); }
  }
  async function shareNative() {
    if (navigator.share) {
      try { await navigator.share({ title, text: intro, url }); return; }
      catch { return; } // 사용자가 공유창을 닫은 경우
    }
    await copy(intro, "소개문구 복사됨 — 카톡·SNS에 붙여넣으세요");
  }
  const btn = "inline-flex min-h-[40px] items-center rounded-full border border-line bg-card px-3 py-1.5 text-[13px] font-bold text-muted transition hover:border-accent hover:text-accent";
  const enc = encodeURIComponent;
  return (
    <div className={compact ? "mt-3 border-t border-line pt-3" : "mt-5 rounded-2xl border border-line bg-card p-4"}>
      {!compact && <p className="mb-2.5 text-sm font-black">📣 이 항목 SNS로 소개하기</p>}
      <div className="flex flex-wrap items-center gap-1.5" aria-label={`${title} SNS 소개`}>
        <button type="button" onClick={shareNative} className={`${btn} !border-[#14532d] !bg-[#1b6b3a] !text-white hover:!bg-[#14532d]`}>
          카톡·SNS로 소개
        </button>
        <button type="button" onClick={() => copy(url, "링크 복사됨")} className={btn}>링크 복사</button>
        {!compact && (
          <button type="button" onClick={() => copy(intro, "소개문구 복사됨")} className={btn}>소개문구 복사</button>
        )}
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`} target="_blank" rel="noopener noreferrer" className={btn}>페이스북</a>
        <a href={`https://www.threads.net/intent/post?text=${enc(intro)}`} target="_blank" rel="noopener noreferrer" className={btn}>스레드</a>
        <a href={`https://social-plugins.line.me/lineit/share?url=${enc(url)}&text=${enc(`[대충 코딩 스쿨] ${title}`)}`} target="_blank" rel="noopener noreferrer" className={btn}>라인</a>
        {!compact && (
          <a href={`https://twitter.com/intent/tweet?text=${enc(`[대충 코딩 스쿨] ${title}`)}&url=${enc(url)}`} target="_blank" rel="noopener noreferrer" className={btn}>X</a>
        )}
        {status && <span aria-live="polite" className="text-[13px] font-bold text-accent">{status}</span>}
      </div>
      {!compact && (
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          휴대폰에서는 「카톡·SNS로 소개」를 누르면 카톡·인스타·라인 등 앱을 골라 바로 보낼 수 있어요.
        </p>
      )}
    </div>
  );
}
