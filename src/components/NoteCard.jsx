import { useNavigate } from "react-router-dom";

export default function NoteCard({ note, onDelete }) {
  const navigate = useNavigate();

  return(
    <div className="note-card fade-in-up">
      <h2>{note.title}</h2>
      <p>{note.description.length > 100 ? note.description.slice(0, 100) + '...' : note.description}</p>
      
      <div className="flex">
        <button 
          className="btn btn-secondary"
          onClick={() => navigate(`note/${note.id}`)}
        >
          ✏️ Edit
        </button>
        <button 
          className="btn btn-danger"
          onClick={() => onDelete(note)}
        >
          🗑️ Delete
        </button>
      </div>
    </div>  
  )
}
