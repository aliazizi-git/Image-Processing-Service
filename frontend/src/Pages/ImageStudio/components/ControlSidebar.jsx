import React from "react";
import {
  Sliders,
  Crop,
  RotateCw,
  Palette,
  Type,
  FileCheck,
  Sparkles,
} from "lucide-react";
import CropPanel from "./panels/CropPanel";
import TransformAndFiltersPanel from "./panels/TransformAndFiltersPanel";
import OutputSettingsPanel from "./panels/OutputSettingsPanel";

const STUDIO_TABS = [
  { id: "crop", label: "Visual Crop", icon: Crop },
  { id: "transform", label: "Rotate & Flip", icon: RotateCw },
  { id: "filters", label: "Filters", icon: Palette },
  { id: "watermark", label: "Watermark", icon: Type },
  { id: "resize", label: "Resize & Fit", icon: Sliders },
  { id: "format", label: "Format & Quality", icon: FileCheck },
];

export default function ControlSidebar({
  activeTab,
  setActiveTab,
  formState,
  dispatch,
  selectedImage,
  cropCanvas,
  processing,
  onApplyTransform,
}) {
  return (
    <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 flex flex-col justify-between shadow-xl">
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-black text-white tracking-tight flex items-center gap-2">
            <span>Transformation Studio</span>
            <Sparkles className="w-4 h-4 text-indigo-400" />
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Interact with the canvas or configure options below for instant live preview.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-950 rounded-2xl border border-slate-800">
          {STUDIO_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 py-2 px-1 text-[11px] font-bold rounded-xl transition-all cursor-pointer ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-4 min-h-[260px]">
          {activeTab === "crop" && (
            <CropPanel
              formState={formState}
              dispatch={dispatch}
              cropCanvas={cropCanvas}
            />
          )}

          {(activeTab === "transform" || activeTab === "filters") && (
            <TransformAndFiltersPanel
              activeTab={activeTab}
              formState={formState}
              dispatch={dispatch}
            />
          )}

          {(activeTab === "watermark" ||
            activeTab === "resize" ||
            activeTab === "format") && (
            <OutputSettingsPanel
              activeTab={activeTab}
              formState={formState}
              dispatch={dispatch}
              selectedImage={selectedImage}
            />
          )}
        </div>
      </div>

      <button
        type="button"
        disabled={processing}
        onClick={onApplyTransform}
        className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white font-bold text-sm shadow-xl shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:bg-indigo-900"
      >
        {processing ? (
          <span className="animate-pulse">Processing via Sharp...</span>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            <span>Process & Save Transformation</span>
          </>
        )}
      </button>
    </div>
  );
}
