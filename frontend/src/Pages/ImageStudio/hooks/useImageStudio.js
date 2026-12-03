import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../Services/api";
import useImageStore from "../../../Store/imageStore";
import notify from "../../../Utils/notify";
import { buildTransformPayload } from "../studioReducer";

export default function useImageStudio({ id, formState, dispatch }) {
  const navigate = useNavigate();
  const { selectedImage, setSelectedImage, updateSelectedImage } = useImageStore();

  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [activePreviewUrl, setActivePreviewUrl] = useState(null);

  const baseUrl = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

  const fetchImageDetail = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get(`/images/${id}`);
      const data = res.data.data;
      setSelectedImage(data);

      if (data.transformations && data.transformations.length > 0) {
        const latest = data.transformations[data.transformations.length - 1];
        setActivePreviewUrl(`${baseUrl}/uploads/processed/${latest.fileName}`);
      } else {
        setActivePreviewUrl(`${baseUrl}/uploads/originals/${data.fileName}`);
      }
    } catch (err) {
      notify("error", err.response?.data?.message || "Failed to load image");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  }, [id, baseUrl, navigate, setSelectedImage]);

  useEffect(() => {
    fetchImageDetail();
  }, [fetchImageDetail]);

  const handleApplyTransform = async () => {
    const payload = buildTransformPayload(formState);

    if (Object.keys(payload).length === 0) {
      notify("error", "Please configure at least one transformation option");
      return false;
    }

    try {
      setProcessing(true);
      const res = await api.post(`/images/${id}/transform`, payload);
      const updatedData = res.data.data;
      updateSelectedImage(updatedData.image);

      if (updatedData.url) {
        setActivePreviewUrl(`${baseUrl}${updatedData.url}`);
      }
      dispatch({ type: "RESET" });
      notify("success", "Transformation processed successfully");
      return true;
    } catch (err) {
      notify("error", err.response?.data?.message || "Transformation failed");
      return false;
    } finally {
      setProcessing(false);
    }
  };

  const handleDownload = () => {
    if (!activePreviewUrl) return;
    const link = document.createElement("a");
    link.href = activePreviewUrl;
    link.download = `pixel-forge-${selectedImage?.originalName || "image"}`;
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return {
    baseUrl,
    selectedImage,
    loading,
    processing,
    activePreviewUrl,
    setActivePreviewUrl,
    handleApplyTransform,
    handleDownload,
  };
}
