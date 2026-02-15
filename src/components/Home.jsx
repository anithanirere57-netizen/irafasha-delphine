import { Link } from "react-router-dom";

function Home() {
  const stats = [
    { number: "500+", label: "Students" },
    { number: "50+", label: "Courses" },
    { number: "100+", label: "Instructors" },
  ];

  return (
    <div className="home-page">
      <div className="hero-content">
        <h1 className="hero-title">Welcome to Musanze</h1>
        <p className="hero-subtitle">
          Empowering learners with innovative solutions for modern education. 
          Join thousands of students advancing their careers with us.
        </p>
        
        <div className="hero-image-container">
          <img 
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=400&fit=crop" 
            alt="Student Learning" 
            className="hero-image"
          />
        </div>
        
        <div className="hero-buttons">
          <Link to="/about">
            <button className="btn btn-primary">Learn More</button>
          </Link>
          <Link to="/register">
            <button className="btn btn-secondary">Get Started</button>
          </Link>
        </div>
        
        <div className="hero-stats">
          {stats.map((stat, index) => (
            <div key={index} className="hero-stat">
              <div className="hero-stat-number">{stat.number}</div>
              <div className="hero-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
