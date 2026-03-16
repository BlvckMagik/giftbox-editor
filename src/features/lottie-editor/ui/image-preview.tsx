"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface ImagePreviewProps {
  base64: string;
  width: number;
  height: number;
}

export function ImagePreview({ base64, width, height }: ImagePreviewProps) {
  const isValid = base64.startsWith("data:image/");

  if (!isValid) {
    return (
      <Box
        sx={{
          width: 120,
          height: 120,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "rgba(255,255,255,0.05)",
          borderRadius: 2,
        }}
      >
        <Typography variant="caption" color="error">
          Невалідне зображення
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        position: "relative",
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 0.5,
      }}
    >
      <Box
        sx={{
          width: 120,
          height: 120,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "rgba(255,255,255,0.05)",
          borderRadius: 2,
          overflow: "hidden",
          backgroundImage:
            "linear-gradient(45deg, #1a1a2e 25%, transparent 25%), " +
            "linear-gradient(-45deg, #1a1a2e 25%, transparent 25%), " +
            "linear-gradient(45deg, transparent 75%, #1a1a2e 75%), " +
            "linear-gradient(-45deg, transparent 75%, #1a1a2e 75%)",
          backgroundSize: "16px 16px",
          backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={base64}
          alt="asset preview"
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      </Box>
      <Typography variant="caption" color="text.secondary">
        {width} x {height}
      </Typography>
    </Box>
  );
}
