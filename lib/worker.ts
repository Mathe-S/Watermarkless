// Web Worker for image processing
// This will be used to offload heavy processing tasks

export interface WorkerMessage {
  type: "process" | "cancel";
  imageData?: ImageData;
  modelType?: "transformers" | "litert";
}

export interface WorkerResponse {
  type: "progress" | "complete" | "error";
  progress?: number;
  message?: string;
  result?: ImageData;
  error?: string;
}

// Worker code
if (typeof self !== "undefined" && "postMessage" in self) {
  self.onmessage = async (e: MessageEvent<WorkerMessage>) => {
    const { type, imageData, modelType } = e.data;

    if (type === "process") {
      try {
        // Simulate processing with progress updates
        for (let i = 0; i <= 100; i += 10) {
          self.postMessage({
            type: "progress",
            progress: i,
            message: `Processing: ${i}%`,
          } as WorkerResponse);

          // Simulate work
          await new Promise((resolve) => setTimeout(resolve, 200));
        }

        self.postMessage({
          type: "complete",
          result: imageData,
        } as WorkerResponse);
      } catch (error) {
        self.postMessage({
          type: "error",
          error: error instanceof Error ? error.message : "Processing failed",
        } as WorkerResponse);
      }
    }
  };
}

// Helper to create worker
export function createProcessingWorker(): Worker | null {
  if (typeof Worker === "undefined") {
    return null;
  }

  const workerCode = `
    self.onmessage = async (e) => {
      const { type, imageData, modelType } = e.data;

      if (type === "process") {
        try {
          for (let i = 0; i <= 100; i += 10) {
            self.postMessage({
              type: "progress",
              progress: i,
              message: \`Processing: \${i}%\`,
            });
            await new Promise((resolve) => setTimeout(resolve, 200));
          }

          self.postMessage({
            type: "complete",
            result: imageData,
          });
        } catch (error) {
          self.postMessage({
            type: "error",
            error: error.message || "Processing failed",
          });
        }
      }
    };
  `;

  const blob = new Blob([workerCode], { type: "application/javascript" });
  const workerUrl = URL.createObjectURL(blob);

  return new Worker(workerUrl);
}
