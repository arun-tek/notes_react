import { useNavigate } from "react-router-dom";
import useLocalStorage from "../hooks/useLocalStorage";
import NoteCard from "../components/NoteCard";

const Home = () => {
  const [notes, setNotes] = useLocalStorage('notes', [])
  const navigate = useNavigate();

  const handleDelete = (note) => {
     if (!window.confirm('Are you sure you want to delete this note?')) return;

     const newNotes = notes.filter(n => n.id !== note.id)
     setNotes(newNotes)
  }

  return (
    <>
      <div className="page-content container">
        <div className="flex mb-8">
          <h2 className="flex-1">All Notes</h2>
        </div>
        
        {notes.length === 0 ? (
          <div className="empty-state fade-in-up">
            <h3>No notes yet</h3>
            <p className="mb-4">Get started by creating your first note!</p>
            <a href="/create" className="btn btn-primary">➕ Create Note</a>
          </div>
        ) : (
          <div className="grid">
            {notes.map(note => (
              <NoteCard 
                key={note.id} 
                note={note}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default Home