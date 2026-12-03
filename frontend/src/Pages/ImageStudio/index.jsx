import React, { useState, useReducer } from "react";
import { useParams } from "react-router-dom";
import {
  initialFormState,
  transformReducer,
  hasActiveTransformChanges,
  getLivePreviewStyle,
} from "./studioReducer";
import useImageStudio from "./hooks/useImageStudio";
import useCanvasCrop from "./hooks/useCanvasCrop";
import StudioHeader from "./components/StudioHeader";
import ControlSidebar from "./components/ControlSidebar";
import CanvasPreview from "./components/CanvasPreview";
import VersionHistory from "./components/VersionHistory";

export default function ImageStudio() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("crop");
  const [isComparing, setIsComparing] = useState(false);

  const [formState, dispatch] = useReducer(transformReducer, initialFormState);

  const {
    baseUrl,
    selectedImage,
    loading,
    processing,
    activePreviewUrl,
    setActivePreviewUrl,
    handleApplyTransform,
    handleDownload,
  } = useImageStudio({ id, formState, dispatch });

  const cropCanvas = useCanvasCrop({
    selectedImage,
    formState,
    dispatch,
  });

  const handleResetEdits = () => {
    dispatch({ type: "RESET" });
    cropCanvas.setAspectRatio("free");
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center justify-center text-slate-400">
        <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-3" />
        <span className="text-xs font-semibold">Loading studio canvas...</span>
      </div>
    );
  }

  const hasLiveChanges = hasActiveTransformChanges(formState);
  const previewStyle = getLivePreviewStyle(formState, isComparing, activeTab);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <StudioHeader
        hasLiveChanges={hasLiveChanges}
        onReset={handleResetEdits}
        onCompareStart={() => setIsComparing(true)}
        onCompareEnd={() => setIsComparing(false)}
        onDownload={handleDownload}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <ControlSidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          formState={formState}
          dispatch={dispatch}
          selectedImage={selectedImage}
          cropCanvas={cropCanvas}
          processing={processing}
          onApplyTransform={async () => {
            const success = await handleApplyTransform();
            if (success) {
              cropCanvas.setAspectRatio("free");
            }
          }}
        />

        <div className="lg:col-span-7 space-y-6">
          <CanvasPreview
            selectedImage={selectedImage}
            activePreviewUrl={activePreviewUrl}
            activeTab={activeTab}
            isComparing={isComparing}
            hasLiveChanges={hasLiveChanges}
            previewStyle={previewStyle}
            formState={formState}
            cropCanvas={cropCanvas}
          />

          <VersionHistory
            selectedImage={selectedImage}
            baseUrl={baseUrl}
            activePreviewUrl={activePreviewUrl}
            onSelectPreview={setActivePreviewUrl}
          />
        </div>
      </div>
    </div>
  );
}
