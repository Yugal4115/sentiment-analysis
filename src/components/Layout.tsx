import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { Chatbot } from './Chatbot';
import { useAuth } from '../context/AuthContext';

export const Layout: React.FC = () => {
  const { isLoggedIn } = useAuth();

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-primary-deep flex">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col relative">
        <Navbar />
        <main className="flex-1 mt-20 p-8 overflow-y-auto relative z-10">
          <Outlet />
        </main>
      </div>
      <Chatbot />
    </div>
  );
};
