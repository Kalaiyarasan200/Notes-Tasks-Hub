import { Link } from 'react-router-dom'
import Card from '../components/Card'

export default function NotFound() {
  return (
    <div className="page">
      <Card title="404 - Page Not Found">
        <p className="muted">
          Sorry, we could not find the page you requested.
        </p>
        <div className="form-actions">
          <Link to="/" className="btn btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </Card>
    </div>
  )
}
