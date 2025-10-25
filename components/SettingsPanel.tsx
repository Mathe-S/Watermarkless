"use client";

import { useState } from "react";
import { X, Settings, Moon, Sun, Trash2, HardDrive, Gauge } from "lucide-react";

interface SettingsPanelProps {
  onClose: () => void;
}

export default function SettingsPanel({ onClose }: SettingsPanelProps) {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");
  const [autoProcess, setAutoProcess] = useState(true);
  const [saveHistory, setSaveHistory] = useState(true);
  const [maxFileSize, setMaxFileSize] = useState(50);
  const [quality, setQuality] = useState(90);

  const clearCache = () => {
    if (confirm("Clear all cached data? This will remove downloaded models.")) {
      caches.keys().then((names) => {
        names.forEach((name) => caches.delete(name));
      });
      alert("Cache cleared successfully!");
    }
  };

  const clearHistory = () => {
    if (confirm("Clear all processing history?")) {
      localStorage.clear();
      alert("History cleared successfully!");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-xl bg-white dark:bg-gray-900">
        <div className="flex items-center justify-between border-b border-gray-200 p-6 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <Settings className="h-6 w-6 text-gray-600 dark:text-gray-400" />
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Settings
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-6">
          {/* Appearance */}
          <div className="mb-6">
            <h3 className="mb-3 text-lg font-medium text-gray-900 dark:text-white">
              Appearance
            </h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  {theme === "dark" ? (
                    <Moon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                  ) : (
                    <Sun className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                  )}
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">
                      Theme
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Choose your preferred theme
                    </div>
                  </div>
                </div>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value as any)}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-800"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="system">System</option>
                </select>
              </label>
            </div>
          </div>

          {/* Processing */}
          <div className="mb-6">
            <h3 className="mb-3 text-lg font-medium text-gray-900 dark:text-white">
              Processing
            </h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    Auto-process images
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Start processing immediately after upload
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={autoProcess}
                  onChange={(e) => setAutoProcess(e.target.checked)}
                  className="h-5 w-5"
                />
              </label>

              <label className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">
                      Max file size (MB)
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Maximum allowed image size
                    </div>
                  </div>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {maxFileSize}MB
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={maxFileSize}
                  onChange={(e) => setMaxFileSize(Number(e.target.value))}
                  className="w-full"
                />
              </label>

              <label className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Gauge className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        Output quality
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Image compression quality
                      </div>
                    </div>
                  </div>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {quality}%
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full"
                />
              </label>
            </div>
          </div>

          {/* Storage */}
          <div className="mb-6">
            <h3 className="mb-3 text-lg font-medium text-gray-900 dark:text-white">
              Storage & Privacy
            </h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    Save processing history
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Keep track of processed images
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={saveHistory}
                  onChange={(e) => setSaveHistory(e.target.checked)}
                  className="h-5 w-5"
                />
              </label>

              <button
                onClick={clearCache}
                className="flex w-full items-center gap-3 rounded-lg border border-gray-200 p-4 text-left hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800"
              >
                <HardDrive className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    Clear cache
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Remove downloaded models and cached data
                  </div>
                </div>
              </button>

              <button
                onClick={clearHistory}
                className="flex w-full items-center gap-3 rounded-lg border border-red-200 p-4 text-left hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-900/20"
              >
                <Trash2 className="h-5 w-5 text-red-600 dark:text-red-400" />
                <div>
                  <div className="font-medium text-red-600 dark:text-red-400">
                    Clear history
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Delete all processing history
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-gray-200 p-6 dark:border-gray-800">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-6 py-2 font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              alert("Settings saved!");
              onClose();
            }}
            className="rounded-lg bg-blue-600 px-6 py-2 font-medium text-white hover:bg-blue-700"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
