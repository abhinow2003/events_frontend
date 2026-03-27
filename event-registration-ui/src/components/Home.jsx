import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        /* Core Reset & Fonts */
        :root {
          --bg-color: #000000;
          --glass-bg: rgba(28, 28, 30, 0.4);
          --glass-border: rgba(255, 255, 255, 0.08);
          --text-main: #f5f5f7;
          --text-muted: #86868b;
        }

        .ios-layout {
          min-height: 100vh;
          width: 100vw;
          background-color: var(--bg-color);
          position: relative;
          overflow: hidden;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          margin: 0;
          color: var(--text-main);
          display: flex;
          flex-direction: column;
        }

        /* 20000 IQ Animations */
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }

        @keyframes float-medium {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-40px, 30px) scale(1.05); }
        }

        @keyframes text-shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); filter: blur(10px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }

        /* Aurora Glowing Background (The Apple Secret) */
        .aurora-container {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 0;
          pointer-events: none;
        }

        .aurora-1 {
          position: absolute;
          top: -10%;
          left: -10%;
          width: 50vw;
          height: 50vw;
          background: radial-gradient(circle, rgba(147, 51, 234, 0.4) 0%, rgba(0,0,0,0) 60%);
          filter: blur(80px);
          animation: float-slow 20s ease-in-out infinite;
        }

        .aurora-2 {
          position: absolute;
          bottom: -20%;
          right: -10%;
          width: 60vw;
          height: 60vw;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, rgba(0,0,0,0) 60%);
          filter: blur(100px);
          animation: float-medium 25s ease-in-out infinite reverse;
        }

        .aurora-3 {
          position: absolute;
          top: 30%;
          left: 40%;
          width: 40vw;
          height: 40vw;
          background: radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, rgba(0,0,0,0) 60%);
          filter: blur(90px);
          animation: float-slow 15s ease-in-out infinite;
        }

        /* Top Right Glass Header */
        .glass-header {
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          width: 90%;
          max-width: 1200px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 24px;
          background: var(--glass-bg);
          backdrop-filter: saturate(180%) blur(20px);
          -webkit-backdrop-filter: saturate(180%) blur(20px);
          border: 1px solid var(--glass-border);
          border-radius: 100px; /* Pill shape */
          z-index: 100;
          animation: fade-in-up 1s ease-out;
        }

        .logo-text {
          font-weight: 700;
          font-size: 1.2rem;
          letter-spacing: -0.5px;
          cursor: pointer;
        }

        .nav-actions {
          display: flex;
          gap: 15px;
          align-items: center;
        }

        /* Premium Nav Buttons */
        .nav-btn {
          background: transparent;
          color: var(--text-main);
          border: none;
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          padding: 8px 16px;
          border-radius: 20px;
          transition: all 0.2s ease;
        }

        .nav-btn:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .nav-btn.primary {
          background: #ffffff;
          color: #000000;
          font-weight: 600;
          box-shadow: 0 4px 14px 0 rgba(255, 255, 255, 0.25);
        }

        .nav-btn.primary:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 20px rgba(255, 255, 255, 0.4);
        }

        /* Hero Body Section */
        .hero-body {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          z-index: 10;
          padding: 0 20px;
          margin-top: 80px; /* Offset for fixed header */
        }

        .hero-title {
          font-size: clamp(3rem, 8vw, 6rem);
          font-weight: 800;
          letter-spacing: -2px;
          margin: 0;
          background: linear-gradient(
            to right,
            #ffffff 20%,
            #a1a1aa 40%,
            #a1a1aa 60%,
            #ffffff 80%
          );
          background-size: 200% auto;
          color: #000;
          background-clip: text;
          text-fill-color: transparent;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: text-shimmer 6s linear infinite, fade-in-up 1s ease-out 0.2s both;
        }

        .hero-subtitle {
          font-size: clamp(1.2rem, 3vw, 1.8rem);
          color: var(--text-muted);
          max-width: 600px;
          margin: 20px 0 40px 0;
          font-weight: 400;
          line-height: 1.4;
          animation: fade-in-up 1s ease-out 0.4s both;
        }

        .hero-cta {
          padding: 18px 40px;
          font-size: 1.2rem;
          font-weight: 600;
          color: white;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          border-radius: 30px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
          animation: fade-in-up 1s ease-out 0.6s both;
        }

        .hero-cta:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.4);
          transform: translateY(-2px);
          box-shadow: 0 10px 30px -10px rgba(255, 255, 255, 0.3);
        }
      `}</style>

      <div className="ios-layout">
        {/* The Glowing Aurora Orbs */}
        <div className="aurora-container">
          <div className="aurora-1"></div>
          <div className="aurora-2"></div>
          <div className="aurora-3"></div>
        </div>

        {/* Top Floating Glass Header */}
        <header className="glass-header">
          <div className="logo-text" onClick={() => navigate('/')}>
            Lyra
          </div>
          <nav className="nav-actions">
            <button className="nav-btn" onClick={() => navigate('/admin')}>Admin</button>
            <button className="nav-btn" onClick={() => navigate('/events')}>View Events</button>
            <button className="nav-btn primary" onClick={() => navigate('/register')}>Register</button>
          </nav>
        </header>

        {/* Main Hero Content */}
        <main className="hero-body">
          <h1 className="hero-title">Lyra Events.</h1>
          <p className="hero-subtitle">
            Experience event registration engineered for the future. Seamless, beautiful, and incredibly fast.
          </p>
          <button className="hero-cta" onClick={() => navigate('/events')}>
            Discover Events
          </button>
        </main>
      </div>
    </>
  );
};

export default Home;