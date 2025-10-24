"use client";

import { useState } from "react";
import { ChevronDown, Info, Zap, Database, Clock, Target } from "lucide-react";
import { useAppStore } from "@/lib/store";

export default function ModelSelector() {
  const { selectedModel, setSelectedModel, modelInfo } = useAppStore();
  const [showAdvanced, setShowAdvanced] = useState(false);

  const currentModel = modelInfo.find((m) => m.type === selectedModel);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          AI Model Selection
        </h2>
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          <Info className="h-4 w-4" />
          {showAdvanced ? "Hide" : "Show"} Details
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {modelInfo.map((model) => (
          <button
            key={model.id}
            onClick={() => setSelectedModel(model.type)}
            className={`rounded-lg border-2 p-4 text-left transition-all ${
              selectedModel === model.type
                ? "border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-900/20"
                : "border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600"
            }`}
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="font-medium text-gray-900 dark:text-white">
                {model.name}
              </span>
              {selectedModel === model.type && (
                <span className="rounded-full bg-blue-500 px-2 py-0.5 text-xs text-white">
                  Selected
                </span>
              )}
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {model.description}
            </p>
          </button>
        ))}
      </div>

      {showAdvanced && currentModel && (
        <div className="mt-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
          <h3 className="mb-3 font-medium text-gray-900 dark:text-white">
            Model Specifications
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Size: {currentModel.size}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Speed: {currentModel.speed}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Accuracy: {currentModel.accuracy}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Memory: {currentModel.memory}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
