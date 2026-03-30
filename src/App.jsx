import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import MusicPlayer from './components/player/MusicPlayer';
import usePlayerStore from './store/usePlayerStore';

import Home from './pages/Home';
import Search from './pages/Search';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Library from './pages/Library';
import Profile from './pages/Profile';
import AdminPanel from './pages/AdminPanel';

function App() {
  const { currentSong } = usePlayerStore();

  return (
    <Router>
      <div className="flex h-screen bg-dark overflow-hidden">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col relative">
          <Topbar />
          
          <div className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-800 to-dark">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/library" element={<Library />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </div>
        </div>
        
        {/* Persistent Player */}
        <MusicPlayer />
      </div>
    </Router>
  );
}

export default App;
