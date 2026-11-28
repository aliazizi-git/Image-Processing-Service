import cors from 'cors'
import morgan from 'morgan'
import express from 'express'
import { catchError } from 'vanta-api'
import exportValidation from './Middlewares/exportValidation.js'
import authRouter from './Modules/Auth/auth.js'
import path from 'path'
import imageRouter from './Modules/Image/image.js'
import isLogin from './Middlewares/isLogin.js'
const app = express()

app.use(cors())
app.use(morgan('dev'))
app.use(express.json())
app.use(exportValidation)
app.use("/uploads",express.static(path.join(import.meta.dirname, "Uploads")))
app.use('/api/auth',authRouter)
app.use('/api/images',isLogin,imageRouter)


app.get('/',(req,res,next)=>{
    res.status(200).json({
        success:true,
        message:"Image Processing Service API is running..."
    })
})

app.use((req,res,next)=>{
    return res.status(404).json({
        success:false,
        message:"Route not found"
    })
})

app.use(catchError)
export default app