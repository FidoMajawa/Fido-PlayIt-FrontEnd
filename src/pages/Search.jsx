import React, { useState, useEffect } from 'react';
import { Search as SearchIcon, Play } from 'lucide-react';
import axios from '../lib/axios';
import usePlayerStore from '../store/usePlayerStore';

const Search = () => {
  const [query, setQuery] = useState('');
  const [songs, setSongs] = useState([]);
  const { setSong, setQueue } = usePlayerStore();

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const { data } = await axios.get('/songs');
        setSongs(data);
        setQueue(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchSongs();
  }, [setQueue]);

  const filteredSongs = songs.filter(song => 
    song.title.toLowerCase().includes(query.toLowerCase()) || 
    (song.artistId?.username && song.artistId.username.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="p-8 pb-32">
      <div className="relative mb-8 max-w-md">
        <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input 
          type="text" 
          placeholder="What do you want to play?" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-white text-black pl-12 pr-4 py-3 rounded-full font-medium focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <h2 className="text-2xl font-bold text-white mb-6">Browse all</h2>
      
      {query ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {filteredSongs.map((song) => (
             <div 
               key={song._id} 
               className="bg-gray-900 p-4 rounded-md hover:bg-gray-800 transition cursor-pointer group relative"
               onClick={() => setSong(song)}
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
          ))}
          {filteredSongs.length === 0 && <p className="text-light col-span-full">No results found for "{query}"</p>}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {/* Genre Cards placeholder */}
          {['Pop', 'Hip-Hop', 'Rock', 'Latin', 'Dance', 'Afrobeat', 'R&B', 'K-Pop', 'Indie', 'Jazz'].map((genre, i) => (
            <div key={i} className="aspect-square bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg p-4 font-bold text-white text-xl relative overflow-hidden flex items-start">
              {genre}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-black/20 rounded-full rotate-45"></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Search;
