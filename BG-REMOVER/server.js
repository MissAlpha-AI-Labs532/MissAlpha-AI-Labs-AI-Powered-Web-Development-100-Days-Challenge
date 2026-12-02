
import { Buffer } from "node:buffer";
import process from "node:process";

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";

dotenv.config();

const app = express();

// CORS
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:5174"
    ],
    methods: ["GET", "POST", "OPTIONS"]
  })
);

// MULTER
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG, PNG and WEBP images are allowed."));
    }
  }
});

// BACKEND TEST
app.get("/", (req, res) => {
  res.send("BG Studio AI Backend is running!");
});

// REMOVE BACKGROUND
app.post(
  "/api/remove-bg",
  upload.single("image"),
  async (req, res) => {
    try {
      // API KEY CHECK
      const apiKey = process.env.REMOVE_BG_API_KEY;

      if (!apiKey) {
        return res.status(500).json({
          message: "Remove.bg API key is missing."
        });
      }

      // IMAGE CHECK
      if (!req.file) {
        return res.status(400).json({
          message: "Please upload an image."
        });
      }

      console.log("Uploaded:", req.file.originalname);
      console.log("Image Size:", req.file.size);

      // FORM DATA
      const formData = new FormData();

      const imageBlob = new Blob(
        [req.file.buffer],
        { type: req.file.mimetype }
      );

      formData.append(
        "image_file",
        imageBlob,
        req.file.originalname
      );

      formData.append("size", "auto");
      formData.append("format", "png");

      console.log("Sending image to Remove.bg...");

      // REMOVE.BG API REQUEST
      const apiResponse = await fetch(
        "https://api.remove.bg/v1.0/removebg",
        {
          method: "POST",
          headers: {
            "X-Api-Key": apiKey
          },
          body: formData
        }
      );

      // API ERROR HANDLING
      if (!apiResponse.ok) {
        const errorText = await apiResponse.text();

        console.error(
          "REMOVE.BG STATUS:",
          apiResponse.status
        );

        console.error(
          "REMOVE.BG RESPONSE:",
          errorText
        );

        let message = "Background removal failed.";

        try {
          const errorData = JSON.parse(errorText);

          message =
            errorData.errors?.map(
              (item) => item.title
            ).join(", ") ||
            errorData.message ||
            message;

        } catch {
          message = errorText || message;
        }

        return res.status(502).json({
          message,
          apiStatus: apiResponse.status
        });
      }

      // GET PROCESSED IMAGE
      const imageBuffer = Buffer.from(
        await apiResponse.arrayBuffer()
      );

      if (!imageBuffer.length) {
        throw new Error("Remove.bg returned an empty image.");
      }

      console.log("Background removed successfully!");

      // SEND TRANSPARENT PNG
      res.set({
        "Content-Type": "image/png",
        "Content-Disposition":
          'attachment; filename="bg-removed.png"'
      });

      return res.send(imageBuffer);

    } catch (error) {
      console.error("SERVER ERROR:", error);

      return res.status(500).json({
        message: error.message || "Something went wrong."
      });
    }
  }
);

// GLOBAL ERROR HANDLER
app.use((error, req, res, next) => {
  console.error("UPLOAD ERROR:", error.message);

  if (res.headersSent) {
    return next(error);
  }

  res.status(400).json({
    message: error.message || "Invalid image upload."
  });
});

// START SERVER
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, "127.0.0.1", () => {
  console.log("--------------------------------");
  console.log("BG STUDIO AI SERVER STARTED");
  console.log(`Backend: http://127.0.0.1:${PORT}`);
  console.log("--------------------------------");
});

server.on("error", (error) => {
  console.error("SERVER START ERROR:", error.message);

  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use.`);
  }
});
