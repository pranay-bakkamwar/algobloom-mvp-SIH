import React from 'react';

export default function SoilUpload({ onUpload }) {
  const handleFile = (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) onUpload(f);
  };

  return (
    <div className="my-3">
      <label className="bg-white border px-4 py-2 rounded cursor-pointer shadow-sm inline-flex items-center gap-2">
        📷 Upload Soil Image
        <input type="file" accept="image/*" onChange={handleFile} className="hidden" capture="environment" />
      </label>
    </div>
  );
}
