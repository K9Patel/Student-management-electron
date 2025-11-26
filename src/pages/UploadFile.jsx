import React, { useState } from "react";

export default function FileUpload() {
  const [images, setImages] = useState([]); // store multiple images

  const handleUpload = async () => {
    const result = await window.electronAPI.selectFile();
    if (result && result.data) {
      setImages((prevImages) => [...prevImages, result.data]); // Add new image
      window.electronAPI.notifySuccess();
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🖼 Upload and Display Multiple Images</h2>

      <button onClick={handleUpload} style={{ padding: "10px" }}>
        Choose Image
      </button>

      <div style={{ marginTop: "20px" }}>
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Uploaded-${index}`}
            style={{
              maxWidth: "250px",
              margin: "10px",
              borderRadius: "8px",
              boxShadow: "0 0 5px gray",
            }}
          />
        ))}
      </div>
    </div>
  );
}
