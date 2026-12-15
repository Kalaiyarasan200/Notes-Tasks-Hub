import Card from '../components/Card'
import { useTheme } from '../context/ThemeContext'

export default function Settings() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="page">
      <div className="page-header">
        <h1>Settings</h1>
        <p className="muted">Customize your workspace preferences.</p>
      </div>

      <Card title="Appearance">
        <div className="setting-row">
          <div>
            <strong>Theme</strong>
            <p className="muted">
              Current theme: {theme === 'dark' ? 'Dark' : 'Light'}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={toggleTheme}
          >
            Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
          </button>
        </div>
      </Card>
    </div>
  )
}
