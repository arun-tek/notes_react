import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from '../pages/Home'
import NoteDetail from '../pages/NoteDetail'
import CreateNote from "../pages/CreateNote";
import Navbar from '../components/Navbar'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateNote />} />
        <Route path="/note/:id" element={<NoteDetail />} />
      </Routes>
    </BrowserRouter>
  )
}
