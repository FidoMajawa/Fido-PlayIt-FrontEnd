import React, { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import axios from '../lib/axios';
import usePlayerStore from '../store/usePlayerStore';

const Home = () => {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { setSong, setQueue } = usePlayerStore();

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const { data } = await axios.get('/songs');
        setSongs(data);
        setQueue(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching songs", error);
        setLoading(false);
      }
    };
    fetchSongs();
  }, [setQueue]);

  const handlePlay = (song) => {
    setSong(song);
  };

  return (
    <div className="p-8 pb-32">
      <h1 className="text-3xl font-bold text-white mb-6">Good evening</h1>
      
      {/* Featured Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="flex items-center bg-gray-800/50 hover:bg-gray-700/50 transition rounded-md overflow-hidden cursor-pointer group">
            <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 flex-shrink-0"></div>
            <span className="font-bold text-white px-4">Daily Mix {i}</span>
            <button className="ml-auto mr-4 opacity-0 group-hover:opacity-100 bg-primary w-10 h-10 rounded-full flex items-center justify-center text-black shadow-lg hover:scale-105 transition">
              <Play size={20} fill="currentColor" className="ml-1" />
            </button>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-white mb-6 hover:underline cursor-pointer">Made For You</h2>
      
      {loading ? (
        <div className="text-white">Loading latest hits...</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {songs.length > 0 ? songs.map((song) => (
            <div 
              key={song._id} 
              className="bg-gray-900 p-4 rounded-md hover:bg-gray-800 transition cursor-pointer group relative"
              onClick={() => handlePlay(song)}
            >
              <div className="relative mb-4">
                {song.coverImageUrl ? (
                  <img src={`http://localhost:5000${song.coverImageUrl}`} alt={song.title} className="w-full aspect-square object-cover rounded-md shadow-lg" />
                ) : (
                  <div className="w-full aspect-square bg-gray-800 rounded-md shadow-lg"></div>
                )}
                <button className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 bg-primary w-12 h-12 rounded-full flex flex-col items-center justify-center text-black shadow-xl hover:scale-105 transition translate-y-2 group-hover:translate-y-0">
                  <Play size={24} fill="currentColor" className="ml-1" />
                </button>
              </div>
              <h3 className="font-bold text-white truncate">{song.title}</h3>
              <p className="text-sm text-light mt-1 truncate">{song.artistId?.username || 'Unknown Artist'}</p>
            </div>
          )) : (
            <div className="text-light col-span-full">No songs uploaded yet. Be the first to upload!</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
