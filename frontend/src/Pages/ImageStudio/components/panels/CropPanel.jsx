import React from "react";
import { Move, Maximize2 } from "lucide-react";

const ASPECT_OPTIONS = ["free", "1:1", "16:9", "4:3", "9:16"];

const CROP_FIELDS = [
  { field: "cropLeft", label: "Left (X)" },
  { field: "cropTop", label: "Top (Y)" },
  { field: "cropWidth", label: "Width" },
  { field: "cropHeight", label: "Height" },
];

export default function CropPanel({ formState, dispatch, cropCanvas }) {
  const { aspectRatio, applyAspectPreset, handleResetCrop, toggleCropActive } = cropCanvas;

  return (
    <div className="space-y-4">
      <div className="p-3 bg-indigo-950/30 border border-indigo-800/40 rounded-2xl space-y-1">
        <p className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
          <Move className="w-3.5 h-3.5 text-indigo-400" />
          <span>Interactive Canvas Crop</span>
        </p>
        <p className="text-[11px] text-slate-400">
          Drag anywhere on the image canvas to create a box, move the center, or drag any of the 8 handles to resize.
        </p>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-400 mb-2">
          Aspect Ratio Presets
        </label>
        <div className="grid grid-cols-5 gap-1.5">
          {ASPECT_OPTIONS.map((ratio) => (
            <button
              key={ratio}
              type="button"
              onClick={() => applyAspectPreset(ratio)}
              className={`py-1.5 px-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer text-center uppercase ${
                aspectRatio === ratio
                  ? "bg-indigo-600 border-indigo-500 text-white"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {ratio}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={handleResetCrop}
          className="flex-1 py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Select Full Image</span>
        </button>
        <button
          type="button"
          onClick={toggleCropActive}
          className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
            formState.cropActive
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
              : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
          }`}
        >
          {formState.cropActive ? "Crop Active" : "Crop Disabled"}
        </button>
      </div>

      {formState.cropActive && (
        <div className="grid grid-cols-4 gap-2 pt-1">
          {CROP_FIELDS.map(({ field, label }) => (
            <div key={field} className="p-2 bg-slate-950 rounded-xl border border-slate-800">
              <span className="block text-[10px] text-slate-500 font-semibold uppercase">
                {label}
              </span>
              <input
                type="number"
                value={formState[field]}
                onChange={(e) =>
                  dispatch({
                    type: "SET_FIELD",
                    field,
                    value: e.target.value,
                  })
                }
                className="w-full bg-transparent text-xs font-bold text-white outline-none"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
