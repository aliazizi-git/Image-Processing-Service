import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Undo2, Eye, Download } from "lucide-react";

export default function StudioHeader({
  hasLiveChanges,
  onReset,
  onCompareStart,
  onCompareEnd,
  onDownload,
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Gallery</span>
      </Link>
      <div className="flex items-center gap-2">
        {hasLiveChanges && (
          <button
            type="button"
            onClick={onReset}
            className="px-3 py-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Undo2 className="w-3.5 h-3.5" />
            <span>Reset Edits</span>
          </button>
        )}
        <button
          type="button"
          onMouseDown={onCompareStart}
          onMouseUp={onCompareEnd}
          onMouseLeave={onCompareEnd}
          onTouchStart={onCompareStart}
          onTouchEnd={onCompareEnd}
          className="px-3 py-1.5 rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer select-none"
          title="Hold to see original"
        >
          <Eye className="w-3.5 h-3.5 text-indigo-400" />
          <span>Hold to Compare</span>
        </button>
        <button
          type="button"
          onClick={onDownload}
          className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download</span>
        </button>
      </div>
    </div>
  );
}
