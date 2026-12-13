export type MoInstagramPost = {
  title: string;
  type: "image" | "video" | "instagram";
  src?: string;
  instagramUrl: string;
};

export const moInstagramPosts: MoInstagramPost[] = [];
