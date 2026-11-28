import { Router } from "express";
import { upload ,listImages,retrieve,transform} from "./imageCn.js";
import { validateTransform } from "./imageValidator.js";
import uploadConfig from "../../Utils/multerConfig.js";

const imageRouter = Router()
imageRouter.route('/').post(uploadConfig.single("image"),upload).get(listImages)
imageRouter.route('/:id').get(retrieve)
imageRouter.route('/:id/transform').post(validateTransform, transform)
export default imageRouter