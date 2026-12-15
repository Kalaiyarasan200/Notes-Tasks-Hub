import { Link } from 'react-router-dom'
import Card from '../components/Card'
import { useLocalStorage } from '../hooks/useLocalStorage'

export default function Dashboard() {
  const [tasks] = useLocalStorage('nth-tasks', [])
  const [notes] = useLocalStorage('nth-notes', [])

  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.completed).length
  const totalNotes = notes.length

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p className="muted">Overview of your tasks and notes.</p>
      </div>

      <div className="dashboard-grid">
        <Card title="Total Tasks">
          <p className="stat-value">{totalTasks}</p>
          <Link to="/tasks" className="card-link">
            View all tasks
          </Link>
        </Card>

        <Card title="Completed Tasks">
          <p className="stat-value">{completedTasks}</p>
          <Link to="/tasks?filter=completed" className="card-link">
            View completed
          </Link>
        </Card>

        <Card title="Total Notes">
          <p className="stat-value">{totalNotes}</p>
          <Link to="/notes" className="card-link">
            Browse notes
          </Link>
        </Card>
      </div>
    </div>
  )
}
