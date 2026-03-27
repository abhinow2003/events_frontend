import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Premium Dummy Data (Simulating a joined response from /registrations and /participants)
  const dummyRegistrations = [
    { id: 101, name: "Sarah Connor", email: "sarah.c@techmail.com", event: "WWDC 2030: Spatial Reality", date: "Oct 12, 2025", status: "Confirmed" },
    { id: 102, name: "David Martinez", email: "david.edge@nightcity.net", event: "Cyberpunk Synthwave Festival", date: "Oct 14, 2025", status: "Pending" },
    { id: 103, name: "Elena Rostova", email: "elena.r@space.org", event: "SpaceX Mars Launch VIP", date: "Oct 15, 2025", status: "Confirmed" },
    { id: 104, name: "James Holden", email: "j.holden@rocinante.co", event: "AI Horizons Summit", date: "Oct 18, 2025", status: "Waitlisted" },
    { id: 105, name: "Alex Chen", email: "achen@university.edu", event: "WWDC 2030: Spatial Reality", date: "Oct 19, 2025", status: "Confirmed" },
  ];

  useEffect(() => {
    // Simulating network delay
    setTimeout(() => {
      setRegistrations(dummyRegistrations);
      setLoading(false);
    }, 800);
  }, []);

  return (
    <>
      <style>{`
        /* Core Reset & Shared Theme */
        :root {
          --bg-color: #000000;
          --glass-bg: rgba(28, 28, 30, 0.4);
          --glass-border: rgba(255, 255, 255, 0.08);
          --text-main: #f5f5f7;
          --text-muted: #86868b;
        }

        .ios-layout {
          min-height: 100vh; width: 100vw; background-color: var(--bg-color); position: relative;
          overflow-x: hidden; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          margin: 0; color: var(--text-main); display: flex; flex-direction: column;
        }

        /* Shared Animations */
        @keyframes float-slow { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(20px, -30px) scale(1.05); } }
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(20px); filter: blur(5px); } to { opacity: 1; transform: translateY(0); filter: blur(0); } }

        /* Shared Aurora Background */
        .aurora-container { position: fixed; width: 100vw; height: 100vh; z-index: 0; pointer-events: none; }
        .aurora-1 { position: absolute; top: -10%; left: -10%; width: 50vw; height: 50vw; background: radial-gradient(circle, rgba(147, 51, 234, 0.15) 0%, rgba(0,0,0,0) 60%); filter: blur(80px); animation: float-slow 20s ease-in-out infinite; }
        .aurora-2 { position: absolute; bottom: -10%; right: -10%; width: 60vw; height: 60vw; background: radial-gradient(circle, rgba(14, 165, 233, 0.1) 0%, rgba(0,0,0,0) 60%); filter: blur(100px); animation: float-slow 25s ease-in-out infinite reverse; }

        /* Shared Glass Header */
        .glass-header {
          position: fixed; top: 20px; left: 50%; transform: translateX(-50%); width: 90%; max-width: 1200px;
          display: flex; justify-content: space-between; align-items: center; padding: 12px 24px;
          background: var(--glass-bg); backdrop-filter: saturate(180%) blur(20px); -webkit-backdrop-filter: saturate(180%) blur(20px);
          border: 1px solid var(--glass-border); border-radius: 100px; z-index: 100;
        }
        .logo-text { font-weight: 700; font-size: 1.2rem; cursor: pointer; letter-spacing: -0.5px; }
        .nav-actions { display: flex; gap: 15px; align-items: center; }
        .nav-btn { background: transparent; color: var(--text-main); border: none; font-size: 0.95rem; font-weight: 500; cursor: pointer; padding: 8px 16px; border-radius: 20px; transition: all 0.2s ease; }
        .nav-btn:hover { background: rgba(255, 255, 255, 0.1); }
        .nav-btn.active { background: rgba(255,255,255,0.15); box-shadow: inset 0 0 0 1px rgba(255,255,255,0.2); }

        /* --- Admin Dashboard Specific Styles --- */
        .dashboard-content {
          flex: 1; padding: 120px 5% 60px 5%; z-index: 10; max-width: 1200px; margin: 0 auto; width: 100%; box-sizing: border-box;
        }

        .page-title { font-size: 2.5rem; font-weight: 800; margin-bottom: 5px; letter-spacing: -1px; animation: fade-in-up 0.4s ease-out; }
        .page-subtitle { color: var(--text-muted); font-size: 1.1rem; margin-bottom: 40px; animation: fade-in-up 0.5s ease-out; }

        /* Stats Grid */
        .stats-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 40px;
        }

        .stat-card {
          background: rgba(20, 20, 22, 0.6); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
          border: 1px solid var(--glass-border); border-radius: 20px; padding: 24px;
          animation: fade-in-up 0.6s ease-out both; box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .stat-title { color: var(--text-muted); font-size: 0.9rem; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px; }
        .stat-value { font-size: 2.5rem; font-weight: 700; color: #fff; margin: 0; }

        /* Data Table Container */
        .table-container {
          background: rgba(20, 20, 22, 0.6); backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
          border: 1px solid var(--glass-border); border-radius: 24px; padding: 20px; overflow-x: auto;
          animation: fade-in-up 0.8s ease-out both; box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }

        .admin-table { width: 100%; border-collapse: collapse; text-align: left; }
        .admin-table th { color: var(--text-muted); font-weight: 600; font-size: 0.9rem; padding: 16px; border-bottom: 1px solid var(--glass-border); }
        .admin-table td { padding: 16px; border-bottom: 1px solid rgba(255,255,255,0.03); color: #e4e4e7; font-size: 0.95rem; transition: background 0.2s; }
        .admin-table tbody tr:hover td { background: rgba(255,255,255,0.03); }
        .admin-table tbody tr:last-child td { border-bottom: none; }

        /* Status Badges */
        .badge { padding: 6px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 600; display: inline-block; }
        .badge.confirmed { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.3); }
        .badge.pending { background: rgba(234, 179, 8, 0.15); color: #facc15; border: 1px solid rgba(234, 179, 8, 0.3); }
        .badge.waitlisted { background: rgba(168, 85, 247, 0.15); color: #c084fc; border: 1px solid rgba(168, 85, 247, 0.3); }

        .loading-text { text-align: center; color: var(--text-muted); padding: 40px; font-size: 1.1rem; }
      `}</style>

      <div className="ios-layout">
        <div className="aurora-container">
          <div className="aurora-1"></div>
          <div className="aurora-2"></div>
        </div>

        <header className="glass-header">
          <div className="logo-text" onClick={() => navigate('/')}>EventOS</div>
          <nav className="nav-actions">
            <button className="nav-btn active">Admin</button>
            <button className="nav-btn" onClick={() => navigate('/events')}>View Events</button>
            <button className="nav-btn" onClick={() => navigate('/register')}>Register</button>
          </nav>
        </header>

        <main className="dashboard-content">
          <h1 className="page-title">Command Center</h1>
          <p className="page-subtitle">Real-time event analytics and registration management.</p>

          {/* KPI Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card" style={{ animationDelay: '0.1s' }}>
              <div className="stat-title">Total Registrations</div>
              <div className="stat-value">{loading ? '-' : '1,248'}</div>
            </div>
            <div className="stat-card" style={{ animationDelay: '0.2s' }}>
              <div className="stat-title">Active Events</div>
              <div className="stat-value">{loading ? '-' : '4'}</div>
            </div>
            <div className="stat-card" style={{ animationDelay: '0.3s' }}>
              <div className="stat-title">System Status</div>
              <div className="stat-value" style={{ color: '#4ade80', fontSize: '1.8rem', marginTop: '10px' }}>🟢 Online</div>
            </div>
          </div>

          {/* Registrations Data Table */}
          <div className="table-container" style={{ animationDelay: '0.4s' }}>
            {loading ? (
              <div className="loading-text">Decrypting secure database...</div>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Participant ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Event Subscribed</th>
                    <th>Date Registered</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {registrations.map((reg) => (
                    <tr key={reg.id}>
                      <td style={{ color: '#86868b' }}>#{reg.id}</td>
                      <td style={{ fontWeight: '500', color: '#fff' }}>{reg.name}</td>
                      <td>{reg.email}</td>
                      <td>{reg.event}</td>
                      <td>{reg.date}</td>
                      <td>
                        <span className={`badge ${reg.status.toLowerCase()}`}>
                          {reg.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default AdminDashboard;