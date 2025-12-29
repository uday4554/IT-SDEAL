import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
console.log("Trying to connect MongoDB...");

mongoose.connect(process.env.MONGO).then(() => {
    console.log("connected to mongo");
}).catch((err) => {
    console.log("Error: " + err);
});




const app = express();

app.listen(3000, () => {
    console.log("server started on port 3000");
});
