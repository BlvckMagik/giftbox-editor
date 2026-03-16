"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import { useLottieEditor } from "../model/use-lottie-editor";
import { FileUploader } from "./file-uploader";
import { ImageAssetList } from "./image-asset-list";
import { LottiePreview } from "./lottie-preview";
import { DownloadButton } from "./download-button";

export function LottieEditor() {
  const {
    lottieData,
    fileName,
    error,
    imageAssets,
    loadFile,
    updateAsset,
    downloadJson,
    reset,
  } = useLottieEditor();

  if (!lottieData) {
    return (
      <Stack spacing={2}>
        <FileUploader onFileLoad={loadFile} />
        {error && <Alert severity="error">{error}</Alert>}
      </Stack>
    );
  }

  return (
    <Stack spacing={4}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Alert severity="success" sx={{ flex: 1 }}>
          Файл <strong>{fileName}</strong> завантажено. Знайдено{" "}
          <strong>{imageAssets.length}</strong> зображень.
        </Alert>
        <Button
          variant="outlined"
          color="secondary"
          startIcon={<RestartAltIcon />}
          onClick={reset}
        >
          Завантажити інший файл
        </Button>
      </Box>

      <ImageAssetList assets={imageAssets} onUpdateAsset={updateAsset} />

      <LottiePreview data={lottieData} />

      <Box sx={{ display: "flex", justifyContent: "center", py: 2 }}>
        <DownloadButton onClick={downloadJson} fileName={fileName} />
      </Box>
    </Stack>
  );
}
