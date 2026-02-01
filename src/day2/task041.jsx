import React, { useState } from 'react';
const NotesApp = () => {
  const [notes, setNotes] = useState([]);
  const [inputText, setInputText] = useState("");
  const addNote = () => {
    if (inputText.trim() !== "") {
      const newNote = { id: Date.now(), text: inputText };
      setNotes([...notes, newNote]); 
      setInputText(""); 
    }
  };
  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };
  return (
    <div style={{ maxWidth: '400px', margin: '20px auto', textAlign: 'center' }}>
      <h1>My Notes</h1>
      <input 
        value={inputText} 
        onChange={(e) => setInputText(e.target.value)} 
        placeholder="Type a note..."
      />
      <button onClick={addNote}>Add</button>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {notes.map(note => (
          <li key={note.id} style={noteStyle}>
            {note.text}
            <button onClick={() => deleteNote(note.id)} style={{ marginLeft: '10px' }}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const noteStyle = { 
  display: 'flex', 
  justifyContent: 'space-between', 
  padding: '8px', 
  borderBottom: '1px solid #ddd' 
};

export default NotesApp;
