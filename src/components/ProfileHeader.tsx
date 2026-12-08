import Image from "next/image";

type Props = {
  title: string;
  bio: string;
  image: string;
};

export default function ProfileHeader({ title, bio, image }: Props) {
  return (
    <header className="flex w-full flex-col items-center text-center">
      <div className="fade-edges relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
        <Image
          src={image}
          alt={`${title} 포트폴리오 사진`}
          fill
          priority
          sizes="(max-width: 448px) 100vw, 448px"
          className="object-cover"
        />
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{title}</h1>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
        {bio}
      </p>
    </header>
  );
}
