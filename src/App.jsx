import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Notes from "./pages/Notes"
import './App.css'

function App() {
  //const [count, setCount] = useState(0)
  //to check if user is logged in
  const isLoggedIn = localStorage.getItem("token");

  return (
    <div className='dark min-h-screen bg-gray-900 text-gray-100'>
      <Router>
        <Routes>
          <Route path='/signup' element={<Signup />} />
          <Route path='/login' element={<Login />} />
          <Route path='/notes' element={isLoggedIn ? <Notes /> : <Navigate to="/login" />} />
          <Route path='/*' element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App;
