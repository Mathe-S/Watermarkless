"use client";

import { useState } from "react";
import { Sparkles, Settings, Layers, HelpCircle, BarChart } from "lucide-react";
import SettingsPanel from "./SettingsPanel";
import BatchProcessor from "./BatchProcessor";
import HelpPanel from "./HelpPanel";
import AnalyticsDashboard from "./AnalyticsDashboard";

export default function Header() {
  const [showSettings, setShowSettings] = useState(false);
  const [showBatch, setShowBatch] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);

  return (
    <>
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/80">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Watermarkless
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  AI-Powered Watermark Removal
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowHelp(true)}
                className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                title="Help"
              >
                <HelpCircle className="h-4 w-4" />
                <span className="hidden md:inline">Help</span>
              </button>
              <button
                onClick={() => setShowAnalytics(true)}
                className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                title="Analytics"
              >
                <BarChart className="h-4 w-4" />
                <span className="hidden md:inline">Stats</span>
              </button>
              <button
                onClick={() => setShowBatch(true)}
                className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                title="Batch Process"
              >
                <Layers className="h-4 w-4" />
                <span className="hidden md:inline">Batch</span>
              </button>
              <button
                onClick={() => setShowSettings(true)}
                className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                title="Settings"
              >
                <Settings className="h-4 w-4" />
                <span className="hidden md:inline">Settings</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}
      {showBatch && <BatchProcessor onClose={() => setShowBatch(false)} />}
      {showHelp && <HelpPanel onClose={() => setShowHelp(false)} />}
      {showAnalytics && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-4xl rounded-xl bg-white p-6 dark:bg-gray-900">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Analytics</h2>
              <button
                onClick={() => setShowAnalytics(false)}
                className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                ✕
              </button>
            </div>
            <AnalyticsDashboard />
          </div>
        </div>
      )}
    </>
  );
}
