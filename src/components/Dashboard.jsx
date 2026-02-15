import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    { icon: "📚", title: "Online Courses", desc: "Access hundreds of courses from expert instructors" },
    { icon: "🎯", title: "Track Progress", desc: "Monitor your learning journey with detailed analytics" },
    { icon: "🏆", title: "Earn Certificates", desc: "Get recognized certificates upon course completion" }
  ];

  const offers = [
    { icon: "💻", title: "Learn Coding", desc: "Master programming languages with hands-on projects" },
    { icon: "🌐", title: "Web Development", desc: "Build modern websites and web applications" },
    { icon: "📱", title: "Mobile Apps", desc: "Create cross-platform mobile applications" }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon.");
  };

  return (
    <div style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #f0fdfa 100%)', minHeight: '100vh' }}>
      {/* Navbar */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: scrolled ? '12px 0' : '20px 0',
        background: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        boxShadow: scrolled ? '0 4px 30px rgba(0, 0, 0, 0.08)' : 'none',
        transition: 'all 0.3s ease'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              width: '40px',
              height: '40px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '0',
              gap: '5px'
            }}
          >
            <span style={{ width: '25px', height: '3px', background: '#64748b', borderRadius: '2px', transition: 'all 0.3s', transform: menuOpen ? 'translateY(8px) rotate(45deg)' : 'none' }}></span>
            <span style={{ width: '25px', height: '3px', background: '#64748b', borderRadius: '2px', transition: 'all 0.3s', opacity: menuOpen ? 0 : 1 }}></span>
            <span style={{ width: '25px', height: '3px', background: '#64748b', borderRadius: '2px', transition: 'all 0.3s', transform: menuOpen ? 'translateY(-8px) rotate(-45deg)' : 'none' }}></span>
          </button>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          </Link>
        </div>
        {menuOpen && (
          <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'white', padding: '20px', boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Link to="/" style={{ padding: '12px 24px', color: '#1e293b', textDecoration: 'none', fontWeight: '500' }}>Home</Link>
            <Link to="/about" style={{ padding: '12px 24px', color: '#1e293b', textDecoration: 'none', fontWeight: '500' }}>About</Link>
            <Link to="/team" style={{ padding: '12px 24px', color: '#1e293b', textDecoration: 'none', fontWeight: '500' }}>Team</Link>
            <Link to="/contact" style={{ padding: '12px 24px', color: '#1e293b', textDecoration: 'none', fontWeight: '500' }}>Contact</Link>
            <Link to="/register" style={{ padding: '12px 24px', color: '#1e293b', textDecoration: 'none', fontWeight: '500' }}>Register</Link>
            <Link to="/login" style={{ padding: '12px 24px', background: 'linear-gradient(135deg, #0ea5e9, #14b8a6)', color: 'white', borderRadius: '10px', textDecoration: 'none', fontWeight: '600', textAlign: 'center' }}>Login</Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '120px 24px 80px', textAlign: 'center' }}>
        <div style={{ maxWidth: '800px' }}>
          <span style={{ display: 'inline-block', padding: '8px 20px', background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(20, 184, 166, 0.1))', borderRadius: '9999px', fontSize: '0.85rem', fontWeight: '600', color: '#0891b2', marginBottom: '24px', border: '1px solid rgba(14, 165, 233, 0.2)' }}>🚀 Start Learning Today</span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: '800', lineHeight: '1.1', marginBottom: '24px', background: 'linear-gradient(135deg, #1e293b 0%, #0891b2 50%, #0d9488 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Transform Your Future with Online Learning</h1>
          <p style={{ fontSize: '1.25rem', color: '#64748b', marginBottom: '40px', lineHeight: '1.7' }}>Unlock your potential with expert-led courses. Learn at your own pace, anywhere, anytime.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" style={{ padding: '16px 32px', background: 'linear-gradient(135deg, #0ea5e9, #14b8a6)', color: 'white', borderRadius: '12px', textDecoration: 'none', fontWeight: '600', fontSize: '1rem', boxShadow: '0 8px 25px rgba(14, 165, 233, 0.35)' }}>Get Started Free</Link>
            <a href="#about" style={{ padding: '16px 32px', background: 'white', color: '#1e293b', borderRadius: '12px', textDecoration: 'none', fontWeight: '600', fontSize: '1rem', border: '2px solid #e2e8f0' }}>Learn More</a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: '100px 24px', background: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '16px', color: '#1e293b' }}>Why Choose Us?</h2>
            <p style={{ color: '#64748b', fontSize: '1.1rem' }}>Everything you need to succeed in your learning journey</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {features.map((f, i) => (
              <div key={i} style={{ background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.8)', borderRadius: '24px', padding: '40px 32px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.04)' }}>
                <div style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #0ea5e9, #14b8a6)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', margin: '0 auto 24px' }}>{f.icon}</div>
                <h3 style={{ fontSize: '1.35rem', fontWeight: '700', marginBottom: '12px', color: '#1e293b' }}>{f.title}</h3>
                <p style={{ color: '#64748b', lineHeight: '1.6', margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{ padding: '100px 24px', background: 'linear-gradient(135deg, #f0f9ff 0%, #f0fdfa 100%)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '24px', color: '#1e293b' }}>About Musanze</h2>
            <p style={{ color: '#64748b', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '20px' }}>Musanze is a leading online learning platform dedicated to providing high-quality education to learners around the world.</p>
            <p style={{ color: '#64748b', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '32px' }}>With expert instructors, interactive courses, and a supportive community, we're helping thousands of students achieve their goals.</p>
            <div style={{ display: 'flex', gap: '40px' }}>
              <div><div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0ea5e9' }}>500+</div><div style={{ color: '#64748b', fontWeight: '500' }}>Students</div></div>
              <div><div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#14b8a6' }}>50+</div><div style={{ color: '#64748b', fontWeight: '500' }}>Courses</div></div>
              <div><div style={{ fontSize: '2.5rem', fontWeight: '800', color: '#0ea5e9' }}>100+</div><div style={{ color: '#64748b', fontWeight: '500' }}>Instructors</div></div>
            </div>
          </div>
          <div style={{ background: 'white', borderRadius: '24px', padding: '40px', boxShadow: '0 25px 50px rgba(0, 0, 0, 0.08)' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '24px', color: '#1e293b' }}>What We Offer</h3>
            {offers.map((o, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px 0', borderBottom: i < 2 ? '1px solid #e2e8f0' : 'none' }}>
                <div style={{ width: '48px', height: '48px', background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(20, 184, 166, 0.1))', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>{o.icon}</div>
                <div><div style={{ fontWeight: '600', color: '#1e293b' }}>{o.title}</div><div style={{ fontSize: '0.9rem', color: '#64748b' }}>{o.desc}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: '100px 24px', background: 'white' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '16px', color: '#1e293b' }}>Get In Touch</h2>
          <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '40px' }}>Have questions? We'd love to hear from you.</p>
          <form onSubmit={handleSubmit} style={{ background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(20px)', border: '1px solid #e2e8f0', borderRadius: '24px', padding: '40px', textAlign: 'left' }}>
            <div style={{ marginBottom: '20px' }}><label style={{ display: 'block', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Your Name</label><input type="text" placeholder="Enter your name" required style={{ width: '100%', padding: '14px 18px', fontSize: '1rem', border: '2px solid #e2e8f0', borderRadius: '12px', background: '#f8fafc', outline: 'none', boxSizing: 'border-box' }} /></div>
            <div style={{ marginBottom: '20px' }}><label style={{ display: 'block', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Email Address</label><input type="email" placeholder="Enter your email" required style={{ width: '100%', padding: '14px 18px', fontSize: '1rem', border: '2px solid #e2e8f0', borderRadius: '12px', background: '#f8fafc', outline: 'none', boxSizing: 'border-box' }} /></div>
            <div style={{ marginBottom: '24px' }}><label style={{ display: 'block', fontWeight: '600', color: '#475569', marginBottom: '8px' }}>Message</label><textarea placeholder="Your message" rows="4" required style={{ width: '100%', padding: '14px 18px', fontSize: '1rem', border: '2px solid #e2e8f0', borderRadius: '12px', background: '#f8fafc', outline: 'none', resize: 'vertical', fontFamily: 'inherit', boxSizing: 'border-box' }}></textarea></div>
            <button type="submit" style={{ width: '100%', padding: '16px', background: 'linear-gradient(135deg, #0ea5e9, #14b8a6)', color: 'white', border: 'none', borderRadius: '12px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer', boxShadow: '0 8px 25px rgba(14, 165, 233, 0.35)' }}>Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#1e293b', color: 'white', padding: '60px 24px 30px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '40px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '1.5rem', fontWeight: '800', marginBottom: '20px' }}>
              <div style={{ width: '44px', height: '44px', background: 'linear-gradient(135deg, #0ea5e9, #14b8a6)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>M</div>
              MUSANZE
            </div>
            <p style={{ color: '#94a3b8', lineHeight: '1.7' }}>Empowering learners worldwide with quality education.</p>
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '20px' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="#features" style={{ color: '#94a3b8', textDecoration: 'none' }}>Features</a>
              <a href="#about" style={{ color: '#94a3b8', textDecoration: 'none' }}>About</a>
              <a href="#contact" style={{ color: '#94a3b8', textDecoration: 'none' }}>Contact</a>
              <Link to="/login" style={{ color: '#94a3b8', textDecoration: 'none' }}>Login</Link>
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '20px' }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', color: '#94a3b8' }}>
              <div>📧 info@musanze.com</div>
              <div>📱 +250 000 000 000</div>
              <div>📍 Kigali, Rwanda</div>
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '20px' }}>Follow Us</h4>
            <div style={{ display: 'flex', gap: '12px' }}>
              {['📘', '🐦', '📸', '💼'].map((icon, i) => (
                <a key={i} href="#" style={{ width: '44px', height: '44px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', fontSize: '1.25rem' }}>{icon}</a>
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #334155', paddingTop: '24px', textAlign: 'center', color: '#64748b' }}>© 2024 Musanze. All rights reserved.</div>
      </footer>

      <style>{`* { scroll-behavior: smooth; }`}</style>
    </div>
  );
}

export default Dashboard;
