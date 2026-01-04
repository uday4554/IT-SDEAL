import dotenv from "dotenv";

dotenv.config();

import express from "express";
import mongoose from "mongoose";



import cookieParser from "cookie-parser";

import path from "path";
import { v2 as cloudinary } from 'cloudinary';




cloudinary.config({ 
  cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
  api_key:process.env.CLOUDINARY_API_KEY, 
  api_secret:process.env.CLOUDINARY_API_SECRET, 
});

import cors from 'cors';



import userRouter from "./api_routes/user_routes.js";
import authRouter from "./api_routes/auth_routes.js";
import listingRouter from "./api_routes/listing_routes.js";
import uploadRouter from "./api_routes/upload_routes.js";



console.log("Trying to connect MongoDB...");

mongoose.connect(process.env.MONGO).then(() => {
    console.log("connected to mongo");
}).catch((err) => {
    console.log("Error: " + err);
});


const __dirname = path.resolve();



const app = express();
app.use(cors({
    origin: 'http://localhost:5173', 
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.listen(3000, () => {
    console.log("server started on port 3000");
});

app.use('/server/user', userRouter);
app.use('/server/auth', authRouter);
app.use("/server/listing", listingRouter);
app.use("/server/upload", uploadRouter);

app.use(express.static(path.join(__dirname, "/client/dist")));



app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "client", "dist", "index.html"));
});



app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    return res.status(statusCode).json({
        success: false,
        statusCode,
        message,
    });
});