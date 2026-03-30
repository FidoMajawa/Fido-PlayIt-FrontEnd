import React, { useEffect, useState } from 'react';
import useAuthStore from '../store/useAuthStore';
import { User, Settings } from 'lucide-react';
import axios from '../lib/axios';

const Profile = () => {
  const { user } = useAuthStore();
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await axios.get('/auth/profile');
        setProfileData(data);
      } catch (err) {
        console.error(err);
      }
    };
    if (user) fetchProfile();
  }, [user]);

  if (!user) return <div className="p-8 text-white">Please log in to view profile.</div>;
  if (!profileData) return <div className="p-8 text-white">Loading profile...</div>;

  return (
    <div className="pb-32">
      <div className="bg-gradient-to-b from-gray-700 to-dark p-8 flex items-end gap-6 h-64">
        {profileData.profileImage ? (
          <img src={profileData.profileImage} alt="Profile" className="w-48 h-48 rounded-full shadow-2xl object-cover" />
        ) : (
          <div className="w-48 h-48 rounded-full shadow-2xl bg-gray-800 flex items-center justify-center">
             <User size={80} className="text-gray-500" />
          </div>
        )}
        <div className="mb-2">
          <p className="text-white text-sm font-bold uppercase mb-1">Profile</p>
          <h1 className="text-6xl font-bold text-white mb-4">{profileData.username}</h1>
          <p className="text-light text-sm font-semibold">
            {profileData.role === 'artist' ? 'Artist Profile' : 'Listener'} • {profileData.followingArtists?.length || 0} Following
          </p>
        </div>
      </div>

      <div className="p-8">
        <h2 className="text-2xl font-bold text-white mb-6">Top Artists this month</h2>
        <div className="text-light">Keep listening to generate insights!</div>
      </div>
    </div>
  );
};

export default Profile;
