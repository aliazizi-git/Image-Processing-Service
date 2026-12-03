export const initialFormState = {
  width: "",
  height: "",
  fit: "cover",
  cropActive: false,
  cropLeft: 0,
  cropTop: 0,
  cropWidth: "",
  cropHeight: "",
  rotate: 0,
  flip: false,
  mirror: false,
  grayscale: false,
  blur: 0,
  sharpen: false,
  watermarkText: "",
  format: "",
  quality: 80,
};

export function transformReducer(state, action) {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value };
    case "TOGGLE_FIELD":
      return { ...state, [action.field]: !state[action.field] };
    case "SET_MULTIPLE":
      return { ...state, ...action.payload };
    case "RESET":
      return initialFormState;
    default:
      return state;
  }
}

export function buildTransformPayload(formState) {
  const payload = {};

  if (formState.width) payload.width = Number(formState.width);
  if (formState.height) payload.height = Number(formState.height);
  if (formState.fit && (formState.width || formState.height)) payload.fit = formState.fit;

  if (formState.rotate) payload.rotate = Number(formState.rotate);
  if (formState.flip) payload.flip = true;
  if (formState.mirror) payload.mirror = true;

  if (formState.grayscale) payload.grayscale = true;
  if (formState.blur > 0) payload.blur = Number(formState.blur);
  if (formState.sharpen) payload.sharpen = true;

  if (formState.watermarkText.trim()) payload.watermarkText = formState.watermarkText.trim();

  if (formState.format) payload.format = formState.format;
  if (formState.quality && formState.format) payload.quality = Number(formState.quality);

  if (formState.cropActive && formState.cropWidth && formState.cropHeight) {
    payload.crop = {
      left: Number(formState.cropLeft) || 0,
      top: Number(formState.cropTop) || 0,
      width: Number(formState.cropWidth),
      height: Number(formState.cropHeight),
    };
  }

  return payload;
}

export function hasActiveTransformChanges(formState) {
  return Boolean(
    formState.rotate !== 0 ||
      formState.flip ||
      formState.mirror ||
      formState.grayscale ||
      formState.blur > 0 ||
      formState.sharpen ||
      formState.watermarkText.trim() ||
      formState.width ||
      formState.height ||
      formState.format ||
      (formState.cropActive && formState.cropWidth && formState.cropHeight)
  );
}

export function getLivePreviewStyle(formState, isComparing, activeTab) {
  if (isComparing || activeTab === "crop") {
    return {};
  }

  const filterParts = [
    formState.grayscale ? "grayscale(100%)" : "",
    formState.blur > 0 ? `blur(${Math.min(formState.blur, 10)}px)` : "",
    formState.sharpen ? "contrast(135%) brightness(105%)" : "",
  ].filter(Boolean);

  return {
    transform: `rotate(${formState.rotate || 0}deg) scaleX(${formState.mirror ? -1 : 1}) scaleY(${formState.flip ? -1 : 1})`,
    filter: filterParts.join(" ") || "none",
    transition: "transform 0.25s cubic-bezier(0.4, 0, 0.2, 1), filter 0.25s ease",
  };
}
