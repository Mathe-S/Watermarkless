// Temporary icon placeholders until lucide-react is installed
// This file will be replaced once we install lucide-react

interface IconProps {
  className?: string;
}

const createIcon = (name: string) => {
  return function Icon({ className }: IconProps) {
    return (
      <svg
        className={className}
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <title>{name}</title>
        <rect width="24" height="24" rx="4" opacity="0.1" />
      </svg>
    );
  };
};

export const Sparkles = createIcon("Sparkles");
export const Info = createIcon("Info");
export const ChevronDown = createIcon("ChevronDown");
export const Zap = createIcon("Zap");
export const Database = createIcon("Database");
export const Clock = createIcon("Clock");
export const Target = createIcon("Target");
export const Upload = createIcon("Upload");
export const Camera = createIcon("Camera");
export const Clipboard = createIcon("Clipboard");
export const Image = createIcon("Image");
export const Loader2 = createIcon("Loader2");
export const X = createIcon("X");
export const Download = createIcon("Download");
export const RefreshCw = createIcon("RefreshCw");
export const Edit2 = createIcon("Edit2");
export const ZoomIn = createIcon("ZoomIn");
export const ZoomOut = createIcon("ZoomOut");
export const Undo = createIcon("Undo");
export const Redo = createIcon("Redo");
export const Eraser = createIcon("Eraser");
export const Paintbrush = createIcon("Paintbrush");
