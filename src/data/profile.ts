export type LinkIconType = "youtube" | "instagram" | "github" | "blog" | "link";

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  icon?: LinkIconType;
  // 지정하면 SVG 아이콘 대신 이모지를 표시
  emoji?: string;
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
  title: "슬로우워커",
  bio: "잡탕 개발자 | 요즘에는 Gaussian에 관심이 많음",
  image: "/profile.jpeg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/yangmoseo", emoji: "🐙" },
    // url이 비어 있으면 'Coming soon' 카드로 표시 (클릭 불가)
    { id: "blog", title: "Blog", url: "", icon: "blog" },
    { id: "email", title: "Email", url: "mailto:yangmoseo@gmail.com", emoji: "✉️" },
  ],
};
