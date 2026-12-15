export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="task-item">
      <label className="task-label">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className={task.completed ? 'task-text completed' : 'task-text'}>
          {task.text}
        </span>
      </label>

      <div className="task-actions">
        <span className="badge">{task.category}</span>
        <button
          type="button"
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete task ${task.text}`}
        >
          Delete
        </button>
      </div>
    </li>
  )
}
