import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import Projects from './pages/Projects';
import EventUpload from './pages/EventUpload';
import VerifyEvents from './pages/VerifyEvents';
import Dashboard from './pages/Dashboard';

export default function App(){
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/projects" element={<Projects/>} />
            <Route path="/upload" element={<EventUpload/>} />
            <Route path="/verify" element={<VerifyEvents/>} />
            <Route path="/dashboard" element={<Dashboard/>} />
          </Routes>
        </main>
       
      </div>
    </BrowserRouter>
  );
}
