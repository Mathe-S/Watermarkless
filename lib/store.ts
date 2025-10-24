import { create } from "zustand";
import { AppState, ModelInfo } from "@/types";

const modelInfo: ModelInfo[] = [
  {
    id: "transformers-watermark",
    name: "Transformers.js - Watermark Removal",
    type: "transformers",
    size: "~500MB",
    speed: "Medium (15-30s)",
    accuracy: "High (90%+)",
    memory: "~1GB RAM",
    description: "Uses Hugging Face Transformers.js for client-side AI inference",
  },
  {
    id: "litert-watermark",
    name: "LiteRT - Fast Processing",
    type: "litert",
    size: "~200MB",
    speed: "Fast (5-15s)",
    accuracy: "Medium (85%+)",
    memory: "~512MB RAM",
    description: "Google's optimized runtime for faster processing",
  },
];

export const useAppStore = create<AppState>((set) => ({
  uploadedImage: null,
  processedImage: null,
  selectedModel: "transformers",
  modelInfo,
  isProcessing: false,
  processingStatus: {
    stage: "idle",
    progress: 0,
    message: "",
  },
  qualityMetrics: null,
  error: null,

  setUploadedImage: (image) => set({ uploadedImage: image }),
  setProcessedImage: (image) => set({ processedImage: image }),
  setSelectedModel: (model) => set({ selectedModel: model }),
  setProcessing: (status) => set({ isProcessing: status }),
  setProcessingStatus: (status) => set({ processingStatus: status }),
  setQualityMetrics: (metrics) => set({ qualityMetrics: metrics }),
  setError: (error) => set({ error }),
  reset: () =>
    set({
      uploadedImage: null,
      processedImage: null,
      isProcessing: false,
      processingStatus: { stage: "idle", progress: 0, message: "" },
      qualityMetrics: null,
      error: null,
    }),
}));
