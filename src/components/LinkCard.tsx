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

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => recordClick(link.id)}
      className="relative flex w-full items-center rounded-2xl border border-neutral-200 bg-white px-5 py-4 font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] dark:border-neutral-800 dark:bg-neutral-900"
    >
      <span className="absolute left-5 text-neutral-500 dark:text-neutral-400">
        <LinkIcon type={link.icon} />
      </span>
      {/* 아이콘과 관계없이 제목은 카드 정중앙에 (와이어프레임 기준) */}
      <span className="w-full px-8 text-center">{link.title}</span>
    </a>
  );
}
