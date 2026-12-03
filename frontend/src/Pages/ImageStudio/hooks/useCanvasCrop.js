import { useState, useRef, useEffect, useCallback } from "react";

const ASPECT_RATIOS = {
  "1:1": 1,
  "16:9": 16 / 9,
  "4:3": 4 / 3,
  "9:16": 9 / 16,
  "3:2": 3 / 2,
};

export default function useCanvasCrop({ selectedImage, formState, dispatch }) {
  const imgRef = useRef(null);
  const overlayRef = useRef(null);

  const [aspectRatio, setAspectRatio] = useState("free");
  const [imgDimensions, setImgDimensions] = useState({
    naturalWidth: 1,
    naturalHeight: 1,
    clientWidth: 1,
    clientHeight: 1,
  });

  const updateDimensions = useCallback(() => {
    if (!imgRef.current) return;
    setImgDimensions({
      naturalWidth: imgRef.current.naturalWidth || selectedImage?.width || 1,
      naturalHeight: imgRef.current.naturalHeight || selectedImage?.height || 1,
      clientWidth: imgRef.current.clientWidth || 1,
      clientHeight: imgRef.current.clientHeight || 1,
    });
  }, [selectedImage]);

  useEffect(() => {
    window.addEventListener("resize", updateDimensions);
    let observer;
    if (typeof ResizeObserver !== "undefined" && imgRef.current) {
      observer = new ResizeObserver(updateDimensions);
      observer.observe(imgRef.current);
    }
    return () => {
      window.removeEventListener("resize", updateDimensions);
      if (observer) observer.disconnect();
    };
  }, [updateDimensions]);

  const initDefaultCrop = useCallback(
    (nw, nh) => {
      const defaultW = Math.round(nw * 0.8);
      const defaultH = Math.round(nh * 0.8);
      dispatch({
        type: "SET_MULTIPLE",
        payload: {
          cropActive: true,
          cropLeft: Math.round((nw - defaultW) / 2),
          cropTop: Math.round((nh - defaultH) / 2),
          cropWidth: defaultW,
          cropHeight: defaultH,
        },
      });
    },
    [dispatch]
  );

  const handleImageLoaded = () => {
    updateDimensions();
    const nw = imgRef.current?.naturalWidth || selectedImage?.width || 800;
    const nh = imgRef.current?.naturalHeight || selectedImage?.height || 600;
    const outOfBounds =
      Number(formState.cropLeft) + Number(formState.cropWidth) > nw ||
      Number(formState.cropTop) + Number(formState.cropHeight) > nh;

    if (!formState.cropWidth || !formState.cropHeight || outOfBounds) {
      initDefaultCrop(nw, nh);
    }
  };

  const applyAspectPreset = (ratio) => {
    setAspectRatio(ratio);
    const nw = imgDimensions.naturalWidth || 800;
    const nh = imgDimensions.naturalHeight || 600;
    const ratioVal = ASPECT_RATIOS[ratio] || null;

    let w = nw * 0.8;
    let h = nh * 0.8;

    if (ratioVal) {
      if (nw / nh > ratioVal) {
        h = nh * 0.8;
        w = h * ratioVal;
      } else {
        w = nw * 0.8;
        h = w / ratioVal;
      }
    }

    dispatch({
      type: "SET_MULTIPLE",
      payload: {
        cropActive: true,
        cropLeft: Math.max(0, Math.round((nw - w) / 2)),
        cropTop: Math.max(0, Math.round((nh - h) / 2)),
        cropWidth: Math.round(w),
        cropHeight: Math.round(h),
      },
    });
  };

  const handleResetCrop = () => {
    const nw = imgDimensions.naturalWidth || selectedImage?.width || 800;
    const nh = imgDimensions.naturalHeight || selectedImage?.height || 600;
    setAspectRatio("free");
    dispatch({
      type: "SET_MULTIPLE",
      payload: {
        cropActive: true,
        cropLeft: 0,
        cropTop: 0,
        cropWidth: nw,
        cropHeight: nh,
      },
    });
  };

  const toggleCropActive = () => {
    if (!formState.cropActive && (!formState.cropWidth || !formState.cropHeight)) {
      const nw = imgDimensions.naturalWidth || selectedImage?.width || 800;
      const nh = imgDimensions.naturalHeight || selectedImage?.height || 600;
      initDefaultCrop(nw, nh);
      return;
    }
    dispatch({ type: "TOGGLE_FIELD", field: "cropActive" });
  };

  const scaleToNatural = {
    x: (imgDimensions.naturalWidth || 1) / (imgDimensions.clientWidth || 1),
    y: (imgDimensions.naturalHeight || 1) / (imgDimensions.clientHeight || 1),
  };

  const scaleToClient = {
    x: (imgDimensions.clientWidth || 1) / (imgDimensions.naturalWidth || 1),
    y: (imgDimensions.clientHeight || 1) / (imgDimensions.naturalHeight || 1),
  };

  const currentClientBox = {
    x: (Number(formState.cropLeft) || 0) * scaleToClient.x,
    y: (Number(formState.cropTop) || 0) * scaleToClient.y,
    w: (Number(formState.cropWidth) || imgDimensions.naturalWidth * 0.8) * scaleToClient.x,
    h: (Number(formState.cropHeight) || imgDimensions.naturalHeight * 0.8) * scaleToClient.y,
  };

  const handleCropPointerDown = (type, e) => {
    if (!overlayRef.current) return;
    e.preventDefault();
    e.stopPropagation();

    const rect = overlayRef.current.getBoundingClientRect();
    const startPointerX = e.clientX;
    const startPointerY = e.clientY;
    const startBox = { ...currentClientBox };
    const clickX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const clickY = Math.max(0, Math.min(rect.height, e.clientY - rect.top));

    const onPointerMove = (moveEvent) => {
      moveEvent.preventDefault();
      const dx = moveEvent.clientX - startPointerX;
      const dy = moveEvent.clientY - startPointerY;

      let newX = startBox.x;
      let newY = startBox.y;
      let newW = startBox.w;
      let newH = startBox.h;

      if (type === "move") {
        newX = Math.max(0, Math.min(rect.width - startBox.w, startBox.x + dx));
        newY = Math.max(0, Math.min(rect.height - startBox.h, startBox.y + dy));
      } else if (type === "new") {
        const curX = Math.max(0, Math.min(rect.width, moveEvent.clientX - rect.left));
        const curY = Math.max(0, Math.min(rect.height, moveEvent.clientY - rect.top));
        newX = Math.min(clickX, curX);
        newY = Math.min(clickY, curY);
        newW = Math.max(10, Math.abs(curX - clickX));
        newH = Math.max(10, Math.abs(curY - clickY));
      } else {
        if (type.includes("e")) {
          newW = Math.max(20, Math.min(rect.width - startBox.x, startBox.w + dx));
        }
        if (type.includes("s")) {
          newH = Math.max(20, Math.min(rect.height - startBox.y, startBox.h + dy));
        }
        if (type.includes("w")) {
          const boundX = Math.max(0, Math.min(startBox.x + startBox.w - 20, startBox.x + dx));
          newW = startBox.x + startBox.w - boundX;
          newX = boundX;
        }
        if (type.includes("n")) {
          const boundY = Math.max(0, Math.min(startBox.y + startBox.h - 20, startBox.y + dy));
          newH = startBox.y + startBox.h - boundY;
          newY = boundY;
        }
      }

      const ratioVal = ASPECT_RATIOS[aspectRatio] || null;
      if (ratioVal && type !== "move") {
        if (type === "new" || type.includes("e") || type.includes("w")) {
          newH = Math.min(rect.height - newY, newW / ratioVal);
        } else {
          newW = Math.min(rect.width - newX, newH * ratioVal);
        }
      }

      dispatch({
        type: "SET_MULTIPLE",
        payload: {
          cropActive: true,
          cropLeft: Math.max(0, Math.min(imgDimensions.naturalWidth - 1, Math.round(newX * scaleToNatural.x))),
          cropTop: Math.max(0, Math.min(imgDimensions.naturalHeight - 1, Math.round(newY * scaleToNatural.y))),
          cropWidth: Math.max(1, Math.min(imgDimensions.naturalWidth, Math.round(newW * scaleToNatural.x))),
          cropHeight: Math.max(1, Math.min(imgDimensions.naturalHeight, Math.round(newH * scaleToNatural.y))),
        },
      });
    };

    const onPointerUp = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  return {
    imgRef,
    overlayRef,
    aspectRatio,
    setAspectRatio,
    imgDimensions,
    currentClientBox,
    handleImageLoaded,
    applyAspectPreset,
    handleResetCrop,
    toggleCropActive,
    handleCropPointerDown,
  };
}
