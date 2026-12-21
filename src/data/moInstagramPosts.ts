export type MoInstagramPost = {
  title: string;
  type: "image" | "video" | "instagram";
  src?: string;
  instagramUrl: string;
};

export const moInstagramPosts: MoInstagramPost[] = [
  { title: "Instagram-video 01", type: "instagram", instagramUrl: "https://www.instagram.com/cheftest1/reel/DVnzG2cDRr1/" },
  { title: "Instagram-video 02", type: "instagram", instagramUrl: "https://www.instagram.com/cheftest1/reel/DbnUGJutEcD/" },
  { title: "Instagram-video 03", type: "instagram", instagramUrl: "https://www.instagram.com/cheftest1/reel/Dgng3vgtzBs/" },
  { title: "Instagram-video 04", type: "instagram", instagramUrl: "https://www.instagram.com/cheftest1/reel/DgQG9DEIBDO/" },
  { title: "Instagram-video 05", type: "instagram", instagramUrl: "https://www.instagram.com/cheftest1/reel/DeR8HKNNKTU/" },
  { title: "Instagram-video 06", type: "instagram", instagramUrl: "https://www.instagram.com/cheftest1/reel/DW1Cpt9DUzY/" },
];
