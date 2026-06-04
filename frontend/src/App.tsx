import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import StudentProfile from './pages/StudentProfile'
import CollegeSearch from './pages/CollegeSearch'
import GuidanceChat from './pages/GuidanceChat'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <h1>College Admission Guidance AI</h1>
          <ul>
            <li>
              <NavLink to="/" end>
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile">
                Profile
              </NavLink>
            </li>
            <li>
              <NavLink to="/college-search">
                Search
              </NavLink>
            </li>
            <li>
              <NavLink to="/guidance">
                Guidance
              </NavLink>
            </li>
          </ul>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/profile" element={<StudentProfile />} />
            <Route path="/college-search" element={<CollegeSearch />} />
            <Route path="/guidance" element={<GuidanceChat />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App