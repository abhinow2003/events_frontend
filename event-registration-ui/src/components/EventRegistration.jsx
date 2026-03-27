import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const EventRegistration = () => {
  const navigate = useNavigate();
  
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', college: '', eventId: ''
  });
  
  const [status, setStatus] = useState({
    loading: false, success: false, error: null
  });

  // 1. Same Dummy Events for the Dropdown
  const dummyEvents = [
    { id: 1, eventName: "WWDC 2030: Spatial Reality", date: "June 10, 2030" },
    { id: 2, eventName: "Cyberpunk Synthwave Festival", date: "Nov 15, 2026" },
    { id: 3, eventName: "SpaceX Mars Launch VIP Viewing", date: "Mar 4, 2027" },
    { id: 4, eventName: "AI Horizons Summit", date: "Sep 22, 2026" }
  ];

  // 2. Load Dummy Events instantly
  useEffect(() => {
    setEvents(dummyEvents);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 3. Fake the Backend Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });

    // Simulate network delay (1.5 seconds)
    setTimeout(() => {
      // Fake Success!
      setStatus({ loading: false, success: true, error: null });
      setFormData({ name: '', email: '', phone: '', college: '', eventId: '' });

      // Auto-hide success message after 4 seconds
      setTimeout(() => setStatus(prev => ({ ...prev, success: false })), 4000);
    }, 1500); 
  };

// ... keep your return ( <> <style>... code exactly the same below this line!

  return (
    <>
      <style>{`
        /* Core Reset & Shared Theme (Matches Home.jsx) */
        :root {
          --bg-color: #000000;
          --glass-bg: rgba(28, 28, 30, 0.4);
          --glass-border: rgba(255, 255, 255, 0.08);
          --text-main: #f5f5f7;
          --text-muted: #86868b;
          --accent: #0ea5e9;
        }

        .ios-layout {
          min-height: 100vh;
          width: 100vw;
          background-color: var(--bg-color);
          position: relative;
          overflow-x: hidden;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          margin: 0;
          color: var(--text-main);
          display: flex;
          flex-direction: column;
        }

        /* Shared Animations */
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, -30px) scale(1.05); }
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); filter: blur(5px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }

        /* Shared Aurora Background */
        .aurora-container {
          position: fixed;
          width: 100vw;
          height: 100vh;
          z-index: 0;
          pointer-events: none;
        }
        .aurora-1 {
          position: absolute; top: 0%; left: -10%; width: 50vw; height: 50vw;
          background: radial-gradient(circle, rgba(147, 51, 234, 0.25) 0%, rgba(0,0,0,0) 60%);
          filter: blur(80px); animation: float-slow 20s ease-in-out infinite;
        }
        .aurora-2 {
          position: absolute; bottom: -10%; right: -10%; width: 60vw; height: 60vw;
          background: radial-gradient(circle, rgba(14, 165, 233, 0.2) 0%, rgba(0,0,0,0) 60%);
          filter: blur(100px); animation: float-slow 25s ease-in-out infinite reverse;
        }

        /* Shared Glass Header */
        .glass-header {
          position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
          width: 90%; max-width: 1200px;
          display: flex; justify-content: space-between; align-items: center;
          padding: 12px 24px; background: var(--glass-bg);
          backdrop-filter: saturate(180%) blur(20px); -webkit-backdrop-filter: saturate(180%) blur(20px);
          border: 1px solid var(--glass-border); border-radius: 100px; z-index: 100;
        }
        .logo-text { font-weight: 700; font-size: 1.2rem; cursor: pointer; letter-spacing: -0.5px; }
        .nav-actions { display: flex; gap: 15px; align-items: center; }
        .nav-btn {
          background: transparent; color: var(--text-main); border: none;
          font-size: 0.95rem; font-weight: 500; cursor: pointer; padding: 8px 16px;
          border-radius: 20px; transition: all 0.2s ease;
        }
        .nav-btn:hover { background: rgba(255, 255, 255, 0.1); }
        .nav-btn.active {
          background: rgba(255,255,255,0.15); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.2);
        }

        /* --- NEW: Form Specific Styles --- */
        .form-container {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 120px 20px 40px 20px; /* Offset for header */
          z-index: 10;
        }

        .glass-form-card {
          width: 100%;
          max-width: 460px;
          padding: 40px;
          background: rgba(20, 20, 22, 0.6);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid var(--glass-border);
          border-radius: 24px;
          box-shadow: 0 30px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1);
          animation: fade-in-up 0.8s ease-out;
        }

        .form-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .form-title {
          font-size: 2rem;
          font-weight: 700;
          margin: 0 0 8px 0;
          letter-spacing: -1px;
        }

        .form-subtitle {
          color: var(--text-muted);
          font-size: 0.95rem;
          margin: 0;
        }

        .input-group {
          margin-bottom: 20px;
        }

        .input-label {
          display: block;
          font-size: 0.85rem;
          font-weight: 500;
          color: #a1a1aa;
          margin-bottom: 8px;
          margin-left: 4px;
        }

        /* 20000 IQ Input Fields */
        .glass-input {
          width: 100%;
          padding: 14px 16px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 14px;
          color: white;
          font-size: 1rem;
          outline: none;
          transition: all 0.3s ease;
          box-sizing: border-box;
          font-family: inherit;
        }

        .glass-input:focus {
          background: rgba(255, 255, 255, 0.08);
          border-color: var(--accent);
          box-shadow: 0 0 0 4px rgba(14, 165, 233, 0.15);
        }

        .glass-input::placeholder {
          color: rgba(255, 255, 255, 0.2);
        }

        /* Customizing the Select Dropdown for Dark Mode */
        select.glass-input option {
          background-color: #1c1c1e;
          color: white;
        }

        .submit-btn {
          width: 100%;
          padding: 16px;
          margin-top: 10px;
          background: #ffffff;
          color: #000000;
          border: none;
          border-radius: 14px;
          font-size: 1.05rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 14px 0 rgba(255, 255, 255, 0.15);
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(255, 255, 255, 0.3);
        }

        .submit-btn:disabled {
          background: rgba(255, 255, 255, 0.2);
          color: rgba(255, 255, 255, 0.5);
          cursor: not-allowed;
          box-shadow: none;
        }

        /* Status Pills */
        .status-pill {
          padding: 12px;
          border-radius: 12px;
          font-size: 0.9rem;
          text-align: center;
          margin-bottom: 20px;
          backdrop-filter: blur(10px);
          animation: fade-in-up 0.3s ease-out;
        }
        .status-success { background: rgba(34, 197, 94, 0.15); border: 1px solid rgba(34, 197, 94, 0.3); color: #4ade80; }
        .status-error { background: rgba(239, 68, 68, 0.15); border: 1px solid rgba(239, 68, 68, 0.3); color: #f87171; }
      `}</style>

      <div className="ios-layout">
        {/* Background Aura */}
        <div className="aurora-container">
          <div className="aurora-1"></div>
          <div className="aurora-2"></div>
        </div>

        {/* Unified Header */}
        <header className="glass-header">
          <div className="logo-text" onClick={() => navigate('/')}>Lyra</div>
          <nav className="nav-actions">
            <button className="nav-btn" onClick={() => navigate('/admin')}>Admin</button>
            <button className="nav-btn" onClick={() => navigate('/events')}>View Events</button>
            <button className="nav-btn active">Register</button>
          </nav>
        </header>

        {/* Main Form Area */}
        <main className="form-container">
          <div className="glass-form-card">
            
            <div className="form-header">
              <h2 className="form-title">Register Now</h2>
              <p className="form-subtitle">Secure your spot in seconds.</p>
            </div>

            {status.success && <div className="status-pill status-success">✨ Registration confirmed successfully!</div>}
            {status.error && <div className="status-pill status-error">{status.error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label className="input-label">Select Event</label>
                <select className="glass-input" name="eventId" value={formData.eventId} onChange={handleChange} required>
                  <option value="" disabled>Choose an available event</option>
                  {events.map(event => (
                    <option key={event.id} value={event.id}>
                      {event.eventName} — {event.date}
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label className="input-label">Full Name</label>
                <input type="text" className="glass-input" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
              </div>

              <div className="input-group">
                <label className="input-label">Email Address</label>
                <input type="email" className="glass-input" name="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
              </div>

              <div className="input-group">
                <label className="input-label">Phone Number</label>
                <input type="tel" className="glass-input" name="phone" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={handleChange} required />
              </div>

              <div className="input-group">
                <label className="input-label">College / University</label>
                <input type="text" className="glass-input" name="college" placeholder="Stanford University" value={formData.college} onChange={handleChange} required />
              </div>

              <button type="submit" className="submit-btn" disabled={status.loading || events.length === 0}>
                {status.loading ? 'Processing...' : 'Complete Registration'}
              </button>
            </form>

          </div>
        </main>
      </div>
    </>
  );
};

export default EventRegistration;