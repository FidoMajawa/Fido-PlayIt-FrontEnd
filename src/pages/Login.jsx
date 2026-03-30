import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from '../lib/axios';
import useAuthStore from '../store/useAuthStore';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setCredentials = useAuthStore(state => state.setCredentials);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const { data } = await axios.post('/auth/login', { email, password });
      setCredentials(data, data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center absolute inset-0 z-50">
      <div className="w-full max-w-lg bg-dark p-16 rounded-xl pb-24 border border-gray-800">
        <div className="flex justify-center mb-8">
          <h1 className="text-4xl font-bold text-white flex items-center gap-2"><span className="text-primary">▶</span> Fido PlayIt</h1>
        </div>
        
        <h2 className="text-4xl font-bold text-white mb-10 text-center">Log in to Fido PlayIt</h2>
        
        {error && <div className="bg-red-500/20 text-red-500 p-3 rounded mb-6 text-sm text-center font-bold">{error}</div>}
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-white font-bold text-sm">Email address</label>
            <input 
              type="email" 
              required
              placeholder="Email address"
              className="bg-transparent border border-gray-600 rounded p-3.5 text-white focus:outline-none focus:border-white transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-white font-bold text-sm">Password</label>
            <input 
              type="password" 
              required
              placeholder="Password"
              className="bg-transparent border border-gray-600 rounded p-3.5 text-white focus:outline-none focus:border-white transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="bg-primary text-black font-bold rounded-full py-4 mt-4 hover:scale-105 hover:bg-green-400 transition"
          >
            {loading ? 'Logging in...' : 'Log In'}
          </button>
        </form>
        
        <hr className="border-gray-800 my-10" />
        
        <div className="text-center mt-8">
          <span className="text-light">Don't have an account? </span>
          <Link to="/register" className="text-white font-bold hover:text-primary hover:underline transition">Sign up for Fido PlayIt</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
