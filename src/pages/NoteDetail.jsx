import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import useLocalStorage from '../hooks/useLocalStorage';
import Noteform from '../components/Noteform';

const Note = () => {
  const { id } = useParams();
  const [ notes, setNotes ] = useLocalStorage('notes', []);
  const navigate = useNavigate();

  const note = notes.find(n => n.id === id);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setDescription(note.description);
    }
  }, [note])

  const handleSubmit = (e) => {
    e.preventDefault();
    const updated = notes.map((n) => n.id === id ? {...n, title, description} : n)
    setNotes(updated);
    navigate("/");
  }

  return (
    <div className="page-content container fade-in-up">
      <div className="flex mb-8">
        <h2 className="flex-1">Edit Note</h2>
      </div>
      <div style={{maxWidth: '600px', margin: '0 auto'}}>
        <Noteform title={title} description={description} setTitle={setTitle} setDescription={setDescription} handleSubmit={handleSubmit} formTitle="Edit Note" buttonTitle="Update" />
      </div>
    </div>
  )
}

export default Note