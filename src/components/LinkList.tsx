"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "@/components/LinkCard";

// 링크 목록 + 클릭 수 상태 관리
// - 처음엔 모두 0회로 표시하고, 페이지가 열리면 서버에서 한 번에 받아 갱신
// - 클릭하면 서버 기록과 별개로 화면 숫자를 바로 +1
export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/click", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { counts?: Record<string, number> } | null) => {
        if (!data?.counts) return;
        // 응답을 기다리는 사이 누른 클릭(+1)이 있으면 덮어쓰지 않고 더해 줌
        setCounts((prev) => {
          const next = { ...data.counts };
          for (const [id, n] of Object.entries(prev)) {
            next[id] = (next[id] ?? 0) + n;
          }
          return next;
        });
      })
      .catch(() => {}); // 실패하면 0회 그대로 둠
    return () => controller.abort();
  }, []);

  const increment = (id: string) =>
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));

  return (
    <ul className="mt-11 flex w-full flex-col gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts[link.id] ?? 0}
            onClick={() => increment(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
