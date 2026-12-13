export type MoInstagramPost = {
  title: string;
  type: "image" | "video" | "instagram";
  src?: string;
  instagramUrl: string;
};

export const moInstagramPosts: MoInstagramPost[] = [
  { title: "Instagram Reel 01", type: "instagram", instagramUrl: "https://www.instagram.com/cheftest1/reel/DVnzG2cDRr1/" },
  { title: "Instagram Reel 02", type: "instagram", instagramUrl: "https://www.instagram.com/cheftest1/reel/DbnUGJutEcD/" },
  { title: "Instagram Reel 03", type: "instagram", instagramUrl: "https://www.instagram.com/cheftest1/reel/Dgng3vgtzBs/" },
  { title: "Instagram Reel 04", type: "instagram", instagramUrl: "https://www.instagram.com/cheftest1/reel/DgQG9DEIBDO/" },
  { title: "Instagram Reel 05", type: "instagram", instagramUrl: "https://www.instagram.com/cheftest1/reel/DeR8HKNNKTU/" },
  { title: "Instagram Reel 06", type: "instagram", instagramUrl: "https://www.instagram.com/cheftest1/reel/DW1Cpt9DUzY/" },
];
