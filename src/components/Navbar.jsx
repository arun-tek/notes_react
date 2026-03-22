import {Link} from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar container flex">
      <Link to="/" className="nav-link">📝 Notes</Link>
      <Link to="/create" className="nav-link">➕ Create</Link>
    </nav>
  )
}
