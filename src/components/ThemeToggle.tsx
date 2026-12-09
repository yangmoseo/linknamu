"use client";

// 아이콘은 CSS(dark: 변형)로 전환하므로 상태가 필요 없고 하이드레이션 불일치도 없음
function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch {}
}

export default function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="라이트/다크 모드 전환"
      title="라이트/다크 모드 전환"
      className="fixed right-5 top-5 z-10 grid size-10 place-items-center rounded-full border border-white/70 bg-white/50 text-stone-600 shadow-[0_4px_16px_-6px_rgba(120,72,40,0.3)] backdrop-blur-xl transition-colors duration-300 hover:bg-white/80 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:shadow-[0_4px_16px_-6px_rgba(0,0,0,0.8)] dark:hover:border-cyan-300/30 dark:hover:bg-white/10 dark:hover:text-cyan-200 dark:focus-visible:outline-cyan-400 sm:right-6 sm:top-6"
    >
      {/* 라이트 모드: 달 (다크로 전환) */}
      <svg
        className="size-[18px] dark:hidden"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
      </svg>
      {/* 다크 모드: 해 (라이트로 전환) */}
      <svg
        className="hidden size-[18px] dark:block"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        aria-hidden
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
      </svg>
    </button>
  );
}
