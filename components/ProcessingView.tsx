"use client";

import { useEffect, useState } from "react";
import { Loader2, X } from "lucide-react";
import { useAppStore } from "@/lib/store";

export default function ProcessingView() {
  const { processingStatus, uploadedImage, setProcessing, reset } = useAppStore();
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed((prev) => prev + 0.1);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const handleCancel = () => {
    setProcessing(false);
    reset();
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Processing Image
        </h2>
        <button
          onClick={handleCancel}
          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {uploadedImage && (
        <div className="mb-6">
          <img
            src={uploadedImage.url}
            alt="Processing"
            className="mx-auto max-h-64 rounded-lg object-contain"
          />
        </div>
      )}

      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">
            {processingStatus.message || "Processing..."}
          </span>
          <span className="font-medium text-gray-900 dark:text-white">
            {Math.round(processingStatus.progress)}%
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-300"
            style={{ width: `${processingStatus.progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>Elapsed time: {elapsed.toFixed(1)}s</span>
      </div>

      <div className="mt-4 rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
        <p className="text-sm text-blue-800 dark:text-blue-200">
          💡 <strong>Tip:</strong> Processing happens entirely in your browser.
          Your images never leave your device.
        </p>
      </div>
    </div>
  );
}
