import React from "react";
import { RotateCcw, RotateCw, FlipVertical, FlipHorizontal, Check } from "lucide-react";

const ROTATION_PRESETS = [0, 90, 180, 270];

export default function TransformAndFiltersPanel({ activeTab, formState, dispatch }) {
  if (activeTab === "transform") {
    const flipActions = [
      { field: "flip", label: "Flip Vertical", icon: FlipVertical },
      { field: "mirror", label: "Mirror (Flop)", icon: FlipHorizontal },
    ];

    return (
      <div className="space-y-5">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-slate-400">
              Quick Rotation Presets
            </label>
            <span className="text-xs font-bold text-indigo-400">
              {formState.rotate || 0}&deg;
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {ROTATION_PRESETS.map((deg) => (
              <button
                key={deg}
                type="button"
                onClick={() => dispatch({ type: "SET_FIELD", field: "rotate", value: deg })}
                className={`py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  formState.rotate === deg
                    ? "bg-indigo-600 border-indigo-500 text-white shadow-md shadow-indigo-600/30"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {deg}&deg;
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              dispatch({
                type: "SET_FIELD",
                field: "rotate",
                value: ((formState.rotate || 0) - 90 + 360) % 360,
              })
            }
            className="flex-1 py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>-90&deg; CCW</span>
          </button>
          <button
            type="button"
            onClick={() =>
              dispatch({
                type: "SET_FIELD",
                field: "rotate",
                value: ((formState.rotate || 0) + 90) % 360,
              })
            }
            className="flex-1 py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>+90&deg; CW</span>
          </button>
        </div>

        <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-400">Fine Rotation Angle</span>
            <span className="font-bold text-white">{formState.rotate || 0}&deg;</span>
          </div>
          <input
            type="range"
            min="-180"
            max="180"
            step="5"
            value={formState.rotate || 0}
            onChange={(e) =>
              dispatch({
                type: "SET_FIELD",
                field: "rotate",
                value: Number(e.target.value),
              })
            }
            className="w-full accent-indigo-600 cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          {flipActions.map(({ field, label, icon: Icon }) => (
            <button
              key={field}
              type="button"
              onClick={() => dispatch({ type: "TOGGLE_FIELD", field })}
              className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-all cursor-pointer ${
                formState[field]
                  ? "bg-indigo-600/20 border-indigo-500 text-indigo-300 shadow-sm"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (activeTab === "filters") {
    const toggleFilters = [
      { field: "grayscale", label: "Grayscale" },
      { field: "sharpen", label: "Sharpen" },
    ];

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {toggleFilters.map(({ field, label }) => (
            <button
              key={field}
              type="button"
              onClick={() => dispatch({ type: "TOGGLE_FIELD", field })}
              className={`p-3 rounded-xl border flex items-center justify-between text-xs font-semibold transition-all cursor-pointer ${
                formState[field]
                  ? "bg-indigo-600/20 border-indigo-500 text-indigo-300"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              <span>{label}</span>
              {formState[field] && <Check className="w-3.5 h-3.5 text-indigo-400" />}
            </button>
          ))}
        </div>

        <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-400">Blur Radius</span>
            <span className="font-bold text-white">{formState.blur} px</span>
          </div>
          <input
            type="range"
            min="0"
            max="15"
            step="0.5"
            value={formState.blur}
            onChange={(e) =>
              dispatch({
                type: "SET_FIELD",
                field: "blur",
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
