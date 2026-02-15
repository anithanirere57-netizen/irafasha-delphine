import { Link } from "react-router-dom";

function Team() {
  const teamMembers = [
    { 
      id: 1, 
      name: "John Doe", 
      role: "Frontend Developer", 
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      bio: "Passionate about creating beautiful user interfaces."
    },
    { 
      id: 2, 
      name: "Jane Smith", 
      role: "Backend Developer", 
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
      bio: "Expert in scalable server architectures."
    },
    { 
      id: 3, 
      name: "Mike Johnson", 
      role: "UI/UX Designer", 
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      bio: "Creating intuitive user experiences."
    },
    { 
      id: 4, 
      name: "Sarah Williams", 
      role: "Project Manager", 
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      bio: "Ensuring projects are delivered on time."
    }
  ];

  return (
    <div className="team-page">
      <Link to="/" className="btn-back-home">
        ← Back to Home
      </Link>
      <h1>Our Team</h1>
      <p className="text-center">
        Meet the talented individuals who make everything possible
      </p>
      
      <div className="team-grid">
        {teamMembers.map(member => (
          <div key={member.id} className="team-card">
            <div className="team-avatar-container">
              <img 
                src={member.image} 
                alt={member.name} 
                className="team-avatar"
              />
              <span className="team-social">🔗</span>
            </div>
            <h3>{member.name}</h3>
            <p className="team-role">{member.role}</p>
            <p className="team-bio">{member.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Team;
