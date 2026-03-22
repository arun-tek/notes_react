import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import Noteform from '../components/Noteform';

const CreateNote = () => {
  const [notes, setNotes] = useLocalStorage('notes', []);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert('Please fill in all fields');
      return;
    }
    
    const newData = {
      id: Date.now().toString(),
      title: title,
      description: description
    }

    setNotes([...notes, newData]);
    navigate("/");
  }

  return (
    <div className="page-content container fade-in-up">
      <div className="flex mb-8">
        <h2 className="flex-1">Create New Note</h2>
      </div>
      <div style={{maxWidth: '600px', margin: '0 auto'}}>
        <Noteform title={title} description={description} setTitle={setTitle} setDescription={setDescription} handleSubmit={handleSubmit} formTitle="Create Note" buttonTitle="Create" />
      </div>
    </div>
  )
}

export default CreateNote