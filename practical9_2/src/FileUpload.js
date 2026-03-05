import React, { useState } from "react";

const FileUpload = () => {
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState([]);
  const [uploadStatus, setUploadStatus] = useState("");

  // File rules
  const MAX_FILE_SIZE_MB = 5;
  const ALLOWED_TYPES = ["image/png", "image/jpeg", "application/pdf"];

  // Handle file selection
  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files);
    const newErrors = [];
    const validFiles = [];

    selectedFiles.forEach((file) => {
      // Size validation
      if (file.size / 1024 / 1024 > MAX_FILE_SIZE_MB) {
        newErrors.push(`${file.name} is too large (Max ${MAX_FILE_SIZE_MB} MB).`);
        return;
      }

      // Type validation
      if (!ALLOWED_TYPES.includes(file.type)) {
        newErrors.push(`${file.name} has an unsupported file type.`);
        return;
      }

      validFiles.push(file);
    });

    setFiles((prev) => [...prev, ...validFiles]);
    setErrors(newErrors);
  };

  // Simulated upload function
  const uploadFiles = async () => {
    if (files.length === 0) {
      setErrors(["Please select at least one file to upload."]);
      return;
    }

    setUploadStatus("Uploading...");

    try {
      // Fake network delay
      await new Promise((res) => setTimeout(res, 1500));

      // Simulate random failure
      if (Math.random() < 0.3) throw new Error("Random upload error occurred");

      setUploadStatus("Upload Successful!");
    } catch (error) {
      setUploadStatus("Upload Failed!");
      setErrors([error.message]);
    }
  };

  // Inline styles
  const container = {
    padding: "20px",
    maxWidth: "400px",
    margin: "auto",
  };

  const button = {
    marginTop: "10px",
    padding: "8px 16px",
    cursor: "pointer",
  };

  const errorBox = {
    color: "red",
    marginTop: "10px",
  };

  const fileList = {
    marginTop: "10px",
    fontSize: "14px",
  };

  return (
    <div style={container}>
      <h2>React Multiple File Upload</h2>

      <input type="file" multiple onChange={handleFileChange} />

      {/* Error messages */}
      {errors.length > 0 && (
        <div style={errorBox}>
          <strong>Errors:</strong>
          <ul>
            {errors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Selected files */}
      {files.length > 0 && (
        <div style={fileList}>
          <strong>Selected Files:</strong>
          <ul>
            {files.map((file, i) => (
              <li key={i}>
                {file.name} ({Math.round(file.size / 1024)} KB)
              </li>
            ))}
          </ul>
        </div>
      )}

      <button style={button} onClick={uploadFiles}>
        Upload
      </button>

      {uploadStatus && <p>{uploadStatus}</p>}
    </div>
  );
};

export default FileUpload;
