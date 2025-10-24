"use client";

import { useState } from "react";
import { Download, RefreshCw, Edit2, ZoomIn, ZoomOut, X } from "lucide-react";
import { useAppStore } from "@/lib/store";
import ImageEditor from "./ImageEditor";

export default function ResultsView() {
  const {
    uploadedImage,
    processedImage,
    qualityMetrics,
    reset,
    selectedModel,
  } = useAppStore();
  const [showComparison, setShowComparison] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [showEditor, setShowEditor] = useState(false);

  const downloadImage = (imageData: typeof processedImage, filename: string) => {
    if (!imageData) return;

    const link = document.createElement("a");
    link.href = imageData.url;
    link.download = filename;
    link.click();
  };

  const handleRetry = () => {
    reset();
  };

  if (showEditor && processedImage) {
    return <ImageEditor onClose={() => setShowEditor(false)} />;
  }

  return (
    <div className="space-y-6">
      {/* Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowComparison(!showComparison)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              showComparison
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
            }`}
          >
            Compare
          </button>
          <button
            onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
            className="rounded-lg bg-gray-100 p-2 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            onClick={() => setZoom(Math.min(3, zoom + 0.25))}
            className="rounded-lg bg-gray-100 p-2 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {Math.round(zoom * 100)}%
          </span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowEditor(true)}
            className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
          >
            <Edit2 className="h-4 w-4" />
            Edit
          </button>
          <button
            onClick={() =>
              processedImage &&
              downloadImage(processedImage, "watermarkless-result.png")
            }
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Download className="h-4 w-4" />
            Download
          </button>
          <button
            onClick={handleRetry}
            className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <RefreshCw className="h-4 w-4" />
            New Image
          </button>
        </div>
      </div>

      {/* Quality Metrics */}
      {qualityMetrics && (
        <div className="grid gap-4 sm:grid-cols-4">
          <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Confidence
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {Math.round(qualityMetrics.confidence)}%
            </div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Processing Time
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {qualityMetrics.processingTime.toFixed(1)}s
            </div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Model Used
            </div>
            <div className="text-lg font-bold text-gray-900 dark:text-white">
              {qualityMetrics.modelUsed}
            </div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Artifacts
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {qualityMetrics.artifactsDetected}
            </div>
          </div>
        </div>
      )}

      {/* Image Comparison */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        {showComparison ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="mb-3 font-medium text-gray-900 dark:text-white">
                Original
              </h3>
              {uploadedImage && (
                <div className="overflow-auto rounded-lg border border-gray-200 dark:border-gray-700">
                  <img
                    src={uploadedImage.url}
                    alt="Original"
                    className="w-full"
                    style={{ transform: `scale(${zoom})` }}
                  />
                </div>
              )}
              {uploadedImage && (
                <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {uploadedImage.width} × {uploadedImage.height} •{" "}
                  {(uploadedImage.size / 1024 / 1024).toFixed(2)} MB
                </div>
              )}
            </div>
            <div>
              <h3 className="mb-3 font-medium text-gray-900 dark:text-white">
                Processed
              </h3>
              {processedImage && (
                <div className="overflow-auto rounded-lg border border-gray-200 dark:border-gray-700">
                  <img
                    src={processedImage.url}
                    alt="Processed"
                    className="w-full"
                    style={{ transform: `scale(${zoom})` }}
                  />
                </div>
              )}
              {processedImage && (
                <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {processedImage.width} × {processedImage.height} •{" "}
                  {(processedImage.size / 1024 / 1024).toFixed(2)} MB
                </div>
              )}
            </div>
          </div>
        ) : (
          <div>
            <h3 className="mb-3 font-medium text-gray-900 dark:text-white">
              Processed Result
            </h3>
            {processedImage && (
              <div className="overflow-auto rounded-lg border border-gray-200 dark:border-gray-700">
                <img
                  src={processedImage.url}
                  alt="Processed"
                  className="w-full"
                  style={{ transform: `scale(${zoom})` }}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
