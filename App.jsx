import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/LoginPage'
import Register from './pages/RegisterPage'
import './App.css'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/*" element={<css />} />
    </Routes>
  )
}

export default App
