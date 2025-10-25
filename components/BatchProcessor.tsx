"use client";

import { useState } from "react";
import { Upload, X, Check, AlertCircle, Download } from "lucide-react";

interface BatchFile {
  id: string;
  file: File;
  status: "pending" | "processing" | "complete" | "error";
  progress: number;
  resultUrl?: string;
  error?: string;
}

interface BatchProcessorProps {
  onClose: () => void;
}

export default function BatchProcessor({ onClose }: BatchProcessorProps) {
  const [files, setFiles] = useState<BatchFile[]>([]);
  const [processing, setProcessing] = useState(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    const newFiles: BatchFile[] = selectedFiles.map((file) => ({
      id: Math.random().toString(36),
      file,
      status: "pending",
      progress: 0,
    }));
    setFiles([...files, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setFiles(files.filter((f) => f.id !== id));
  };

  const processAll = async () => {
    setProcessing(true);

    for (const file of files) {
      if (file.status === "complete") continue;

      setFiles((prev) =>
        prev.map((f) =>
          f.id === file.id ? { ...f, status: "processing", progress: 0 } : f
        )
      );

      // Simulate processing
      for (let i = 0; i <= 100; i += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        setFiles((prev) =>
          prev.map((f) => (f.id === file.id ? { ...f, progress: i } : f))
        );
      }

      setFiles((prev) =>
        prev.map((f) =>
          f.id === file.id
            ? {
                ...f,
                status: "complete",
                progress: 100,
                resultUrl: URL.createObjectURL(file.file),
              }
            : f
        )
      );
    }

    setProcessing(false);
  };

  const downloadAll = () => {
    files.forEach((file) => {
      if (file.resultUrl) {
        const link = document.createElement("a");
        link.href = file.resultUrl;
        link.download = `processed-${file.file.name}`;
        link.click();
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-4xl rounded-xl bg-white dark:bg-gray-900">
        <div className="flex items-center justify-between border-b border-gray-200 p-6 dark:border-gray-800">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Batch Processing
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {files.length === 0 ? (
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-12 hover:border-gray-400 dark:border-gray-700">
              <Upload className="mb-4 h-12 w-12 text-gray-400" />
              <span className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                Drop images here or click to select
              </span>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Select multiple files to process in batch
              </span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </label>
          ) : (
            <>
              <div className="mb-4 max-h-96 space-y-2 overflow-y-auto">
                {files.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 dark:border-gray-700"
                  >
                    <div className="flex-1">
                      <div className="mb-1 flex items-center justify-between">
                        <span className="font-medium text-gray-900 dark:text-white">
                          {file.file.name}
                        </span>
                        <div className="flex items-center gap-2">
                          {file.status === "complete" && (
                            <Check className="h-5 w-5 text-green-500" />
                          )}
                          {file.status === "error" && (
                            <AlertCircle className="h-5 w-5 text-red-500" />
                          )}
                          {file.status === "pending" && (
                            <button
                              onClick={() => removeFile(file.id)}
                              className="rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-800"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      </div>
                      {file.status === "processing" && (
                        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                          <div
                            className="h-full rounded-full bg-blue-600 transition-all"
                            style={{ width: `${file.progress}%` }}
                          />
                        </div>
                      )}
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {(file.file.size / 1024 / 1024).toFixed(2)} MB
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <label className="flex-1 cursor-pointer">
                  <div className="rounded-lg border border-gray-300 px-4 py-2 text-center font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">
                    Add More
                  </div>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </label>

                <button
                  onClick={processAll}
                  disabled={processing || files.every((f) => f.status === "complete")}
                  className="flex-1 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {processing ? "Processing..." : "Process All"}
                </button>

                <button
                  onClick={downloadAll}
                  disabled={!files.some((f) => f.status === "complete")}
                  className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  <Download className="h-4 w-4" />
                  Download All
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
