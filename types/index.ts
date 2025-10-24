export type ModelType = "transformers" | "litert";

export interface ModelInfo {
  id: string;
  name: string;
  type: ModelType;
  size: string;
  speed: string;
  accuracy: string;
  memory: string;
  description: string;
}

export interface ImageData {
  file: File;
  url: string;
  width: number;
  height: number;
  format: string;
  size: number;
}

export interface ProcessingStatus {
  stage: "idle" | "loading" | "processing" | "complete" | "error";
  progress: number;
  message: string;
  timeElapsed?: number;
  timeRemaining?: number;
}

export interface QualityMetrics {
  confidence: number;
  processingTime: number;
  modelUsed: string;
  artifactsDetected: number;
}

export interface AppState {
  uploadedImage: ImageData | null;
  processedImage: ImageData | null;
  selectedModel: ModelType;
  modelInfo: ModelInfo[];
  isProcessing: boolean;
  processingStatus: ProcessingStatus;
  qualityMetrics: QualityMetrics | null;
  error: string | null;
  setUploadedImage: (image: ImageData | null) => void;
  setProcessedImage: (image: ImageData | null) => void;
  setSelectedModel: (model: ModelType) => void;
  setProcessing: (status: boolean) => void;
  setProcessingStatus: (status: ProcessingStatus) => void;
  setQualityMetrics: (metrics: QualityMetrics | null) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export interface EditingTool {
  type: "brush" | "eraser" | "clone";
  size: number;
  opacity: number;
}

export interface EditingState {
  isEditing: boolean;
  tool: EditingTool;
  history: ImageData[];
  historyIndex: number;
}
