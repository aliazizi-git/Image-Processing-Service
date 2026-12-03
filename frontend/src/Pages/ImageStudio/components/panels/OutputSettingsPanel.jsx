import React from "react";

const FIT_OPTIONS = [
  { value: "cover", label: "Cover (Preserve aspect, crop excess)" },
  { value: "contain", label: "Contain (Preserve aspect, letterboxed)" },
  { value: "fill", label: "Fill (Stretch to dimensions)" },
  { value: "inside", label: "Inside (Never exceed bounds)" },
  { value: "outside", label: "Outside (Encompass bounds)" },
];

const FORMAT_OPTIONS = [
  { value: "", label: "Preserve Original Format" },
  { value: "jpeg", label: "JPEG (Universal, small size)" },
  { value: "png", label: "PNG (Lossless, transparency)" },
  { value: "webp", label: "WebP (Modern web optimized)" },
  { value: "avif", label: "AVIF (Next-gen extreme compression)" },
];

export default function OutputSettingsPanel({
  activeTab,
  formState,
  dispatch,
  selectedImage,
}) {
  if (activeTab === "watermark") {
    return (
      <div className="space-y-3">
        <label className="block text-xs font-semibold text-slate-400">
          Live Watermark Text
        </label>
        <input
          type="text"
          value={formState.watermarkText}
          onChange={(e) =>
            dispatch({
              type: "SET_FIELD",
              field: "watermarkText",
              value: e.target.value,
            })
          }
          placeholder="e.g. PixelForge 2026"
          className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-indigo-500"
        />
        <p className="text-[11px] text-slate-500">
          Updates in real-time over the preview canvas and is permanently composited on export.
        </p>
      </div>
    );
  }

  if (activeTab === "resize") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              Width (px)
            </label>
            <input
              type="number"
              value={formState.width}
              onChange={(e) =>
                dispatch({ type: "SET_FIELD", field: "width", value: e.target.value })
              }
              placeholder={`e.g. ${selectedImage?.width || 800}`}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">
              Height (px)
            </label>
            <input
              type="number"
              value={formState.height}
              onChange={(e) =>
                dispatch({ type: "SET_FIELD", field: "height", value: e.target.value })
              }
              placeholder={`e.g. ${selectedImage?.height || 600}`}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">
            Fit Strategy
          </label>
          <select
            value={formState.fit}
            onChange={(e) =>
              dispatch({ type: "SET_FIELD", field: "fit", value: e.target.value })
            }
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-indigo-500"
          >
            {FIT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    );
  }

  if (activeTab === "format") {
    return (
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">
            Convert File Format
          </label>
          <select
            value={formState.format}
            onChange={(e) =>
              dispatch({ type: "SET_FIELD", field: "format", value: e.target.value })
            }
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white outline-none focus:border-indigo-500"
          >
            {FORMAT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-400">Compression Quality</span>
            <span className="font-bold text-white">{formState.quality}%</span>
          </div>
          <input
            type="range"
            min="20"
            max="100"
            value={formState.quality}
            onChange={(e) =>
              dispatch({
                type: "SET_FIELD",
                field: "quality",
                value: Number(e.target.value),
              })
            }
            className="w-full accent-indigo-600 cursor-pointer"
          />
        </div>
      </div>
    );
  }

  return null;
}
