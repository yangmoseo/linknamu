"use client";

import type { LinkItem } from "@/data/profile";
import LinkIcon from "@/components/LinkIcon";

function recordClick(linkId: string) {
  const body = JSON.stringify({ linkId });
  // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon 우선 사용
  if (navigator.sendBeacon) {
    navigator.sendBeacon(
      "/api/click",
      new Blob([body], { type: "application/json" }),
    );
  } else {
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => {});
  }
}

// 글래스모피즘 카드: 반투명 배경 + 블러 + 얇은 하이라이트 테두리
const cardBase =
  "group relative flex w-full items-center rounded-[1.375rem] border px-6 py-[1.125rem] backdrop-blur-xl " +
  "border-white/70 bg-white/45 shadow-[0_10px_30px_-14px_rgba(120,72,40,0.28),inset_0_1px_0_rgba(255,255,255,0.7)] " +
  "dark:border-white/[0.08] dark:bg-white/[0.04] dark:shadow-[0_10px_30px_-14px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.06)]";

// 호버: 살짝 떠오르고 배경이 조금 더 밝아지는 정도
const cardHover =
  "transition-[transform,background-color,border-color,box-shadow] duration-300 ease-out " +
  "hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_16px_36px_-14px_rgba(120,72,40,0.35),inset_0_1px_0_rgba(255,255,255,0.8)] " +
  "dark:hover:border-cyan-300/25 dark:hover:bg-white/[0.07] dark:hover:shadow-[0_16px_36px_-14px_rgba(0,0,0,0.9),0_0_20px_-8px_rgba(34,211,238,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] " +
  "active:translate-y-0 active:scale-[0.99] motion-reduce:transition-none motion-reduce:hover:translate-y-0 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:focus-visible:outline-cyan-400";

function CardContent({ link, note }: { link: LinkItem; note?: string }) {
  return (
    <>
      <span className="absolute left-6 grid size-6 place-items-center text-stone-500 dark:text-slate-400">
        {link.emoji ? (
          <span className="text-[1.25rem] leading-none" aria-hidden>
            {link.emoji}
          </span>
        ) : (
          <LinkIcon type={link.icon} />
        )}
      </span>
      {/* 아이콘과 관계없이 제목은 카드 정중앙에 (와이어프레임 기준) */}
      <span className="w-full px-16 text-center text-[15px] font-semibold tracking-tight text-stone-800 dark:text-slate-100">
        {link.title}
        {note && (
          <span className="ml-2 text-xs font-medium tracking-normal text-stone-400 dark:text-slate-500">
            {note}
          </span>
        )}
      </span>
    </>
  );
}

type Props = {
  link: LinkItem;
  count: number;
  onClick?: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  // 주소가 아직 없는 링크는 클릭되지 않는 카드로 표시
  if (!link.url) {
    return (
      <div aria-disabled="true" className={`${cardBase} cursor-default opacity-55`}>
        <CardContent link={link} note="Coming soon" />
      </div>
    );
  }

  const isExternal = /^https?:\/\//.test(link.url);

  return (
    <a
      href={link.url}
      // mailto: 등은 새 탭을 열 필요가 없음
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      onClick={() => {
        recordClick(link.id);
        onClick?.();
      }}
      className={`${cardBase} ${cardHover}`}
    >
      <CardContent link={link} />
      {/* 클릭 수: 카드 오른쪽에 작은 글씨 */}
      <span
        className="absolute right-6 text-xs font-medium tabular-nums text-stone-400 transition-colors duration-300 group-hover:text-stone-500 dark:text-slate-500 dark:group-hover:text-cyan-300/80"
        aria-label={`클릭 ${count}회`}
      >
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
