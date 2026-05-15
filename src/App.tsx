import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import EntranceTest from './pages/EntranceTest';
import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import Lessons from './pages/Lessons';
import Tutors from './pages/Tutors';
import Practice from './pages/Practice';

import Roadmap from './pages/Roadmap';
import Pricing from './pages/Pricing';
import Admin from './pages/Admin';

const ProtectedRoute = ({ children, requireTest = true, requireAdmin = false }: { children: React.ReactNode, requireTest?: boolean, requireAdmin?: boolean }) => {
  const { user, profile, loading } = useAuth();
  
  if (loading) return <div className="h-screen w-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  
  if (requireAdmin && !profile?.isAdmin) return <Navigate to="/dashboard" />;

  if (requireTest && !profile?.hasCompletedTest) {
    return <Navigate to="/entrance-test" />;
  }
  
  return <>{children}</>;
};

export default function App() {
  const { user } = useAuth();

  return (
    <Router>
      <div className="min-h-screen bg-[#FDFCFB] font-sans text-[#141414]">
        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
          
          <Route path="/entrance-test" element={
            <ProtectedRoute requireTest={false}>
              <EntranceTest />
            </ProtectedRoute>
          } />
          
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />

          <Route path="/roadmap" element={
            <ProtectedRoute>
              <Roadmap />
            </ProtectedRoute>
          } />
          
          <Route path="/chat" element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          } />
          
          <Route path="/lessons" element={
            <ProtectedRoute>
              <Lessons />
            </ProtectedRoute>
          } />
          
          <Route path="/tutors" element={
            <ProtectedRoute>
              <Tutors />
            </ProtectedRoute>
          } />
          
          <Route path="/practice" element={
            <ProtectedRoute>
              <Practice />
            </ProtectedRoute>
          } />

          <Route path="/pricing" element={
            <ProtectedRoute requireTest={false}>
              <Pricing />
            </ProtectedRoute>
          } />

          <Route path="/adm-master" element={
            <ProtectedRoute requireTest={false} requireAdmin={true}>
              <Admin />
            </ProtectedRoute>
          } />
          
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </Router>
  );
}
