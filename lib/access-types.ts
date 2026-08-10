export type AccessMode = "full" | "payment";

export type ViewerAccess = {
  mode: AccessMode;
  priceLabel?: string;
};
