export type LinkIconType = "youtube" | "instagram" | "github" | "blog" | "link";

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  icon?: LinkIconType;
};

export type Profile = {
  title: string;
  bio: string;
  image: string;
  links: LinkItem[];
};

// 페이지에 표시할 내용은 여기서 수정하세요.
// id는 클릭 수 집계 키로 쓰이므로 한 번 정하면 바꾸지 않는 것이 좋습니다.
export const profile: Profile = {
  title: "3dgs",
  bio: "드론 영상의 3dgs 학습결과",
  image: "/profile.svg",
  links: [
    { id: "youtube", title: "YouTube", url: "https://youtube.com", icon: "youtube" },
    { id: "instagram", title: "Instagram", url: "https://instagram.com", icon: "instagram" },
    { id: "github", title: "GitHub", url: "https://github.com", icon: "github" },
    { id: "blog", title: "블로그", url: "https://example.com", icon: "blog" },
  ],
};
