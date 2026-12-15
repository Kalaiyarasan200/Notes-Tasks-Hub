import { Link } from 'react-router-dom'
import Card from '../components/Card'
import { useLocalStorage } from '../hooks/useLocalStorage'

function getPreview(content, maxLength = 120) {
  const trimmed = content.trim()
  if (!trimmed) return 'No content'
  if (trimmed.length <= maxLength) return trimmed
  return `${trimmed.slice(0, maxLength)}...`
}

export default function NotesList() {
  const [notes] = useLocalStorage('nth-notes', [])

  return (
    <div className="page">
      <div className="page-header page-header-row">
        <div>
          <h1>Notes</h1>
          <p className="muted">Capture and organize your thoughts.</p>
        </div>
        <Link to="/notes/new" className="btn btn-primary">
          New Note
        </Link>
      </div>

      {notes.length === 0 ? (
        <p className="empty-state">
          No notes yet. Create your first note to get started.
        </p>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <Link key={note.id} to={`/notes/${note.id}`} className="note-card-link">
              <Card title={note.title} className="note-card">
                <p className="note-preview">{getPreview(note.content)}</p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
