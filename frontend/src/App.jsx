import React, { useState, useEffect } from 'react';
import NotesList from './components/NotesList';
import NoteForm from './components/NoteForm';
import NoteDetail from './components/NoteDetail';
import ThemeToggle from './components/ThemeToggle';
import LandingPage from './components/LandingPage';
import './App.css';
import { 
  getAllNotes, createNote, updateNote, deleteNote, 
  generateSummary, uploadImage, deleteImage 
} from './api/notes';


function App() {
  const [showLanding, setShowLanding] = useState(() => {
    // Check if user has visited before
    const hasVisited = localStorage.getItem('hasVisitedBefore');
    return !hasVisited;
  });
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch notes function
  const fetchNotes = async () => {
    setLoading(true);
    try {
      const data = await getAllNotes();
      setNotes(data);
    } catch (error) {
      console.error('Failed to fetch notes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!showLanding) {
      fetchNotes();
    }
  }, [showLanding]);

  const handleGetStarted = () => {
    localStorage.setItem('hasVisitedBefore', 'true');
    setShowLanding(false);
  };

  const handleCreateNote = async (noteData) => {
    setLoading(true);
    try {
      const newNote = await createNote(noteData);
      await fetchNotes();
      setIsEditing(false);
      setSelectedNote(newNote);
      return newNote;
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateNote = async (id, updatedData) => {
    setLoading(true);
    try {
      const updatedNote = await updateNote(id, updatedData);
      await fetchNotes();
      setSelectedNote(updatedNote);
      setIsEditing(false);
      return updatedNote;
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNote = async (id) => {
    if (!window.confirm("Delete this note?")) return;
    
    setLoading(true);
    try {
      await deleteNote(id);
      await fetchNotes();
      setSelectedNote(null);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSummary = async (id) => {
    setLoading(true);
    try {
      const res = await generateSummary(id);
      await fetchNotes();
      
      if (selectedNote && selectedNote._id === id) {
        setSelectedNote({ ...selectedNote, summary: res.summary });
      }
    } catch (error) {
      console.error("Failed to generate summary:", error);
      alert("Failed to generate summary. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (noteId, imageFile) => {
    if (!noteId) return;
    
    setLoading(true);
    try {
      const res = await uploadImage(noteId, imageFile);
      await fetchNotes();
      
      if (selectedNote && selectedNote._id === noteId) {
        setSelectedNote({ ...selectedNote, images: res.images });
      }
    } catch (error) {
      console.error("Failed to upload image:", error);
      alert("Failed to upload image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleImageDelete = async (imageUrl) => {
    if (!selectedNote) return;
    
    if (!window.confirm("Delete this image?")) return;
    
    setLoading(true);
    try {
      const res = await deleteImage(selectedNote._id, imageUrl);
      await fetchNotes();
      setSelectedNote({ ...selectedNote, images: res.images });
    } catch (error) {
      console.error("Failed to delete image:", error);
      alert("Failed to delete image. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Show landing page if user hasn't visited before
  if (showLanding) {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  return (
    <div className="app">
      <ThemeToggle />
      
      <header className="app-header">
        <h1>📝 AI Notes App</h1>
        <p>Create, manage, and summarize your notes with AI</p>
      </header>

      <div className="app-container">
        <aside className="sidebar">
          <button 
            className="new-note-btn" 
            onClick={() => {
              setSelectedNote(null);
              setIsEditing(true);
            }}
          >
            + New Note
          </button>

          {loading ? (
            <p className="loading">Loading...</p>
          ) : (
            <NotesList 
              notes={notes}
              selectedNote={selectedNote}
              onSelectNote={setSelectedNote}
            />
          )}
        </aside>

        <main className="main-content">
          {loading ? (
            <div className="loading">Processing...</div>
          ) : isEditing ? (
            <NoteForm
              note={selectedNote}
              onSave={(data) => selectedNote ? handleUpdateNote(selectedNote._id, data) : handleCreateNote(data)}
              onCancel={() => setIsEditing(false)}
              onImageUpload={handleImageUpload}
            />
          ) : selectedNote ? (
            <NoteDetail 
              note={selectedNote}
              onEdit={() => setIsEditing(true)}
              onDelete={() => handleDeleteNote(selectedNote._id)}
              onGenerateSummary={() => handleGenerateSummary(selectedNote._id)}
              onImageUpload={handleImageUpload}
              onImageDelete={handleImageDelete}
            />
          ) : (
            <div className="empty-state">
              <h2>No note selected</h2>
              <p>Select a note from the sidebar or create a new one</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;