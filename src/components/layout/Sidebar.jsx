import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, Library, PlusCircle, Heart } from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';

const Sidebar = () => {
  const { user } = useAuthStore();

  return (
    <div className="w-64 bg-darker flex flex-col p-6 h-full text-light">
      <div className="flex items-center gap-2 text-white font-bold text-2xl mb-8 -ml-1">
        <span className="text-primary text-3xl">▶</span> Fido PlayIt
      </div>
      
      <div className="flex flex-col gap-4 mb-8 font-bold">
        <NavLink to="/" className={({isActive}) => `flex flex-row items-center gap-4 hover:text-white transition duration-300 ${isActive ? 'text-white' : ''}`}>
          <Home size={26} /> Home
        </NavLink>
        <NavLink to="/search" className={({isActive}) => `flex flex-row items-center gap-4 hover:text-white transition duration-300 ${isActive ? 'text-white' : ''}`}>
          <Search size={26} /> Search
        </NavLink>
        <NavLink to="/library" className={({isActive}) => `flex flex-row items-center gap-4 hover:text-white transition duration-300 ${isActive ? 'text-white' : ''}`}>
          <Library size={26} /> Your Library
        </NavLink>
      </div>

      <div className="flex flex-col gap-4 mt-6 font-bold">
        <button className="flex flex-row items-center gap-4 hover:text-white transition duration-300 text-left cursor-pointer">
          <PlusCircle size={26} /> Create Playlist
        </button>
        <NavLink to="/liked-songs" className={({isActive}) => `flex flex-row items-center gap-4 hover:text-white transition duration-300 ${isActive ? 'text-white' : ''}`}>
          <Heart size={26} className="text-white bg-gradient-to-br from-indigo-500 to-blue-300 p-1.5 rounded" /> Liked Songs
        </NavLink>
      </div>
      
      <hr className="border-gray-800 my-4" />
      
      {/* Playlists List */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-3 font-semibold text-sm">
        <p className="truncate hover:text-white cursor-pointer transition">Chill Vibes</p>
        <p className="truncate hover:text-white cursor-pointer transition">Workout 2026</p>
      </div>
    </div>
  );
};

export default Sidebar;
