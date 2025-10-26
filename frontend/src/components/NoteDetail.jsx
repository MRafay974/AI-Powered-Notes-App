import React, { useState } from 'react';

const NoteDetail = ({ note, onEdit, onDelete, onGenerateSummary, onImageUpload, onImageDelete }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [zoomedImage, setZoomedImage] = useState(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
    } else {
      alert('Please select an image file');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    
    setUploading(true);
    await onImageUpload(note._id, selectedFile);
    setSelectedFile(null);
    setUploading(false);
  };

  return (
    <div className="note-detail">
      <h2>{note.title}</h2>
      
      <p>{note.content}</p>

      {note.images && note.images.length > 0 && (
        <div className="note-images">
          {note.images.map((img, index) => (
            <div key={index} className="image-container">
              <img 
                src={img} 
                alt={`Note ${index + 1}`}
                onClick={() => setZoomedImage(img)}
              />
              <button 
                className="btn-delete-image"
                onClick={() => onImageDelete(img)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Image Zoom Modal */}
      {zoomedImage && (
        <div className="image-modal" onClick={() => setZoomedImage(null)}>
          <div className="modal-content">
            <img src={zoomedImage} alt="Zoomed" />
            <button className="modal-close" onClick={() => setZoomedImage(null)}>✕</button>
          </div>
        </div>
      )}

      <div className="image-upload-section">
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleFileSelect}
          id="image-upload"
          style={{ display: 'none' }}
        />
        <label htmlFor="image-upload" className="btn-upload-label">
          📷 Add More Images
        </label>
        {selectedFile && (
          <div className="selected-file">
            <span>{selectedFile.name}</span>
            <button 
              className="btn-upload" 
              onClick={handleUpload}
              disabled={uploading}
            >
              {uploading ? 'Uploading...' : 'Upload'}
            </button>
          </div>
        )}
      </div>

      {note.summary && (
        <div className="note-summary">
          <h3>AI Summary:</h3>
          <p>{note.summary}</p>
        </div>
      )}

      <div className="note-actions">
        <button className="btn-edit" onClick={onEdit}>Edit</button>
        <button className="btn-delete" onClick={onDelete}>Delete</button>
        <button className="btn-summary" onClick={onGenerateSummary}>
          Generate Summary
        </button>
      </div>
    </div>
  );
};

export default NoteDetail;