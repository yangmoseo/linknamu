import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col items-center px-5 py-10 sm:py-16">
      <ProfileHeader
        title={profile.title}
        bio={profile.bio}
        image={profile.image}
      />

      <ul className="mt-8 flex w-full flex-col gap-3">
        {profile.links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} />
          </li>
        ))}
      </ul>

      <footer className="mt-12 text-xs text-neutral-400">링크나무</footer>
    </main>
  );
}
