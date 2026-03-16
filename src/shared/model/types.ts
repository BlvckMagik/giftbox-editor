export interface LottieImageAsset {
  id: string;
  w: number;
  h: number;
  u: string;
  p: string;
  e: number;
}

export interface LottieJson {
  v: string;
  fr: number;
  ip: number;
  op: number;
  w: number;
  h: number;
  nm: string;
  assets: LottieAsset[];
  layers: unknown[];
  [key: string]: unknown;
}

export type LottieAsset = LottieImageAsset | Record<string, unknown>;

export function isImageAsset(asset: LottieAsset): asset is LottieImageAsset {
  return (
    typeof asset === "object" &&
    "id" in asset &&
    typeof asset.id === "string" &&
    asset.id.startsWith("image_")
  );
}
