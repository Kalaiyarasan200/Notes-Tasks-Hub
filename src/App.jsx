import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import EditNote from './pages/EditNote'
import NewNote from './pages/NewNote'
import NotFound from './pages/NotFound'
import NoteDetail from './pages/NoteDetail'
import NotesList from './pages/NotesList'
import Settings from './pages/Settings'
import Tasks from './pages/Tasks'
import './App.css'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/notes" element={<NotesList />} />
        <Route path="/notes/new" element={<NewNote />} />
        <Route path="/notes/:id" element={<NoteDetail />} />
        <Route path="/notes/:id/edit" element={<EditNote />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
