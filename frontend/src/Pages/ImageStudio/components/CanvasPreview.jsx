import React from "react";
import CropOverlay from "./CropOverlay";

export default function CanvasPreview({
  selectedImage,
  activePreviewUrl,
  activeTab,
  isComparing,
  hasLiveChanges,
  previewStyle,
  formState,
  cropCanvas,
}) {
  const {
    imgRef,
    overlayRef,
    imgDimensions,
    currentClientBox,
    handleImageLoaded,
    handleCropPointerDown,
  } = cropCanvas;

  const statusLabel = isComparing
    ? "Original Image View"
    : hasLiveChanges
      ? "Live Interactive Preview (Unsaved)"
      : "Rendered Canvas";

  return (
    <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 sm:p-6 shadow-xl flex flex-col items-center justify-center min-h-[460px]">
      <div className="w-full flex items-center justify-between mb-3 px-2">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              hasLiveChanges ? "bg-amber-400 animate-ping" : "bg-emerald-400"
            }`}
          />
          <span className="text-xs font-bold text-white tracking-wide">{statusLabel}</span>
        </div>
        <div className="text-[11px] text-slate-400 font-medium">
          {selectedImage?.width}x{selectedImage?.height} px &bull; {selectedImage?.mimetype}
        </div>
      </div>

      {activePreviewUrl ? (
        <div className="relative w-full max-h-[520px] flex items-center justify-center overflow-hidden rounded-2xl bg-slate-950 p-2 select-none">
          <div ref={overlayRef} className="relative inline-block max-h-[490px] max-w-full">
            <img
              ref={imgRef}
              src={activePreviewUrl}
              alt={selectedImage?.originalName}
              onLoad={handleImageLoaded}
              style={previewStyle}
              className="max-h-[490px] w-auto max-w-full object-contain rounded-xl shadow-2xl pointer-events-none"
            />

            {formState.watermarkText && !isComparing && (
              <div className="absolute bottom-4 right-4 pointer-events-none select-none z-10 px-3 py-1 rounded-lg bg-black/60 backdrop-blur-xs border border-white/20 text-white font-bold text-xs tracking-wider shadow-lg">
                {formState.watermarkText}
              </div>
            )}

            {activeTab === "crop" &&
              formState.cropActive &&
              imgDimensions.clientWidth > 1 && (
                <CropOverlay
                  clientHeight={imgDimensions.clientHeight}
                  currentClientBox={currentClientBox}
                  cropWidth={formState.cropWidth}
                  cropHeight={formState.cropHeight}
                  onPointerDown={handleCropPointerDown}
                />
              )}
          </div>
        </div>
      ) : (
        <div className="text-slate-500 text-xs">No preview available</div>
      )}
    </div>
  );
}
