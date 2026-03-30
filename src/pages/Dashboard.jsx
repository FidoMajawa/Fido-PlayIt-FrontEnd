import React, { useState, useEffect } from 'react';
import { Upload, Music, Trash2 } from 'lucide-react';
import axios from '../lib/axios';
import useAuthStore from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Upload State
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [audioFile, setAudioFile] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'artist') {
      navigate('/');
      return;
    }

    fetchMySongs();
  }, [user, navigate]);

  const fetchMySongs = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/songs');
      // Filter songs to only those by this artist
      const mySongs = data.filter(s => s.artistId?._id === user._id);
      setSongs(mySongs);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!audioFile) {
      setError('Please select an audio file');
      return;
    }
    
    setUploading(true);
    setError('');
    setSuccess('');
    
    const formData = new FormData();
    formData.append('title', title);
    formData.append('genre', genre || 'Unknown');
    formData.append('audio', audioFile);
    if (coverFile) {
      formData.append('coverImage', coverFile);
    }

    try {
      await axios.post('/songs', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSuccess('Song uploaded successfully!');
      setTitle('');
      setGenre('');
      setAudioFile(null);
      setCoverFile(null);
      fetchMySongs(); // refresh
    } catch (err) {
      setError(err.response?.data?.message || 'Error uploading song');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this song?")) return;
    try {
      await axios.delete(`/songs/${id}`);
      setSongs(songs.filter(s => s._id !== id));
    } catch (err) {
      console.error("Failed to delete song", err);
    }
  };

  if (loading) return <div className="p-8 text-white">Loading dashboard...</div>;

  return (
    <div className="p-8 pb-32 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-8">Artist Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Upload Form */}
        <div className="bg-gray-900 rounded-xl p-8 border border-gray-800 h-fit">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <Upload size={24} className="text-primary" /> Upload New Track
          </h2>
          
          {error && <div className="bg-red-500/20 text-red-500 p-3 rounded mb-4 text-sm font-bold">{error}</div>}
          {success && <div className="bg-green-500/20 text-green-500 p-3 rounded mb-4 text-sm font-bold">{success}</div>}
          
          <form onSubmit={handleUpload} className="flex flex-col gap-5">
            <div>
              <label className="text-light text-sm font-bold mb-2 block">Track Title <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full bg-dark border border-gray-700 rounded p-3 text-white focus:border-primary transition outline-none" 
                placeholder="Song Title"
              />
            </div>
            
            <div>
              <label className="text-light text-sm font-bold mb-2 block">Genre</label>
              <input 
                type="text" 
                value={genre}
                onChange={e => setGenre(e.target.value)}
                className="w-full bg-dark border border-gray-700 rounded p-3 text-white focus:border-primary transition outline-none" 
                placeholder="e.g. Pop, Hip-Hop, Indie"
              />
            </div>

            <div>
              <label className="text-light text-sm font-bold mb-2 block">Audio File (MP3/WAV) <span className="text-red-500">*</span></label>
              <input 
                type="file" 
                accept="audio/*"
                required
                onChange={e => setAudioFile(e.target.files[0])}
                className="w-full bg-dark border border-gray-700 rounded p-2 text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-primary file:text-black hover:file:bg-green-400 cursor-pointer" 
              />
            </div>

            <div>
              <label className="text-light text-sm font-bold mb-2 block">Cover Art (Image)</label>
              <input 
                type="file" 
                accept="image/*"
                onChange={e => setCoverFile(e.target.files[0])}
                className="w-full bg-dark border border-gray-700 rounded p-2 text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-gray-700 file:text-white hover:file:bg-gray-600 cursor-pointer" 
              />
            </div>
            
            <button 
              type="submit" 
              disabled={uploading}
              className="mt-4 bg-primary text-black font-bold py-3.5 rounded-full hover:scale-105 transition disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2"
            >
              <Upload size={20} /> {uploading ? 'Uploading...' : 'Publish Track'}
            </button>
          </form>
        </div>

        {/* Existing Tracks */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <Music size={24} className="text-primary" /> My Tracks
          </h2>
          
          <div className="flex flex-col gap-3">
            {songs.length === 0 ? (
              <div className="bg-gray-900 rounded-lg p-6 text-center text-light border border-gray-800">
                You haven't uploaded any tracks yet.
              </div>
            ) : (
              songs.map((song) => (
                <div key={song._id} className="bg-gray-900 border border-gray-800 rounded-lg p-3 flex items-center gap-4 hover:bg-gray-800 transition group">
                  {song.coverImageUrl ? (
                    <img src={`http://localhost:5000${song.coverImageUrl}`} alt="Cover" className="w-12 h-12 rounded object-cover shadow-md" />
                  ) : (
                    <div className="w-12 h-12 bg-gray-800 rounded flex items-center justify-center shadow-md">
                      <Music size={20} className="text-gray-500" />
                    </div>
                  )}
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-bold truncate">{song.title}</h3>
                    <p className="text-primary text-xs font-semibold">{song.genre}</p>
                  </div>
                  
                  <div className="text-right mr-4 text-light text-sm hidden sm:block font-mono">
                    {song.plays} Plays
                  </div>
                  
                  <button 
                    onClick={() => handleDelete(song._id)}
                    className="p-2 text-gray-500 hover:text-red-500 bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition"
                    title="Delete track"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
