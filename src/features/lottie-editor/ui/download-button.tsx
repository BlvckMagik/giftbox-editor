"use client";

import Button from "@mui/material/Button";
import DownloadIcon from "@mui/icons-material/Download";

interface DownloadButtonProps {
  onClick: () => void;
  fileName: string | null;
}

export function DownloadButton({ onClick, fileName }: DownloadButtonProps) {
  return (
    <Button
      variant="contained"
      size="large"
      startIcon={<DownloadIcon />}
      onClick={onClick}
      sx={{
        px: 4,
        py: 1.5,
        background: "linear-gradient(135deg, #7c4dff, #651fff)",
        "&:hover": {
          background: "linear-gradient(135deg, #651fff, #6200ea)",
        },
      }}
    >
      Завантажити {fileName ? `modified_${fileName}` : "JSON"}
    </Button>
  );
}
