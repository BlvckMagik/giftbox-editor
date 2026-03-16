"use client";

import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { LottieImageAsset } from "@/shared/model/types";
import { ImageAssetCard } from "./image-asset-card";

interface ImageAssetListProps {
  assets: LottieImageAsset[];
  onUpdateAsset: (assetId: string, base64: string) => void;
}

export function ImageAssetList({ assets, onUpdateAsset }: ImageAssetListProps) {
  if (assets.length === 0) {
    return (
      <Typography color="text.secondary" textAlign="center" py={4}>
        Зображення не знайдені
      </Typography>
    );
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h6">
        Зображення ({assets.length})
      </Typography>
      {assets.map((asset) => (
        <ImageAssetCard
          key={asset.id}
          asset={asset}
          onUpdate={onUpdateAsset}
        />
      ))}
    </Stack>
  );
}
