"use client";

import { useRef, useState, useEffect } from "react";
import { X, Undo, Redo, Download, Eraser, Paintbrush } from "lucide-react";
import { useAppStore } from "@/lib/store";

interface ImageEditorProps {
  onClose: () => void;
}

export default function ImageEditor({ onClose }: ImageEditorProps) {
  const { processedImage, setProcessedImage } = useAppStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<"brush" | "eraser">("brush");
  const [brushSize, setBrushSize] = useState(20);
  const [history, setHistory] = useState<ImageData[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  useEffect(() => {
    if (processedImage && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        saveToHistory();
      };
      img.src = processedImage.url;
    }
  }, [processedImage]);

  const saveToHistory = () => {
    if (!canvasRef.current) return;
    const imageData = canvasRef.current
      .getContext("2d")
      ?.getImageData(0, 0, canvasRef.current.width, canvasRef.current.height);
    if (imageData) {
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(imageData);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    }
  };

  const undo = () => {
    if (historyIndex > 0 && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.putImageData(history[historyIndex - 1], 0, 0);
        setHistoryIndex(historyIndex - 1);
      }
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1 && canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        ctx.putImageData(history[historyIndex + 1], 0, 0);
        setHistoryIndex(historyIndex + 1);
      }
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      saveToHistory();
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing && e.type !== "mousedown") return;
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;

    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = "#000000";
    }

    if (e.type === "mousedown") {
      ctx.beginPath();
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const saveEdited = () => {
    if (!canvasRef.current || !processedImage) return;

    canvasRef.current.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], "edited-image.png", {
          type: "image/png",
        });
        const url = URL.createObjectURL(blob);

        setProcessedImage({
          ...processedImage,
          file,
          url,
          size: blob.size,
        });
        onClose();
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-6xl rounded-xl bg-white dark:bg-gray-900">
        <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-800">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Image Editor
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-4">
          {/* Toolbar */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <button
              onClick={() => setTool("brush")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 ${
                tool === "brush"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 dark:bg-gray-800"
              }`}
            >
              <Paintbrush className="h-4 w-4" />
              Brush
            </button>
            <button
              onClick={() => setTool("eraser")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 ${
                tool === "eraser"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 dark:bg-gray-800"
              }`}
            >
              <Eraser className="h-4 w-4" />
              Eraser
            </button>

            <div className="mx-4 h-8 w-px bg-gray-300 dark:bg-gray-700" />

            <button
              onClick={undo}
              disabled={historyIndex <= 0}
              className="rounded-lg p-2 hover:bg-gray-100 disabled:opacity-50 dark:hover:bg-gray-800"
            >
              <Undo className="h-4 w-4" />
            </button>
            <button
              onClick={redo}
              disabled={historyIndex >= history.length - 1}
              className="rounded-lg p-2 hover:bg-gray-100 disabled:opacity-50 dark:hover:bg-gray-800"
            >
              <Redo className="h-4 w-4" />
            </button>

            <div className="mx-4 h-8 w-px bg-gray-300 dark:bg-gray-700" />

            <label className="flex items-center gap-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Size:
              </span>
              <input
                type="range"
                min="5"
                max="50"
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-32"
              />
              <span className="text-sm text-gray-900 dark:text-white">
                {brushSize}px
              </span>
            </label>

            <div className="ml-auto flex gap-2">
              <button
                onClick={saveEdited}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                <Download className="h-4 w-4" />
                Save Changes
              </button>
            </div>
          </div>

          {/* Canvas */}
          <div className="overflow-auto rounded-lg border border-gray-200 dark:border-gray-700">
            <canvas
              ref={canvasRef}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              className="max-w-full cursor-crosshair"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
