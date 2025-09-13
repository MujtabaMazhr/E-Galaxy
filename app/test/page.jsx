"use client"
import React, { useRef } from "react";
import html2canvas from "html2canvas";

export default function SaveDesign() {
  const designRef = useRef(null);

  const handleSave = async () => {
    if (!designRef.current) return;

    const canvas = await html2canvas(designRef.current, {
      useCORS: true, // allow cross-origin images
      scale: 2       // higher quality
    });

    const dataUrl = canvas.toDataURL("image/png");

    // Create a download link
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = "my-design.png";
    link.click();
  };

  return (
    <div className="p-6">
      <div
        ref={designRef}
        className="p-6 bg-white shadow-lg rounded-lg text-center"
        style={{ width: "400px" }}
      >
        <h1 className="text-xl font-bold">My Design</h1>
        <p>This will be saved as an image.</p>
      </div>

      <button
        onClick={handleSave}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Save as PNG
      </button>
    </div>
  );
}