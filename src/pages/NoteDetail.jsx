import { Link, useNavigate, useParams } from 'react-router-dom'
import Card from '../components/Card'
import { useLocalStorage } from '../hooks/useLocalStorage'

export default function NoteDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [notes, setNotes] = useLocalStorage('nth-notes', [])

  const note = notes.find((item) => item.id === id)

  if (!note) {
    return (
      <div className="page">
        <Card title="Note not found">
          <p className="muted">
            The note you are looking for does not exist or may have been deleted.
          </p>
          <div className="form-actions">
            <Link to="/notes" className="btn btn-primary">
              Back to Notes
            </Link>
          </div>
        </Card>
      </div>
    )
  }

  function handleDelete() {
    setNotes((prev) => prev.filter((item) => item.id !== id))
    navigate('/notes')
  }

  return (
    <div className="page">
      <div className="page-header page-header-row">
        <h1>{note.title}</h1>
        <div className="button-group">
          <Link to="/notes" className="btn btn-secondary">
            Back
          </Link>
          <Link to={`/notes/${note.id}/edit`} className="btn btn-primary">
            Edit
          </Link>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>

      <Card>
        <p className="note-content">
          {note.content || 'This note has no content.'}
        </p>
      </Card>
    </div>
  )
}
