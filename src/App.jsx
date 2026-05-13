import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard, { OverviewDashboardView, ResumeUploadView, RoadmapView } from './pages/Dashboard';
import CourseDetails from './pages/CourseDetails';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Refund from './pages/Refund';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import { Navigate } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<OverviewDashboardView />} />
          <Route path="resumes" element={<ResumeUploadView />} />
          <Route path="roadmaps" element={<RoadmapView />} />
          <Route path="assessments" element={<div className="glass-card" style={{ padding: '40px', background: '#fff', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '16px' }}><p>This section is under construction.</p></div>} />
          <Route path="settings" element={<div className="glass-card" style={{ padding: '40px', background: '#fff', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '16px' }}><p>This section is under construction.</p></div>} />
        </Route>
        <Route path="/course/:roleId/:skill" element={<CourseDetails />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/refunds" element={<Refund />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
