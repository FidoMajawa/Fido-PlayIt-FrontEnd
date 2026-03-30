import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from '../lib/axios';
import useAuthStore from '../store/useAuthStore';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('listener');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setCredentials = useAuthStore(state => state.setCredentials);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const { data } = await axios.post('/auth/register', { username, email, password, role });
      setCredentials(data, data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center absolute inset-0 z-50">
      <div className="w-full max-w-lg bg-dark p-12 rounded-xl border border-gray-800">
        <div className="flex justify-center mb-6">
          <h1 className="text-3xl font-bold text-white flex items-center gap-2"><span className="text-primary">▶</span> Fido PlayIt</h1>
        </div>
        
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Sign up to start listening</h2>
        
        {error && <div className="bg-red-500/20 text-red-500 p-3 rounded mb-6 text-sm text-center font-bold">{error}</div>}
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-white font-bold text-sm">What's your email address?</label>
            <input 
              type="email" 
              required
              placeholder="Enter your email."
              className="bg-transparent border border-gray-600 rounded p-3 text-white focus:outline-none focus:border-white transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-white font-bold text-sm">Create a password</label>
            <input 
              type="password" 
              required
              placeholder="Create a password."
              className="bg-transparent border border-gray-600 rounded p-3 text-white focus:outline-none focus:border-white transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-white font-bold text-sm">What should we call you?</label>
            <input 
              type="text" 
              required
              placeholder="Enter a profile name."
              className="bg-transparent border border-gray-600 rounded p-3 text-white focus:outline-none focus:border-white transition"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-white font-bold text-sm">Account Type</label>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              className="bg-transparent border border-gray-600 rounded p-3 text-white focus:outline-none focus:border-white transition [&>option]:bg-dark"
            >
              <option value="listener">Listener</option>
              <option value="artist">Artist</option>
            </select>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="bg-primary text-black font-bold rounded-full py-4 mt-6 hover:scale-105 hover:bg-green-400 transition"
          >
            {loading ? 'Signing up...' : 'Sign Up'}
          </button>
        </form>
        
        <div className="text-center mt-8">
          <span className="text-light">Have an account? </span>
          <Link to="/login" className="text-white font-bold hover:text-primary hover:underline transition">Log in.</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
