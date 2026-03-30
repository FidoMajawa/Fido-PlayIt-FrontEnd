import React, { useState, useEffect } from 'react';
import { Play, ListMusic, Plus } from 'lucide-react';
import axios from '../lib/axios';
import useAuthStore from '../store/useAuthStore';
import usePlayerStore from '../store/usePlayerStore';
import { useNavigate } from 'react-router-dom';

const Library = () => {
  const { user } = useAuthStore();
  const { setSong, setQueue } = usePlayerStore();
  const navigate = useNavigate();
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchPlaylists = async () => {
      try {
        const { data } = await axios.get('/playlists');
        // Filter out my own playlists or just show them all
        const myPlaylists = data.filter(p => p.userId?._id === user._id);
        setPlaylists(myPlaylists);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlaylists();
  }, [user, navigate]);

  const handleCreatePlaylist = async () => {
    const title = prompt('Enter playlist name:');
    if (!title) return;

    try {
      const { data } = await axios.post('/playlists', { title, visibility: 'public' });
      setPlaylists([...playlists, data]);
    } catch (err) {
      console.error(err);
      alert('Failed to create playlist');
    }
  };

  if (loading) return <div className="p-8 text-white">Loading library...</div>;

  return (
    <div className="p-8 pb-32">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Your Library</h1>
        <button 
          onClick={handleCreatePlaylist}
          className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full font-bold transition"
        >
          <Plus size={20} /> New Playlist
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {/* Liked Songs Tile */}
        <div 
          onClick={() => navigate('/liked-songs')}
          className="col-span-2 sm:col-span-1 bg-gradient-to-br from-indigo-600 to-blue-400 p-6 rounded-md hover:scale-[1.02] shadow-lg transition cursor-pointer flex flex-col justify-end min-h-[200px] relative group"
        >
          <div className="mb-4">
            <p className="text-white font-medium break-words">Your favorite tracks in one place.</p>
          </div>
          <h2 className="text-3xl font-bold text-white">Liked Songs</h2>
          
          <button className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 bg-primary w-12 h-12 rounded-full flex items-center justify-center text-black shadow-xl hover:scale-105 transition translate-y-2 group-hover:translate-y-0">
            <Play size={24} fill="currentColor" className="ml-1" />
          </button>
        </div>

        {/* Playlists */}
        {playlists.map(playlist => (
          <div 
            key={playlist._id} 
            className="bg-gray-900 p-4 rounded-md hover:bg-gray-800 transition cursor-pointer group relative"
            onClick={() => {
              if (playlist.songs.length > 0) {
                setQueue(playlist.songs);
                setSong(playlist.songs[0]);
              }
            }}
          >
            <div className="relative mb-4">
              {playlist.coverImageUrl ? (
                <img src={`http://localhost:5000${playlist.coverImageUrl}`} alt={playlist.title} className="w-full aspect-square object-cover rounded-md shadow-lg" />
              ) : (
                <div className="w-full aspect-square bg-gray-800 flex items-center justify-center rounded-md shadow-lg">
                  <ListMusic size={48} className="text-gray-600" />
                </div>
              )}
              
              <button className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 bg-primary w-12 h-12 rounded-full flex flex-col items-center justify-center text-black shadow-xl hover:scale-105 transition translate-y-2 group-hover:translate-y-0">
                <Play size={24} fill="currentColor" className="ml-1" />
              </button>
            </div>
            <h3 className="font-bold text-white truncate">{playlist.title}</h3>
            <p className="text-sm text-light mt-1 truncate">By {user.username}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Library;
