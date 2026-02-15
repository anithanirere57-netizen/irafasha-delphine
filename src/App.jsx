import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./components/Dashboard.jsx";
import About from "./components/About.jsx";
import Team from "./components/Team.jsx";
import Contact from "./components/Contact.jsx";
import Register from "./components/Register.jsx";
import Login from "./components/Login.jsx";
import "./App.css";

function AppLayout() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';
  
  return (
    <div className="app-layout">
      {!isAuthPage && <Navbar />}
      <main className={`main-content ${isAuthPage ? 'no-sidebar' : ''}`}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
