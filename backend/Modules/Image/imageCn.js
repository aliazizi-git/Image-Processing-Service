import sharp from "sharp";
import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import Image from "./imageMd.js";
import path from "path";
import { randomUUID } from "crypto";
import { applyTransformation } from "./imageService.js";

export const upload = catchAsync(async (req, res, next) => {
  if (!req.file) {
    return next(new HandleERROR("Please upload an image file", 400));
  }
  const imageInfo = await sharp(req.file.path).metadata();
  const newImage = await Image.create({
    userId: req.userId,
    originalName: req.file.originalname,
    fileName: req.file.filename,
    mimetype: req.file.mimetype,
    size: req.file.size,
    width: imageInfo.width,
    height: imageInfo.height,
  });
  return res.status(201).json({
    success: true,
    message: "image uploaded successfully",
    data: newImage,
  });
});

export const transform = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const options = req.body;
  const image = await Image.findById(id);
  if (!image) {
    return next(new HandleERROR("image not found", 404));
  }
  if (image.userId.toString() != req.userId && req.role == "user") {
    return next(
      new HandleERROR("Access denied! You cannot edit this image", 403),
    );
  }
  const inputPath = path.join(
    import.meta.dirname,
    "../../uploads/originals",
    image.fileName,
  );
  const extension = options.format
    ? `.${options.format.toLowerCase()}`
    : path.extname(image.fileName);
  const outputFileName = `${randomUUID()}${extension}`;
  const outputPath = path.join(
    import.meta.dirname,
    "../../uploads/processed",
    outputFileName,
  );
  const result = await applyTransformation(inputPath, outputPath, options);
  image.transformations.push({
    action: "transform",
    fileName: outputFileName,
    path: outputPath,
    width: result.width,
    height: result.height,
    mimetype: `image/${result.format}`,
    size: result.size,
  });
  await image.save();
  return res.status(200).json({
    success: true,
    message: "transformed successfully",
    data: {
      latest: image.transformations[image.transformations.length - 1],
      url: `/uploads/processed/${outputFileName}`,
      image,
    },
  });
});

export const listImages = catchAsync(async (req, res, next) => {
  const query = { ...req.query };
  if (query.search) {
    query.q = query.search;
    delete query.search;
  } else if (query.search === "") {
    delete query.search;
  }
  const condition = req.role === "user" ? { userId: req.userId } : {};
  const features = new ApiFeatures(Image, query, req.role)
    .addManualFilters(condition)
    .filter()
    .search(["originalName"])
    .limitFields()
    .sort()
    .paginate();
  const result = await features.execute();
  return res.status(200).json(result);
});

export const retrieve = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { download, format } = req.query;
  const condition =
    req.role === "user" ? { _id: id, userId: req.userId } : { _id: id };
  const image = await Image.findOne(condition);
  if (!image) {
    return next(new HandleERROR("Image not found or access denied", 404));
  }
  let targetPath = path.join(
    import.meta.dirname,
    "../../uploads/originals",
    image.fileName,
  );
  if (format) {
    const matched = image.transformations.find((t) =>
      t.mimetype.toLowerCase().includes(format.toLowerCase()),
    );
    if (matched) {
      targetPath = matched.path;
    }
  }

  if (download === "true") {
    return res.download(path.resolve(targetPath), image.originalName);
  }
  const populatedTransformations = image.transformations.map((t) => ({
    ...t.toObject(),
    url: `/uploads/processed/${t.fileName}`,
  }));
  return res.status(200).json({
    success: true,
    data: {
      ...image.toObject(),
      originalUrl: `/uploads/originals/${image.fileName}`,
      transformations: populatedTransformations,
    },
    originalUrl: `/uploads/originals/${image.fileName}`,
    transformation: populatedTransformations,
  });
});
