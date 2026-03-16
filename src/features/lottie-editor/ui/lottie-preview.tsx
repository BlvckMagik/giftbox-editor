"use client";

import { useMemo } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Lottie from "lottie-react";
import { LottieJson } from "@/shared/model/types";

interface LottiePreviewProps {
  data: LottieJson;
}

export function LottiePreview({ data }: LottiePreviewProps) {
  const animationData = useMemo(() => structuredClone(data), [data]);

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Прев&#39;ю анімації
        </Typography>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            bgcolor: "rgba(255,255,255,0.03)",
            borderRadius: 2,
            p: 2,
            maxHeight: 500,
            overflow: "hidden",
          }}
        >
          <Lottie
            animationData={animationData}
            loop
            autoplay
            style={{ maxWidth: 400, maxHeight: 480 }}
          />
        </Box>
      </CardContent>
    </Card>
  );
}
