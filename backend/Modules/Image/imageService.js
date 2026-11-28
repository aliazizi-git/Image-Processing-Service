import sharp from "sharp";

export const applyTransformation = async (
  inputPath,
  outputPath,
  options = {},
) => {
  let pipeline = sharp(inputPath);
  if (options.crop) {
    pipeline = pipeline.extract({
      left: Number(options.crop.left),
      top: Number(options.crop.top),
      width: Number(options.crop.width),
      height: Number(options.crop.height),
    });
  }
  if (options.rotate) {
    pipeline = pipeline.rotate(Number(options.rotate));
  }
  if (options.flip) {
    pipeline = pipeline.flip();
  }
  if (options.flop || options.mirror) {
    pipeline = pipeline.flop();
  }
  if (options.width || options.height) {
    pipeline = pipeline.resize({
      width: options.width ? Number(options.width) : null,
      height: options.height ? Number(options.height) : null,
      fit: options.fit || "cover",
    });
  }
  if (options.grayscale) {
    pipeline = pipeline.grayscale();
  }
  if (options.blur) {
    pipeline = pipeline.blur(Number(options.blur) || 5);
  }
  if (options.sharpen) {
    pipeline = pipeline.sharpen();
  }
  if (options.watermarkText) {
    const svgText = `
    <svg width="400" height="100">
      <text x="10" y="50" font-size="28" fill="white" opacity="0.5" font-weight="bold">
        ${options.watermarkText}
      </text>
    </svg>`;
    pipeline=pipeline.composite([
        {
            input:Buffer.from(svgText),
            gravity:"southeast"
        }
    ])
  }
  if(options.format){
    pipeline = pipeline.toFormat(options.format.toLowerCase(),{
        quality:options.quality ? Number(options.quality) : 80
    })
  }

  const info = await pipeline.toFile(outputPath)
  return{
    width:info.width, 
    height:info.height, 
    format:info.format, 
    size:info.size, 
  }
};
