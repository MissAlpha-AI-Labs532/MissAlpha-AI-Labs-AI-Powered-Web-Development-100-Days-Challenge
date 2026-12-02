
import { useEffect, useRef, useState } from "react";

import {
  FiUpload,
  FiImage,
  FiRefreshCw,
  FiDownload,
  FiScissors,
  FiX,
  FiCheckCircle
} from "react-icons/fi";

import "../styles/UploadImage.css";

function UploadImage({ imageFile, setImageFile }) {
  const [preview, setPreview] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const fileInputRef = useRef(null);

  // Create uploaded image preview
  useEffect(() => {
    if (!imageFile) {
      setPreview(null);
      return;
    }

    const imageUrl = URL.createObjectURL(imageFile);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [imageFile]);

  // Clean up result image URL
  useEffect(() => {
    return () => {
      if (resultImage) {
        URL.revokeObjectURL(resultImage);
      }
    };
  }, [resultImage]);

  // Validate and select image
  const handleImage = (file) => {
    if (!file) return;

    setError("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload JPG, PNG or WEBP image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image size must be less than 10 MB.");
      return;
    }

    setImageFile(file);
    setResultImage(null);
  };

  // File input
  const handleFileChange = (event) => {
    handleImage(event.target.files?.[0]);
    event.target.value = "";
  };

  // Drag and drop
  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);

    handleImage(event.dataTransfer.files?.[0]);
  };

  // Remove Background API
 
  // Remove Background API
  const removeBackground = async () => {
    if (!imageFile) {
      setError("Please upload an image first.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResultImage(null);

      const formData = new FormData();
      formData.append("image", imageFile);

      console.log("Sending image to backend...");

      const response = await fetch("/api/remove-bg", {
        method: "POST",
        body: formData
      });

      console.log("Backend response status:", response.status);

      if (!response.ok) {
        let errorData = {};

        try {
          errorData = await response.json();
        } catch {
          errorData = {};
        }

        throw new Error(
          errorData.message ||
          errorData.details ||
          `Server error: ${response.status}`
        );
      }

      const blob = await response.blob();

      if (!blob.type.includes("image/")) {
        throw new Error("Server did not return a valid image.");
      }

      const resultUrl = URL.createObjectURL(blob);

      setResultImage(resultUrl);

      console.log("Background removed successfully!");

    } catch (err) {
      console.error("Remove Background Error:", err);

      if (err instanceof TypeError) {
        setError(
          "Cannot connect to backend. Check whether server is running on port 5000."
        );
      } else {
        setError(err.message);
      }

    } finally {
      setLoading(false);
    }
  };


  // Replace uploaded image
  const replaceImage = () => {
    fileInputRef.current?.click();
  };

  // Remove uploaded image
  const clearImage = () => {
    setImageFile(null);
    setResultImage(null);
    setError("");
  };

  return (
    <section className="upload-section" id="upload">

      <div className="upload-container">

        <div className="upload-heading">
          <span className="upload-tag">
            <FiImage /> AI BACKGROUND REMOVER
          </span>

          <h2>
            Remove Background
            <span> In Seconds</span>
          </h2>

          <p>
            Upload your image and let AI create a clean,
            transparent background instantly.
          </p>
        </div>

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          ref={fileInputRef}
          onChange={handleFileChange}
          hidden
        />

        {!imageFile ? (
          <div
            className={`upload-box ${dragging ? "dragging" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="upload-icon" id="remove-bg">
              <FiUpload />
            </div>

            <h3>Upload Your Image</h3>

            <p>
              Drag and drop your image here or browse files
            </p>

            <button
              type="button"
              className="browse-btn"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
            >
              <FiUpload /> Choose Image
            </button>

            <span className="upload-format">
              Supports JPG, PNG and WEBP (Max 10 MB)
            </span>
          </div>
        ) : (
          <div className="image-workspace">

            <div className="image-preview-area">

              <div className="preview-label">
                <FiImage /> Original Image
              </div>

              <img
                src={preview}
                alt="Original upload"
                className="uploaded-image"
              />

            </div>

            <div className="image-details">

              <div className="file-info">
                <FiImage className="file-icon" />

                <div>
                  <h4>{imageFile.name}</h4>
                  <span>
                    {(imageFile.size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                </div>
              </div>

              <div className="image-actions">

                <button
                  type="button"
                  className="replace-btn"
                  onClick={replaceImage}
                >
                  <FiRefreshCw /> Replace Image
                </button>

                <button
                  type="button"
                  className="clear-btn"
                  onClick={clearImage}
                  aria-label="Remove uploaded image"
                >
                  <FiX />
                </button>

              </div>

            </div>

            <button
              type="button"
              className="remove-bg-btn"
              onClick={removeBackground}
              disabled={loading}
            >
              {loading ? (
                <>
                  <FiRefreshCw className="spin-icon" />
                  Removing Background...
                </>
              ) : (
                <>
                  <FiScissors />
                  Remove Background
                </>
              )}
            </button>

            {resultImage && (
              <div className="result-area">

                <div className="result-success">
                  <FiCheckCircle />
                  Background Removed Successfully!
                </div>

                <div className="preview-label">
                  <FiImage /> Transparent Result
                </div>

                <div className="result-image-wrapper">
                  <img
                    src={resultImage}
                    alt="Background removed result"
                    className="result-image"
                  />
                </div>

                <a
                  href={resultImage}
                  download="background-removed.png"
                  className="download-btn"
                >
                  <FiDownload />
                  Download PNG
                </a>

              </div>
            )}

          </div>
        )}

        {error && (
          <div className="upload-error">
            <FiX />
            {error}
          </div>
        )}

      </div>
    </section>
  );
}

export default UploadImage;
