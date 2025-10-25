"use client";

import { X, HelpCircle, Upload, Zap, Download, Edit } from "lucide-react";

interface HelpPanelProps {
  onClose: () => void;
}

export default function HelpPanel({ onClose }: HelpPanelProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-xl bg-white dark:bg-gray-900">
        <div className="flex items-center justify-between border-b border-gray-200 p-6 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <HelpCircle className="h-6 w-6 text-blue-500" />
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              How to Use Watermarkless
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[70vh] space-y-6 overflow-y-auto p-6">
          {/* Step 1 */}
          <div className="flex gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/20">
              <Upload className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
                1. Upload Your Image
              </h3>
              <p className="mb-2 text-gray-600 dark:text-gray-400">
                Choose from multiple upload methods:
              </p>
              <ul className="list-inside list-disc space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li>Drag and drop your image into the upload area</li>
                <li>Click "Choose File" to select from your device</li>
                <li>Press Ctrl/Cmd+V to paste from clipboard</li>
                <li>Use "Camera" to take a photo directly</li>
              </ul>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/20">
              <Zap className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
                2. Select AI Model
              </h3>
              <p className="mb-2 text-gray-600 dark:text-gray-400">
                Choose the model that fits your needs:
              </p>
              <ul className="list-inside list-disc space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li>
                  <strong>Transformers.js:</strong> Higher accuracy, slower
                  processing (~15-30s)
                </li>
                <li>
                  <strong>LiteRT:</strong> Faster processing, good accuracy (~5-15s)
                </li>
              </ul>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20">
              <Download className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
                3. Review & Download
              </h3>
              <p className="mb-2 text-gray-600 dark:text-gray-400">
                After processing completes:
              </p>
              <ul className="list-inside list-disc space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li>Compare original and processed images side-by-side</li>
                <li>Use zoom controls to inspect details</li>
                <li>Check quality metrics and confidence scores</li>
                <li>Click "Download" to save the processed image</li>
              </ul>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/20">
              <Edit className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
                4. Manual Touch-Up (Optional)
              </h3>
              <p className="mb-2 text-gray-600 dark:text-gray-400">
                Fine-tune the results manually:
              </p>
              <ul className="list-inside list-disc space-y-1 text-sm text-gray-600 dark:text-gray-400">
                <li>Click "Edit" to open the canvas editor</li>
                <li>Use brush tool to paint over remaining artifacts</li>
                <li>Adjust brush size with the slider</li>
                <li>Use undo/redo if needed</li>
                <li>Save your edited image</li>
              </ul>
            </div>
          </div>

          {/* Tips */}
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-900/20">
            <h3 className="mb-2 font-semibold text-blue-900 dark:text-blue-100">
              💡 Pro Tips
            </h3>
            <ul className="list-inside list-disc space-y-1 text-sm text-blue-800 dark:text-blue-200">
              <li>For best results, use high-resolution images</li>
              <li>Try both models if one doesn't give good results</li>
              <li>Use batch processing for multiple images</li>
              <li>All processing happens in your browser - your images never leave your device</li>
            </ul>
          </div>

          {/* Keyboard Shortcuts */}
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-800">
            <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
              ⌨️ Keyboard Shortcuts
            </h3>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex justify-between">
                <span>Paste image</span>
                <kbd className="rounded bg-gray-200 px-2 py-1 dark:bg-gray-700">
                  Ctrl/Cmd + V
                </kbd>
              </div>
              <div className="flex justify-between">
                <span>Undo (in editor)</span>
                <kbd className="rounded bg-gray-200 px-2 py-1 dark:bg-gray-700">
                  Ctrl/Cmd + Z
                </kbd>
              </div>
              <div className="flex justify-between">
                <span>Redo (in editor)</span>
                <kbd className="rounded bg-gray-200 px-2 py-1 dark:bg-gray-700">
                  Ctrl/Cmd + Shift + Z
                </kbd>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 p-6 dark:border-gray-800">
          <button
            onClick={onClose}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700"
          >
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
}
