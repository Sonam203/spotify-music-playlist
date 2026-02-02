import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDb from "./database/db.js";
import cookieParser from "cookie-parser";
import cloudinary from 'cloudinary';
import path from 'path';







cloudinary.v2.config({
    cloud_name: process.env.Cloud_Name,
    api_key: process.env.Cloud_Api,
    api_secret: process.env.Cloud_Secret,
});

const app = express();

// using middlewares
app.use(express.json());
app.use(cookieParser());

const port = process.env.PORT;

//importing routes
import userRoutes from "./routes/userRoutes.js";
import songRoutes from './routes/songRoutes.js';

//using routes
app.use("/api/user", userRoutes);
app.use("/api/song",songRoutes);

const __dirname = path.resolve();

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/dist")));
  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}

app.listen(port,()=>{
    console.log('Server is running on http://localhost:5000');
    connectDb();
});

