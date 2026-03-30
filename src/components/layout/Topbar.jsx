import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';

const Topbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  return (
    <div className="h-16 flex items-center justify-between px-8 bg-dark/90 sticky top-0 z-10 backdrop-blur-md">
      <div className="flex gap-4">
        <button onClick={() => navigate(-1)} className="bg-black/50 p-1.5 rounded-full text-light hover:text-white transition">
          <ChevronLeft size={26} />
        </button>
        <button onClick={() => navigate(1)} className="bg-black/50 p-1.5 rounded-full text-light hover:text-white transition">
          <ChevronRight size={26} />
        </button>
      </div>
      
      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-3">
            <button className="bg-white text-black px-4 py-1.5 text-sm rounded-full font-bold hover:scale-105 transition hidden md:block">Explore Premium</button>
            <div className="group relative">
              <button className="flex items-center justify-center bg-black/50 w-9 h-9 border-4 border-transparent hover:border-black rounded-full text-white hover:bg-gray-800 transition">
                {user.profileImage ? <img src={user.profileImage} alt="User" className="w-full h-full object-cover rounded-full" /> : <User size={20} />}
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-gray-900 rounded-md shadow-lg hidden group-hover:block border border-gray-800">
                <div className="py-1 text-sm text-gray-300 font-semibold">
                  <div className="px-4 py-3 border-b border-gray-800 select-none text-white">Hi, {user.username}</div>
                  <button onClick={() => navigate('/profile')} className="block w-full text-left px-4 py-3 hover:bg-gray-800 hover:text-white">Profile</button>
                  {user.role === 'artist' && <button onClick={() => navigate('/dashboard')} className="block w-full text-left px-4 py-3 hover:bg-gray-800 hover:text-white">Artist Dashboard</button>}
                  <button onClick={() => { logout(); navigate('/login'); }} className="block w-full text-left px-4 py-3 hover:bg-gray-800 hover:text-white border-t border-gray-800">Log out</button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex gap-2">
            <button onClick={() => navigate('/register')} className="font-bold text-light hover:text-white hover:scale-105 transition px-4 py-2">Sign up</button>
            <button onClick={() => navigate('/login')} className="bg-white text-black px-8 py-3 rounded-full font-bold hover:scale-105 transition">Log in</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Topbar;
