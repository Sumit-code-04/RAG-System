import React, { useEffect, useRef, useState } from "react";


function DocumentPanel() {

  const [documents, setDocuments] = useState([]);

  const fileInputRef = useRef(null);

  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");

  const handleDrop = (e) => {

  e.preventDefault();

  const file = e.dataTransfer.files[0];

  if(file){
    uploadDocument(file);
  }
};

const handleDragOver = (e) => {
  e.preventDefault();
};

  // Fetch documents
  const fetchDocuments = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/documents");

      const data = await res.json();

      setDocuments(data);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // Upload document
  const uploadDocument = async (file) => {

  if (!file) return;

  setUploading(true);
  setUploadStatus("Uploading document...");

  const formData = new FormData();
  formData.append("file", file);

  try {

    const response = await fetch(
      "http://127.0.0.1:8000/upload-large-doc",
      {
        method: "POST",
        body: formData
      }
    );

    setUploadStatus(
      "Processing PDF and generating embeddings..."
    );

    const data = await response.json();

    setUploadStatus(
      `Upload completed (${data.chunks || 0} chunks indexed)`
    );

    fetchDocuments();

    setTimeout(() => {
      setUploadStatus("");
      setUploading(false);
    }, 3000);

  } catch (err) {

    console.error(err);

    setUploadStatus("Upload failed");

    setTimeout(() => {
      setUploadStatus("");
      setUploading(false);
    }, 3000);
  }
};
  // Delete document
  const deleteDocument = async (id) => {

    const confirmDelete = window.confirm(
      "Delete this document?"
    );

    if (!confirmDelete) return;

    try {

      await fetch(
        `http://127.0.0.1:8000/documents/${id}`,
        {
          method: "DELETE"
        }
      );

      fetchDocuments();

    } catch (err) {
      console.error(err);
    }
  };

  // Update document
  const updateDocument = async (id, file) => {

    const formData = new FormData();

    formData.append("file", file);

    try {

      await fetch(
        `http://127.0.0.1:8000/documents/${id}`,
        {
          method: "PUT",
          body: formData
        }
      );

      fetchDocuments();

    } catch (err) {
      console.error(err);
    }
  };

  return (



    
    <div
  className="document-panel"
  onDrop={handleDrop}
  onDragOver={handleDragOver}
   >
<p className="drag-text">
  Drag & Drop Files Here
</p>
      <div className="document-header">

        {uploading && (
        <div className="upload-status">
    <div className="upload-loader"></div>
    <span>{uploadStatus}</span>
  </div>
        )}

        <h3>Documents</h3>

        <button
          className="upload-doc-btn"
          onClick={() => fileInputRef.current.click()}
        >
          Upload
        </button>

        <input
          type="file"
          ref={fileInputRef}
          style={{ display: "none" }}
          accept=".pdf"
          onChange={(e) =>
            uploadDocument(e.target.files[0])
          }
        />
      </div>

      <div className="document-list">

        {documents.map((doc) => (

          <div
            key={doc.id}
            className="document-card"
          >

            <div className="doc-info">
              <p className="doc-name">
                📄 {doc.filename}
              </p>
            </div>

            <div className="doc-actions">

              {/* OPEN */}
              <a
                href={`http://127.0.0.1:8000/data/${doc.filename}`}
                target="_blank"
                rel="noreferrer"
              >
                Open
              </a>

              {/* UPDATE */}
              <label className="update-btn">
                Update

                <input
                  type="file"
                  hidden
                  accept=".pdf"
                  onChange={(e) =>
                    updateDocument(
                      doc.id,
                      e.target.files[0]
                    )
                  }
                />
              </label>

              {/* DELETE */}
              <button
                onClick={() =>
                  deleteDocument(doc.id)
                }
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default DocumentPanel;