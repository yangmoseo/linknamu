import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[26rem] flex-col items-center px-7 pb-10 pt-20 sm:px-8 sm:pt-24">
      <ProfileHeader
        title={profile.title}
        bio={profile.bio}
        image={profile.image}
      />

      <ul className="mt-11 flex w-full flex-col gap-4">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>

      <footer className="mt-auto pt-16 text-[11px] font-medium tracking-[0.2em] text-stone-400/80 dark:text-slate-600">
        링크나무
      </footer>
    </main>
  );
}
