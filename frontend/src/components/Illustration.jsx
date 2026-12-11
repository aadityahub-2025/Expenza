import { useState } from "react";

const illustrations = import.meta.glob("../assets/images/*.png", {
  eager: true,
  query: "?url",
  import: "default",
});

const dimensions = {
  "login-hero": [1600, 1200],
  "register-hero": [1600, 1200],
  "empty-transactions": [800, 600],
  "empty-budget": [800, 600],
  "empty-insights": [800, 600],
  "chatbot-avatar": [256, 256],
  "prediction-banner": [1600, 600],
  "logo": [512, 512],
  "og-cover": [1200, 630],
};

const fallbackPaths = {
  "chatbot-avatar": "M64 16h128a48 48 0 0 1 48 48v96a48 48 0 0 1-48 48H64a48 48 0 0 1-48-48V64a48 48 0 0 1 48-48Z",
  "logo": "M32 32h192v192H32z",
  default: "M32 160 96 96l48 48 64-80 64 96",
};

export default function Illustration({
  name,
  alt,
  className = "",
  loading = "lazy",
  publicFile = false,
}) {
  const [failed, setFailed] = useState(false);
  const [width, height] = dimensions[name] || [800, 600];
  const source = publicFile
    ? `/${name}.png`
    : illustrations[`../assets/images/${name}.png`];

  if (!source || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-950 dark:to-purple-950 ${className}`}
        style={{ aspectRatio: `${width}/${height}` }}
      >
        <svg
          viewBox="0 0 256 256"
          width={Math.min(width, 256)}
          height={Math.min(height, 256)}
          aria-hidden="true"
          className="w-2/3 h-2/3"
        >
          <rect width="256" height="256" rx="48" fill="#4f46e5" opacity=".12" />
          <path
            d={fallbackPaths[name] || fallbackPaths.default}
            fill={name === "logo" ? "#4f46e5" : "none"}
            stroke="#8b5cf6"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="92" cy="112" r="10" fill="#10b981" />
          <circle cx="164" cy="112" r="10" fill="#10b981" />
          <path d="M96 146c18 18 46 18 64 0" fill="none" stroke="#10b981" strokeWidth="10" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={source}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
