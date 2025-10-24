"use client";

import { useCallback, useRef, useState, useEffect } from "react";
import { Upload, Camera, Clipboard, Image as ImageIcon } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { ImageData } from "@/types";

export default function ImageUpload() {
  const { setUploadedImage, setError } = useAppStore();
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showCamera, setShowCamera] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const validateAndProcessImage = useCallback(
    async (file: File): Promise<void> => {
      const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
      const maxSize = 50 * 1024 * 1024; // 50MB

      if (!validTypes.includes(file.type)) {
        setError("Invalid file type. Please upload JPEG, PNG, WebP, or GIF.");
        return;
      }

      if (file.size > maxSize) {
        setError("File too large. Maximum size is 50MB.");
        return;
      }

      const img = new Image();
      const url = URL.createObjectURL(file);

      img.onload = () => {
        const imageData: ImageData = {
          file,
          url,
          width: img.width,
          height: img.height,
          format: file.type.split("/")[1],
          size: file.size,
        };
        setUploadedImage(imageData);
        setError(null);
      };

      img.onerror = () => {
        setError("Failed to load image. The file may be corrupted.");
        URL.revokeObjectURL(url);
      };

      img.src = url;
    },
    [setUploadedImage, setError]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        validateAndProcessImage(file);
      }
    },
    [validateAndProcessImage]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        validateAndProcessImage(file);
      }
    },
    [validateAndProcessImage]
  );

  const handlePaste = useCallback(
    async (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (const item of Array.from(items)) {
        if (item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            validateAndProcessImage(file);
          }
        }
      }
    },
    [validateAndProcessImage]
  );

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      setStream(mediaStream);
      setShowCamera(true);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError("Failed to access camera. Please check permissions.");
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;

    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(videoRef.current, 0, 0);

    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], "camera-capture.jpg", {
          type: "image/jpeg",
        });
        validateAndProcessImage(file);
        stopCamera();
      }
    }, "image/jpeg");
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setShowCamera(false);
  };

  useEffect(() => {
    document.addEventListener("paste", handlePaste);
    return () => {
      document.removeEventListener("paste", handlePaste);
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [handlePaste, stream]);

  if (showCamera) {
    return (
      <div className="rounded-xl border-2 border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Camera Capture
          </h3>
          <button
            onClick={stopCamera}
            className="text-sm text-red-600 hover:text-red-700 dark:text-red-400"
          >
            Cancel
          </button>
        </div>
        <div className="mb-4">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full rounded-lg"
          />
        </div>
        <button
          onClick={capturePhoto}
          className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700"
        >
          Capture Photo
        </button>
      </div>
    );
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      className={`rounded-xl border-2 border-dashed p-12 text-center transition-all ${
        isDragging
          ? "border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-900/20"
          : "border-gray-300 hover:border-gray-400 dark:border-gray-700 dark:hover:border-gray-600"
      }`}
    >
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
        <ImageIcon className="h-10 w-10" />
      </div>

      <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
        Upload Your Image
      </h3>
      <p className="mb-6 text-gray-600 dark:text-gray-400">
        Drag and drop, paste, or choose from the options below
      </p>

      <div className="grid gap-3 sm:grid-cols-3">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
        >
          <Upload className="h-5 w-5" />
          Choose File
        </button>

        <button
          onClick={startCamera}
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
        >
          <Camera className="h-5 w-5" />
          Camera
        </button>

        <button
          className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
          onClick={() => {
            navigator.clipboard.read().then((items) => {
              items.forEach((item) => {
                item.types.forEach((type) => {
                  if (type.startsWith("image/")) {
                    item.getType(type).then((blob) => {
                      const file = new File([blob], "pasted-image.png", {
                        type,
                      });
                      validateAndProcessImage(file);
                    });
                  }
                });
              });
            }).catch(() => {
              setError("Please use Ctrl/Cmd+V to paste images");
            });
          }}
        >
          <Clipboard className="h-5 w-5" />
          Paste
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="hidden"
      />

      <p className="mt-6 text-xs text-gray-500 dark:text-gray-400">
        Supported formats: JPEG, PNG, WebP, GIF • Max size: 50MB
      </p>
    </div>
  );
}
