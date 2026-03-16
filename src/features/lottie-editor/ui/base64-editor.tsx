"use client";

import { useCallback, useRef } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import ImageIcon from "@mui/icons-material/Image";
import ContentPasteIcon from "@mui/icons-material/ContentPaste";
import Stack from "@mui/material/Stack";

interface Base64EditorProps {
  value: string;
  onChange: (newValue: string) => void;
}

export function Base64Editor({ value, onChange }: Base64EditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTextChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange(e.target.value);
    },
    [onChange]
  );

  const handleImageUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          onChange(reader.result);
        }
      };
      reader.readAsDataURL(file);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    },
    [onChange]
  );

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        onChange(text);
      }
    } catch {
      // clipboard API might not be available
    }
  }, [onChange]);

  return (
    <Box sx={{ flex: 1 }}>
      <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
        <Button
          size="small"
          variant="outlined"
          startIcon={<ImageIcon />}
          onClick={() => fileInputRef.current?.click()}
        >
          Завантажити PNG
        </Button>
        <Button
          size="small"
          variant="outlined"
          startIcon={<ContentPasteIcon />}
          onClick={handlePaste}
        >
          Вставити
        </Button>
      </Stack>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        hidden
        onChange={handleImageUpload}
      />
      <TextField
        multiline
        minRows={3}
        maxRows={6}
        fullWidth
        value={value}
        onChange={handleTextChange}
        placeholder="data:image/png;base64,..."
        slotProps={{
          input: {
            sx: {
              fontFamily: "monospace",
              fontSize: "0.75rem",
              wordBreak: "break-all",
            },
          },
        }}
      />
    </Box>
  );
}
