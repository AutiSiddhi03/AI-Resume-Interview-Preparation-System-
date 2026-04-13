import React, { useState } from "react";

function ResumeUpload() {
  const [file, setFile] = useState(null);

  const handleUpload = () => {
    console.log(file);
  };

  return (
    <div className="card">
      <h2>Upload Resume</h2>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <br />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default ResumeUpload;
