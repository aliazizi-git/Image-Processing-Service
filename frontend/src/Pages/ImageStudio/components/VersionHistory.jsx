import React from "react";
import { Layers } from "lucide-react";

export default function VersionHistory({
  selectedImage,
  baseUrl,
  activePreviewUrl,
  onSelectPreview,
}) {
  if (!selectedImage?.transformations || selectedImage.transformations.length === 0) {
    return null;
  }

  return (
    <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-emerald-400" />
          <span>Version History ({selectedImage.transformations.length})</span>
        </h3>
        <button
          type="button"
          onClick={() => onSelectPreview(`${baseUrl}/uploads/originals/${selectedImage.fileName}`)}
          className="text-xs text-indigo-400 hover:underline cursor-pointer"
        >
          View Original
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {selectedImage.transformations.map((trans, idx) => {
          const url = `${baseUrl}/uploads/processed/${trans.fileName}`;
          const isCurrent = activePreviewUrl === url;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectPreview(url)}
              className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                isCurrent
                  ? "border-emerald-500 bg-emerald-500/10 text-white shadow-sm"
                  : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-bold">
                <span>v{idx + 1}</span>
                <span className="uppercase text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                  {trans.mimetype?.split("/")[1] || "IMAGE"}
                </span>
              </div>
              <div className="text-[10px] text-slate-400">
                {trans.width}x{trans.height} px
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
