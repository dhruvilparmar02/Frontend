import React from "react";
import "../styles/NoteItem.css";

function NoteItem({ note, deleteNote }) {
  return (
    <div className="note">
      <p>{note.text}</p>
      <button onClick={() => deleteNote(note.id)}>Delete</button>
    </div>
  );
}

export default NoteItem;