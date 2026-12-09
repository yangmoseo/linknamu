import Image from "next/image";

type Props = {
  title: string;
  bio: string;
  image: string;
};

export default function ProfileHeader({ title, bio, image }: Props) {
  return (
    <header className="flex w-full flex-col items-center text-center">
      <div className="relative">
        {/* 사진 뒤로 번지는 은은한 빛 */}
        <div
          aria-hidden
          className="absolute -inset-4 rounded-[2.5rem] bg-linear-to-br from-amber-300/50 via-rose-300/40 to-orange-200/30 blur-2xl dark:from-cyan-400/25 dark:via-violet-500/25 dark:to-fuchsia-500/20"
        />
        {/* 그라데이션 테두리 + 겹 그림자로 살짝 떠 있는 느낌 */}
        <div className="relative size-44 rounded-[1.75rem] bg-linear-to-br from-white to-white/30 p-[3px] shadow-[0_20px_40px_-16px_rgba(120,60,20,0.5),0_4px_12px_-4px_rgba(120,60,20,0.2)] sm:size-52 dark:from-cyan-300/70 dark:to-violet-500/50 dark:shadow-[0_20px_44px_-14px_rgba(0,0,0,0.9),0_0_24px_-6px_rgba(34,211,238,0.35)]">
          {/* 안쪽 모서리 = 바깥 모서리 - 테두리 두께(3px) */}
          <div className="relative size-full overflow-hidden rounded-[calc(1.75rem-3px)]">
            <Image
              src={image}
              alt={`${title} 프로필 사진`}
              fill
              priority
              sizes="(min-width: 640px) 208px, 176px"
              className="object-cover"
            />
            {/* 위쪽에서 비치는 하이라이트 */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(255,255,255,0.22),transparent_55%)] shadow-[inset_0_-8px_16px_-8px_rgba(0,0,0,0.35)]"
            />
          </div>
        </div>
      </div>

      <h1 className="mt-7 text-[1.75rem] font-bold leading-tight tracking-tight text-stone-900 dark:text-white">
        {title}
      </h1>
      <p className="mt-2.5 max-w-xs text-[15px] leading-relaxed text-stone-500 dark:text-slate-400">
        {bio}
      </p>
    </header>
  );
}
