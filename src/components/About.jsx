import { Link } from "react-router-dom";

function About() {
  const values = [
    { icon: "💡", text: "Innovation and Creativity" },
    { icon: "🤝", text: "Integrity and Transparency" },
    { icon: "🎯", text: "Excellence in Everything" },
    { icon: "❤️", text: "Customer-Centric Approach" },
  ];

  return (
    <div className="about-page">
      <Link to="/" className="btn-back-home">
        ← Back to Home
      </Link>
      <div className="about-container">
        <div className="about-header">
          <h1>About Us</h1>
          <p className="about-subtitle">Learn more about our mission and values</p>
        </div>
        
        <div className="about-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop" 
            alt="About Our Company" 
            className="about-image"
          />
        </div>
        
        <div className="about-content">
          <p className="about-intro">
            Welcome to Musanze! We are a dedicated team of professionals committed 
            to providing excellent service and innovative solutions to our clients 
            across Africa and beyond.
          </p>
          
          <p className="about-text">
            Our mission is to create meaningful experiences and deliver value through 
            technology and teamwork. We believe in continuous learning and improvement, 
            and we're passionate about helping our students achieve their goals.
          </p>
        </div>
        
        <div className="about-values">
          <h2>Our Core Values</h2>
          <ul className="values-list">
            {values.map((value, index) => (
              <li key={index} className="value-item">
                <span className="value-icon">{value.icon}</span>
                <span className="value-text">{value.text}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="about-cta">
          <p className="about-cta-text">
            Want to know more about the people behind our success?
          </p>
          <Link to="/team" className="btn-about">
            Meet Our Team
          </Link>
        </div>
      </div>
    </div>
  );
}

export default About;
