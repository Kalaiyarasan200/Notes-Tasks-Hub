import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import TaskForm, { TASK_CATEGORIES } from '../components/TaskForm'
import TaskItem from '../components/TaskItem'
import { useLocalStorage } from '../hooks/useLocalStorage'

const FILTER_OPTIONS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
  ...TASK_CATEGORIES.map((category) => ({
    key: category.toLowerCase(),
    label: category,
  })),
]

export default function Tasks() {
  const [tasks, setTasks] = useLocalStorage('nth-tasks', [])
  const [searchParams, setSearchParams] = useSearchParams()

  const rawFilter = (searchParams.get('filter') || 'all').toLowerCase()
  const activeFilter = FILTER_OPTIONS.some((opt) => opt.key === rawFilter)
    ? rawFilter
    : 'all'

  function handleFilterChange(filterKey) {
    if (filterKey === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ filter: filterKey })
    }
  }

  function handleAddTask(text, category) {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      category,
      completed: false,
    }
    setTasks((prev) => [newTask, ...prev])
  }

  function handleToggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  function handleDeleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const activeCount = useMemo(
    () => tasks.filter((task) => !task.completed).length,
    [tasks]
  )

  const visibleTasks = useMemo(() => {
    if (activeFilter === 'all') return tasks
    if (activeFilter === 'active') return tasks.filter((t) => !t.completed)
    if (activeFilter === 'completed') return tasks.filter((t) => t.completed)
    return tasks.filter((t) => t.category.toLowerCase() === activeFilter)
  }, [tasks, activeFilter])

  return (
    <div className="page">
      <div className="page-header">
        <h1>Tasks</h1>
        <p className="muted">
          {activeCount} active {activeCount === 1 ? 'task' : 'tasks'} remaining
        </p>
      </div>

      <TaskForm onAddTask={handleAddTask} />

      <div className="filter-bar" role="group" aria-label="Task filters">
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.key}
            type="button"
            className={
              activeFilter === option.key
                ? 'btn btn-filter active'
                : 'btn btn-filter'
            }
            onClick={() => handleFilterChange(option.key)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {tasks.length === 0 ? (
        <p className="empty-state">No tasks yet. Add one above!</p>
      ) : visibleTasks.length === 0 ? (
        <p className="empty-state">No tasks match this filter.</p>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </ul>
      )}
    </div>
  )
}
