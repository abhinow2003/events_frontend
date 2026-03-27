import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ViewEvents = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState({ loading: true, error: null });

  // Premium Dummy Data
  const dummyEvents = [
    {
      id: 1,
      eventName: "WWDC 2030: Spatial Reality",
      date: "June 10, 2030",
      time: "10:00 AM",
      venue: "Apple Park, Cupertino",
      description: "Experience the future of spatial computing and neural interfaces. Join developers worldwide for the biggest tech event of the decade."
    },
    {
      id: 2,
      eventName: "Cyberpunk Synthwave Festival",
      date: "November 15, 2026",
      time: "8:00 PM",
      venue: "Neon Hub, Tokyo",
      description: "A 48-hour immersive music and art marathon. Holographic displays, neon aesthetics, and the best synthwave artists on the planet."
    },
    {
      id: 3,
      eventName: "SpaceX Mars Launch VIP Viewing",
      date: "March 4, 2027",
      time: "04:20 AM",
      venue: "Starbase, Texas",
      description: "Witness history as the first crewed Starship departs for the red planet. VIP access includes zero-g simulator rides."
    },
    {
      id: 4,
      eventName: "AI Horizons Summit",
      date: "September 22, 2026",
      time: "9:00 AM",
      venue: "Virtual Event (Global)",
      description: "Explore the bleeding edge of artificial general intelligence. Keynotes from industry leaders on the ethics and future of AI."
    }
  ];

  useEffect(() => {
    // Simulating a network request for that smooth UI loading feel
    setTimeout(() => {
      setEvents(dummyEvents);
      setStatus({ loading: false, error: null });
    }, 800); // 0.8 second delay
  }, []);

  return (
    <>
      <style>{`
        :root { --bg-color: #000000; --glass-bg: rgba(28, 28, 30, 0.4); --glass-border: rgba(255, 255, 255, 0.08); --text-main: #f5f5f7; --text-muted: #86868b; --accent: #0ea5e9; }
        .ios-layout { min-height: 100vh; width: 100vw; background-color: var(--bg-color); position: relative; overflow-x: hidden; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; margin: 0; color: var(--text-main); display: flex; flex-direction: column; }
        @keyframes float-slow { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(20px, -30px) scale(1.05); } }
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(20px); filter: blur(5px); } to { opacity: 1; transform: translateY(0); filter: blur(0); } }
        .aurora-container { position: fixed; width: 100vw; height: 100vh; z-index: 0; pointer-events: none; }
        .aurora-1 { position: absolute; top: 0%; left: -10%; width: 50vw; height: 50vw; background: radial-gradient(circle, rgba(147, 51, 234, 0.25) 0%, rgba(0,0,0,0) 60%); filter: blur(80px); animation: float-slow 20s ease-in-out infinite; }
        .aurora-2 { position: absolute; bottom: -10%; right: -10%; width: 60vw; height: 60vw; background: radial-gradient(circle, rgba(14, 165, 233, 0.2) 0%, rgba(0,0,0,0) 60%); filter: blur(100px); animation: float-slow 25s ease-in-out infinite reverse; }
        .glass-header { position: fixed; top: 20px; left: 50%; transform: translateX(-50%); width: 90%; max-width: 1200px; display: flex; justify-content: space-between; align-items: center; padding: 12px 24px; background: var(--glass-bg); backdrop-filter: saturate(180%) blur(20px); -webkit-backdrop-filter: saturate(180%) blur(20px); border: 1px solid var(--glass-border); border-radius: 100px; z-index: 100; }
        .logo-text { font-weight: 700; font-size: 1.2rem; cursor: pointer; letter-spacing: -0.5px; }
        .nav-actions { display: flex; gap: 15px; align-items: center; }
        .nav-btn { background: transparent; color: var(--text-main); border: none; font-size: 0.95rem; font-weight: 500; cursor: pointer; padding: 8px 16px; border-radius: 20px; transition: all 0.2s ease; }
        .nav-btn:hover { background: rgba(255, 255, 255, 0.1); }
        .nav-btn.active { background: rgba(255,255,255,0.15); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.2); }
        .page-content { flex: 1; padding: 120px 5% 60px 5%; z-index: 10; max-width: 1400px; margin: 0 auto; width: 100%; box-sizing: border-box; }
        .page-title { font-size: 3rem; font-weight: 800; margin-bottom: 10px; letter-spacing: -1px; animation: fade-in-up 0.5s ease-out; }
        .page-subtitle { color: var(--text-muted); font-size: 1.1rem; margin-bottom: 40px; animation: fade-in-up 0.6s ease-out; }
        .events-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px; }
        .event-card { background: rgba(20, 20, 22, 0.6); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px); border: 1px solid var(--glass-border); border-radius: 24px; padding: 24px; transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1); animation: fade-in-up 0.8s ease-out both; display: flex; flex-direction: column; box-shadow: 0 10px 30px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05); }
        .event-card:hover { transform: translateY(-5px); border-color: rgba(255, 255, 255, 0.2); box-shadow: 0 20px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1); }
        .event-title { font-size: 1.4rem; font-weight: 700; margin: 0 0 12px 0; color: #fff; }
        .event-detail { display: flex; align-items: center; gap: 8px; color: #a1a1aa; font-size: 0.95rem; margin-bottom: 8px; }
        .event-description { margin: 16px 0; color: var(--text-muted); font-size: 0.9rem; line-height: 1.5; flex-grow: 1; }
        .card-btn { width: 100%; padding: 12px; background: rgba(255, 255, 255, 0.1); color: white; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 12px; font-size: 0.95rem; font-weight: 600; cursor: pointer; transition: all 0.2s ease; margin-top: auto; }
        .card-btn:hover { background: #ffffff; color: #000000; }
        .status-message { padding: 20px; border-radius: 16px; text-align: center; background: rgba(255,255,255,0.05); backdrop-filter: blur(10px); color: var(--text-muted); font-size: 1.1rem; }
      `}</style>

      <div className="ios-layout">
        <div className="aurora-container">
          <div className="aurora-1"></div>
          <div className="aurora-2"></div>
        </div>

        <header className="glass-header">
          <div className="logo-text" onClick={() => navigate('/')}>Events</div>
          <nav className="nav-actions">
            <button className="nav-btn" onClick={() => navigate('/admin')}>Admin</button>
            <button className="nav-btn active">View Events</button>
            <button className="nav-btn" onClick={() => navigate('/register')}>Register</button>
          </nav>
        </header>

        <main className="page-content">
          <h1 className="page-title">Discover Events</h1>
          <p className="page-subtitle">Find your next big opportunity.</p>

          {status.loading && <div className="status-message">Loading events securely...</div>}

          {!status.loading && (
            <div className="events-grid">
              {events.map((event, index) => (
                <div 
                  className="event-card" 
                  key={event.id}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h3 className="event-title">{event.eventName}</h3>
                  <div className="event-detail"><span>📅</span> {event.date} at {event.time}</div>
                  <div className="event-detail"><span>📍</span> {event.venue}</div>
                  <p className="event-description">{event.description}</p>
                  <button className="card-btn" onClick={() => navigate('/register')}>
                    Register Now
                  </button>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default ViewEvents;