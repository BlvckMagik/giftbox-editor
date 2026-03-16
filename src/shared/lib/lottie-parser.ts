import { LottieJson, LottieImageAsset, isImageAsset } from "@/shared/model/types";

export function parseLottieJson(raw: string): LottieJson {
  const data = JSON.parse(raw);

  if (!data.assets || !Array.isArray(data.assets)) {
    throw new Error("Невалідний Lottie JSON: відсутній масив assets");
  }

  return data as LottieJson;
}

export function extractImageAssets(lottie: LottieJson): LottieImageAsset[] {
  return lottie.assets.filter(isImageAsset);
}

export function updateAssetBase64(
  lottie: LottieJson,
  assetId: string,
  newBase64: string
): LottieJson {
  return {
    ...lottie,
    assets: lottie.assets.map((asset) => {
      if (isImageAsset(asset) && asset.id === assetId) {
        return { ...asset, p: newBase64 };
      }
      return asset;
    }),
  };
}

export function lottieToJsonString(lottie: LottieJson): string {
  return JSON.stringify(lottie, null, 2);
}
