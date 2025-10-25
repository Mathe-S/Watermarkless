"use client";

import { useEffect, useState } from "react";
import { TrendingUp, Clock, CheckCircle, XCircle, Download } from "lucide-react";
import { analytics, UsageStats } from "@/lib/analytics";

export default function AnalyticsDashboard() {
  const [stats, setStats] = useState<UsageStats | null>(null);

  useEffect(() => {
    setStats(analytics.getStats());
  }, []);

  const exportData = () => {
    const data = analytics.exportMetrics();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "watermarkless-analytics.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  if (!stats) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="animate-pulse">
          <div className="h-4 w-32 rounded bg-gray-200 dark:bg-gray-700"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Usage Analytics
        </h2>
        <button
          onClick={exportData}
          className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          <Download className="h-4 w-4" />
          Export Data
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="mb-2 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Total Processed
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.totalProcessed}
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="mb-2 flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Success Rate
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.successRate.toFixed(1)}%
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="mb-2 flex items-center gap-2">
            <Clock className="h-5 w-5 text-purple-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Avg. Processing Time
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.averageProcessingTime.toFixed(1)}s
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="mb-2 flex items-center gap-2">
            <XCircle className="h-5 w-5 text-red-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Total Errors
            </span>
          </div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.totalErrors}
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">
          Most Used Model
        </h3>
        <div className="flex items-center gap-4">
          <div className="flex-1 rounded-full bg-gray-200 dark:bg-gray-700">
            <div
              className="h-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all"
              style={{ width: "100%" }}
            ></div>
          </div>
          <span className="font-medium text-gray-900 dark:text-white">
            {stats.mostUsedModel}
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-800 dark:bg-blue-900/20">
        <p className="text-sm text-blue-800 dark:text-blue-200">
          <strong>Privacy Note:</strong> All analytics are stored locally on your
          device. No data is sent to external servers.
        </p>
      </div>
    </div>
  );
}
