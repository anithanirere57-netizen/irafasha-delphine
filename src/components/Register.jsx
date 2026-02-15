import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      
      if (data.status === "success") {
        alert("Registration successful! Please login.");
        navigate("/login");
      } else {
        setError(data.message || "Registration failed. Please try again.");
      }
    } catch (err) {
      console.error("Registration error:", err);
      setError("Unable to connect to server. Please make sure the backend is running on port 3000.");
    }
    setLoading(false);
  };

  const pageStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px',
    background: 'linear-gradient(135deg, #f0f9ff 0%, #f0fdfa 100%)'
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.8)',
    borderRadius: '24px',
    padding: '48px 40px',
    width: '100%',
    maxWidth: '440px',
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.08)'
  };

  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    marginBottom: '32px'
  };

  const logoIconStyle = {
    width: '56px',
    height: '56px',
    background: 'linear-gradient(135deg, #0ea5e9, #14b8a6)',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    boxShadow: '0 8px 20px rgba(14, 165, 233, 0.3)'
  };

  const titleStyle = {
    fontSize: '1.75rem',
    fontWeight: '700',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: '8px'
  };

  const subtitleStyle = {
    color: '#64748b',
    textAlign: 'center',
    marginBottom: '32px',
    fontSize: '1rem'
  };

  const errorStyle = {
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.2)',
    borderRadius: '12px',
    padding: '14px 16px',
    marginBottom: '24px',
    color: '#dc2626',
    fontSize: '0.9rem'
  };

  const formGroupStyle = {
    marginBottom: '20px'
  };

  const labelStyle = {
    display: 'block',
    fontWeight: '600',
    color: '#475569',
    marginBottom: '8px',
    fontSize: '0.95rem'
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 18px',
    fontSize: '1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    background: '#f8fafc',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box'
  };

  const buttonStyle = {
    width: '100%',
    padding: '16px',
    background: 'linear-gradient(135deg, #0ea5e9, #14b8a6)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: loading ? 'not-allowed' : 'pointer',
    opacity: loading ? 0.7 : 1,
    boxShadow: '0 8px 25px rgba(14, 165, 233, 0.35)',
    marginTop: '8px'
  };

  const footerStyle = {
    textAlign: 'center',
    marginTop: '28px',
    color: '#64748b',
    fontSize: '0.95rem'
  };

  const linkStyle = {
    color: '#0891b2',
    textDecoration: 'none',
    fontWeight: '600'
  };

  const backStyle = {
    textAlign: 'center',
    marginTop: '20px'
  };

  const backLinkStyle = {
    color: '#64748b',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: '500'
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div style={logoStyle}>
          <div style={logoIconStyle}>M</div>
        </div>
        
        <h1 style={titleStyle}>Create Account</h1>
        <p style={subtitleStyle}>Join Musanze and start your learning journey</p>
        
        {error && (
          <div style={errorStyle}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleRegister}>
          <div style={formGroupStyle}>
            <label htmlFor="name" style={labelStyle}>Full Name</label>
            <input 
              type="text" 
              id="name"
              placeholder="Enter your full name" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
              style={inputStyle}
            />
          </div>
          
          <div style={formGroupStyle}>
            <label htmlFor="email" style={labelStyle}>Email Address</label>
            <input 
              type="email" 
              id="email"
              placeholder="Enter your email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              style={inputStyle}
            />
          </div>
          
          <div style={formGroupStyle}>
            <label htmlFor="password" style={labelStyle}>Password</label>
            <input 
              type="password" 
              id="password"
              placeholder="Create a password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              style={inputStyle}
            />
          </div>
          
          <button 
            type="submit" 
            style={buttonStyle}
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>
        
        <p style={footerStyle}>
          Already have an account?{" "}
          <Link to="/login" style={linkStyle}>Sign in</Link>
        </p>
        
        <div style={backStyle}>
          <Link to="/" style={backLinkStyle}>← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
