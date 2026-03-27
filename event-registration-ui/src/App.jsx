import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import your components
import Home from "./components/Home";
import EventRegistration from "./components/EventRegistration";
import ViewEvents from './components/ViewEvents';
import AdminDashboard from './components/AdminDashboard';

function App() {
  return (
    // Router wraps the whole app to enable navigation
    <Router>
      <Routes>
        {/* The Home Page */}
        <Route path="/" element={<Home />} />
        
        {/* The Registration Page (from our previous steps) */}
        <Route path="/register" element={<EventRegistration />} />
        <Route path="/events" element={<ViewEvents />} />
        <Route path="/admin" element={<AdminDashboard />} />
        {/* Placeholders for pages we haven't built yet */}
        <Route path="/admin" element={<h2 style={{ textAlign: 'center', marginTop: '50px' }}>Admin Dashboard (Coming Soon)</h2>} />
      </Routes>
    </Router>
  );
}

export default App;