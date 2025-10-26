
const NotesList = ({ notes, selectedNote, onSelectNote }) => {
  return (
    <div className="notes-list">
      {notes.length === 0 ? (
        <p>No notes yet</p>
      ) : (
        notes.map(note => (
          <div 
            key={note._id}
            className={`note-item ${selectedNote?._id === note._id ? 'active' : ''}`}
            onClick={() => onSelectNote(note)}
          >
            <h3>{note.title}</h3>
            <p>{note.content.substring(0, 40)}...</p>
          </div>
        ))
      )}
    </div>
  );
};

export default NotesList;
