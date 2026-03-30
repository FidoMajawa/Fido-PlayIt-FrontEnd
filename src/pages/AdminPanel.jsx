import React, { useEffect, useState } from 'react';
import useAuthStore from '../store/useAuthStore';
import axios from '../lib/axios';
import { Trash2, Shield } from 'lucide-react';

const AdminPanel = () => {
  const { user } = useAuthStore();
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    if (user && user.role === 'admin') {
      axios.get('/songs').then(res => setSongs(res.data));
    }
  }, [user]);

  if (!user || user.role !== 'admin') {
    return <div className="p-8 text-white text-xl font-bold flex flex-col items-center justify-center h-full">Access Denied. Admins only.</div>;
  }

  const handleDelete = async (id) => {
    if (!window.confirm("Admin forced delete?")) return;
    try {
      await axios.delete(`/songs/${id}`);
      setSongs(songs.filter(s => s._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-8 pb-32">
      <h1 className="text-4xl font-bold text-white mb-8 flex items-center gap-3">
        <Shield size={36} className="text-red-500" /> Admin Control Panel
      </h1>

      <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
        <table className="w-full text-left text-light">
          <thead className="bg-gray-950 text-white uppercase text-xs border-b border-gray-800">
            <tr>
              <th className="px-6 py-4">Song ID</th>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Artist</th>
              <th className="px-6 py-4">Manage</th>
            </tr>
          </thead>
          <tbody>
            {songs.map(song => (
              <tr key={song._id} className="border-b border-gray-800 hover:bg-gray-800">
                <td className="px-6 py-4 font-mono text-xs">{song._id}</td>
                <td className="px-6 py-4 text-white font-bold">{song.title}</td>
                <td className="px-6 py-4">{song.artistId?.username || 'Unknown'}</td>
                <td className="px-6 py-4">
                  <button onClick={() => handleDelete(song._id)} className="bg-red-500 hover:bg-red-600 text-white p-2 rounded transition">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;
