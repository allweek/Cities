export type Review = {
  id: string;
  user: {
    name: string;
    avatarUrl: string;
    isPro: boolean;
  };
  rating: number; // 1..5
  comment: string;
  date: string; // ISO string
};
