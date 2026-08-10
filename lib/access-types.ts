export type AccessMode = "preview" | "full" | "payment" | "pending" | "rejected";

export type ViewerAccess = {
  mode: AccessMode;
  viewer: {
    name: string;
    email: string;
    avatarUrl?: string;
  } | null;
  priceLabel?: string;
};
