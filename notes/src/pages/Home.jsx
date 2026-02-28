import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const API = "http://localhost:5000/api";

  // 🔹 Load all notes on page load
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    const res = await axios.get(`${API}/notes`);
    setNotes(res.data);
  };

  // 🔹 Create Note
  const createNote = async () => {
    if (!title || !content) return;

    await axios.post(`${API}/notes`, { title, content });

    setTitle("");
    setContent("");
    fetchNotes(); // refresh list
  };

  // 🔹 Delete Note
  const deleteNote = async (id) => {
    await axios.delete(`${API}/notes/${id}`);
    fetchNotes();
  };

  // 🔹 Export Notes
  const exportNotes = () => {
    window.open(`${API}/export`, "_blank");
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h1>Notes App</h1>

      {/* Create Form */}
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button onClick={createNote}>Create Note</button>

      <button onClick={exportNotes} style={{ marginLeft: "10px" }}>
        Export Notes
      </button>

      <hr />

      {/* Notes List */}
      {notes.map((note) => (
        <div key={note._id} style={{ marginBottom: "20px" }}>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <button onClick={() => deleteNote(note._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;