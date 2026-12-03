import * as yup from "yup";
import { HandleERROR } from "vanta-api";

const transformSchema = yup.object({
  width: yup
    .number()
    .typeError("width must be a number")
    .positive("width must be a positive number")
    .max(8000, "width cannot exceed 8000 pixels")
    .nullable(),

  height: yup
    .number()
    .typeError("height must be a number")
    .positive("height must be a positive number")
    .max(8000, "height cannot exceed 8000 pixels")
    .nullable(),

  fit: yup
    .string()
    .oneOf(
      ["cover", "contain", "fill", "inside", "outside"],
      "fit must be one of: cover, contain, fill, inside, outside"
    )
    .default("cover"),

  rotate: yup
    .number()
    .typeError("rotate must be a number")
    .min(-360, "rotate cannot be less than -360")
    .max(360, "rotate cannot exceed 360")
    .nullable(),

  flip: yup.boolean().typeError("flip must be a boolean").nullable(),
  mirror: yup.boolean().typeError("mirror must be a boolean").nullable(),
  flop: yup.boolean().typeError("flop must be a boolean").nullable(),

  grayscale: yup
    .boolean()
    .typeError("grayscale must be a boolean")
    .nullable(),

  blur: yup
    .number()
    .typeError("blur must be a number")
    .min(0.3, "blur must be at least 0.3")
    .max(100, "blur cannot exceed 100")
    .nullable(),

  sharpen: yup
    .boolean()
    .typeError("sharpen must be a boolean")
    .nullable(),

  watermarkText: yup
    .string()
    .trim()
    .max(100, "watermark text cannot exceed 100 characters")
    .nullable(),

  format: yup
    .string()
    .trim()
    .lowercase()
    .oneOf(
      ["jpeg", "jpg", "png", "webp", "avif"],
      "format must be one of: jpeg, jpg, png, webp, avif"
    )
    .nullable(),

  quality: yup
    .number()
    .typeError("quality must be a number")
    .min(1, "quality must be between 1 and 100")
    .max(100, "quality must be between 1 and 100")
    .nullable(),

  crop: yup
    .object({
      left: yup.number().min(0, "crop left must be >= 0").required("crop left is required"),
      top: yup.number().min(0, "crop top must be >= 0").required("crop top is required"),
      width: yup.number().positive("crop width must be positive").required("crop width is required"),
      height: yup.number().positive("crop height must be positive").required("crop height is required"),
    })
    .default(undefined)
    .nullable(),
});

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const validateTransform = async (req, res, next) => {
  if (!objectIdRegex.test(req.params.id)) {
    return next(new HandleERROR("Invalid image ID format", 400));
  }

  try {
    req.body = await transformSchema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });
    next();
  } catch (error) {
    return next(new HandleERROR(error.errors.join(" | "), 400));
  }
};