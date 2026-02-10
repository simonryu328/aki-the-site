"use client";

interface IconPlaceholderProps {
  label?: string;
  size?: "small" | "medium" | "large";
}

export default function IconPlaceholder({ label, size = "medium" }: IconPlaceholderProps) {
  const sizeClasses = {
    small: "w-12 h-12",
    medium: "w-16 h-16",
    large: "w-24 h-24",
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`${sizeClasses[size]} border-2 border-dashed border-cream/30 rounded flex items-center justify-center bg-black paper-texture`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-cream-muted"
        >
          <path
            d="M12 2L2 7L12 12L22 7L12 2Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 17L12 22L22 17"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 12L12 17L22 12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {label && (
        <span className="text-xs text-cream-muted text-center max-w-[80px] font-sans">{label}</span>
      )}
    </div>
  );
}
