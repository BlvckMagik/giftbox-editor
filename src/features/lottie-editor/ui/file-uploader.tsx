"use client";

import { useCallback, useState, useRef } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";

interface FileUploaderProps {
  onFileLoad: (file: File) => void;
}

export function FileUploader({ onFileLoad }: FileUploaderProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file?.name.endsWith(".json")) {
        onFileLoad(file);
      }
    },
    [onFileLoad]
  );

  const handleClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        onFileLoad(file);
      }
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    },
    [onFileLoad]
  );

  return (
    <Box
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      sx={{
        border: "2px dashed",
        borderColor: isDragOver ? "primary.main" : "rgba(124, 77, 255, 0.3)",
        borderRadius: 3,
        p: 6,
        textAlign: "center",
        cursor: "pointer",
        transition: "all 0.2s ease-in-out",
        backgroundColor: isDragOver
          ? "rgba(124, 77, 255, 0.08)"
          : "transparent",
        "&:hover": {
          borderColor: "primary.light",
          backgroundColor: "rgba(124, 77, 255, 0.04)",
        },
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".json"
        hidden
        onChange={handleFileChange}
      />
      <CloudUploadIcon
        sx={{ fontSize: 48, color: "primary.main", mb: 2 }}
      />
      <Typography variant="h6" gutterBottom>
        Перетягніть Lottie JSON файл сюди
      </Typography>
      <Typography variant="body2" color="text.secondary">
        або натисніть для вибору файлу
      </Typography>
    </Box>
  );
}
