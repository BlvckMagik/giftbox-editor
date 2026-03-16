"use client";

import { useCallback, useMemo, useReducer } from "react";
import {
  LottieJson,
  LottieImageAsset,
} from "@/shared/model/types";
import {
  parseLottieJson,
  extractImageAssets,
  updateAssetBase64,
  lottieToJsonString,
} from "@/shared/lib/lottie-parser";

interface EditorState {
  lottieData: LottieJson | null;
  fileName: string | null;
  error: string | null;
}

type EditorAction =
  | { type: "LOAD_FILE"; payload: { data: LottieJson; fileName: string } }
  | { type: "UPDATE_ASSET"; payload: { assetId: string; base64: string } }
  | { type: "SET_ERROR"; payload: string }
  | { type: "RESET" };

function editorReducer(state: EditorState, action: EditorAction): EditorState {
  switch (action.type) {
    case "LOAD_FILE":
      return {
        lottieData: action.payload.data,
        fileName: action.payload.fileName,
        error: null,
      };
    case "UPDATE_ASSET":
      if (!state.lottieData) return state;
      return {
        ...state,
        lottieData: updateAssetBase64(
          state.lottieData,
          action.payload.assetId,
          action.payload.base64
        ),
      };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "RESET":
      return { lottieData: null, fileName: null, error: null };
    default:
      return state;
  }
}

const initialState: EditorState = {
  lottieData: null,
  fileName: null,
  error: null,
};

export function useLottieEditor() {
  const [state, dispatch] = useReducer(editorReducer, initialState);

  const loadFile = useCallback(async (file: File) => {
    try {
      const text = await file.text();
      const data = parseLottieJson(text);
      dispatch({ type: "LOAD_FILE", payload: { data, fileName: file.name } });
    } catch {
      dispatch({
        type: "SET_ERROR",
        payload: "Не вдалось завантажити файл. Переконайтесь, що це валідний Lottie JSON.",
      });
    }
  }, []);

  const updateAsset = useCallback((assetId: string, base64: string) => {
    dispatch({ type: "UPDATE_ASSET", payload: { assetId, base64 } });
  }, []);

  const imageAssets: LottieImageAsset[] = useMemo(() => {
    if (!state.lottieData) return [];
    return extractImageAssets(state.lottieData);
  }, [state.lottieData]);

  const downloadJson = useCallback(() => {
    if (!state.lottieData) return;

    const jsonStr = lottieToJsonString(state.lottieData);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = state.fileName
      ? `modified_${state.fileName}`
      : "modified_lottie.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [state.lottieData, state.fileName]);

  const reset = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  return {
    lottieData: state.lottieData,
    fileName: state.fileName,
    error: state.error,
    imageAssets,
    loadFile,
    updateAsset,
    downloadJson,
    reset,
  };
}
