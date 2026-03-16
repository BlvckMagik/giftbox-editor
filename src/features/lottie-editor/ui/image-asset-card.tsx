"use client";

import { useCallback } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import { LottieImageAsset } from "@/shared/model/types";
import { ImagePreview } from "./image-preview";
import { Base64Editor } from "./base64-editor";

interface ImageAssetCardProps {
  asset: LottieImageAsset;
  onUpdate: (assetId: string, base64: string) => void;
}

export function ImageAssetCard({ asset, onUpdate }: ImageAssetCardProps) {
  const handleChange = useCallback(
    (newBase64: string) => {
      onUpdate(asset.id, newBase64);
    },
    [asset.id, onUpdate]
  );

  return (
    <Card
      sx={{
        transition: "border-color 0.2s",
        "&:hover": {
          borderColor: "rgba(124, 77, 255, 0.3)",
        },
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{ mb: 2 }}
        >
          <Typography variant="subtitle1" fontWeight={600}>
            {asset.id}
          </Typography>
          <Chip
            label={`${asset.w}x${asset.h}`}
            size="small"
            variant="outlined"
            color="primary"
          />
        </Stack>
        <Box
          sx={{
            display: "flex",
            gap: 3,
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "center", sm: "flex-start" },
          }}
        >
          <ImagePreview
            base64={asset.p}
            width={asset.w}
            height={asset.h}
          />
          <Base64Editor value={asset.p} onChange={handleChange} />
        </Box>
      </CardContent>
    </Card>
  );
}
