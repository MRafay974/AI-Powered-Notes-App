import React, { useState, useEffect } from 'react';

const NoteForm = ({ note, onSave, onCancel, onImageUpload }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      setTitle('');
      setContent('');
      setSelectedFiles([]);
      setPreviewUrls([]);
    }
  }, [note]);

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    
    if (imageFiles.length !== files.length) {
      alert('Only image files are allowed');
      return;
    }

    const newFiles = [...selectedFiles, ...imageFiles];
    setSelectedFiles(newFiles);

    const newUrls = imageFiles.map(file => URL.createObjectURL(file));
    setPreviewUrls([...previewUrls, ...newUrls]);

    e.target.value = '';
  };

  const removeImage = (index) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    const newUrls = previewUrls.filter((_, i) => i !== index);
    
    URL.revokeObjectURL(previewUrls[index]);
    
    setSelectedFiles(newFiles);
    setPreviewUrls(newUrls);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const savedNote = await onSave({ title, content });
    
    if (selectedFiles.length > 0 && onImageUpload) {
      for (const file of selectedFiles) {
        await onImageUpload(savedNote._id || note._id, file);
      }
    }

    previewUrls.forEach(url => URL.revokeObjectURL(url));
    
    setSelectedFiles([]);
    setPreviewUrls([]);
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>{note ? 'Edit Note' : 'New Note'}</h2>
      
      <div className="spell-check-notice">
        ✍️ Spell check is enabled 
      </div>
      
      <input
        type="text"
        placeholder="Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        spellCheck={true}
        autoComplete="on"
        lang="en"
        required
      />

      <textarea
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        spellCheck={true}
        autoComplete="on"
        autoCorrect="on"
        autoCapitalize="sentences"
        lang="en"
        required
      />

      <div className="form-image-upload">
        <input 
          type="file" 
          accept="image/*" 
          multiple
          onChange={handleFileSelect}
          id="form-image-upload"
          style={{ display: 'none' }}
        />
        <label htmlFor="form-image-upload" className="btn-upload-label-form">
          📷 Add Images ({selectedFiles.length})
        </label>
      </div>

      {previewUrls.length > 0 && (
        <div className="form-image-previews">
          {previewUrls.map((url, index) => (
            <div key={index} className="preview-container">
              <img src={url} alt={`Preview ${index + 1}`} />
              <button 
                type="button"
                className="btn-remove-preview"
                onClick={() => removeImage(index)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="form-actions">
        <button type="submit" className="btn-save">Save</button>
        <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
};

export default NoteForm;