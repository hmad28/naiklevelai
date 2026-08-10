export type AccessMode = "preview" | "full" | "payment" | "pending" | "rejected";

export type ViewerAccess = {
  mode: AccessMode;
  authConfigured: boolean;
  viewer: {
    name: string;
    email: string;
    avatarUrl?: string;
  } | null;
  priceLabel?: string;
};
