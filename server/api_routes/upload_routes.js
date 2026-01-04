import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import express from "express";


const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/upload-image', upload.single('file'), async (req, res) => {
  try {
    const b64 = Buffer.from(req.file.buffer).toString("base64");
    let dataURI = "data:" + req.file.mimetype + ";base64," + b64;
    
    const response = await cloudinary.uploader.upload(dataURI, {
      resource_type: "auto",
    });
    
    res.status(200).json(response.url); // Send the URL back to React
  } catch (error) {
    res.status(500).json({ message: "Upload failed" });
  }
});


export default router;