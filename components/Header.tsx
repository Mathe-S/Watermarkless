"use client";

import { Sparkles } from "lucide-react";

export default function Header() {
  return (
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
          <div className="hidden text-sm text-gray-600 dark:text-gray-400 sm:block">
            Client-side • Privacy First • No Server
          </div>
        </div>
      </div>
    </header>
  );
}
