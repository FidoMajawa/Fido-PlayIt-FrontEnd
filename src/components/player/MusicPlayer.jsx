import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Repeat, Shuffle } from 'lucide-react';
import usePlayerStore from '../../store/usePlayerStore';

const MusicPlayer = () => {
  const { currentSong, isPlaying, setIsPlaying, playNext, playPrevious, volume, setVolume } = usePlayerStore();
  const audioRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e) => {
    const newTime = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
    setProgress(newTime);
  };

  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  if (!currentSong) return null;

  return (
    <div className="h-24 bg-darker border-t border-gray-800 flex items-center justify-between px-6 fixed bottom-0 w-full z-50">
      <audio
        ref={audioRef}
        src={`http://localhost:5000${currentSong.fileUrl}`}
        onTimeUpdate={handleTimeUpdate}
        onEnded={playNext}
      />
      
      {/* Song Info */}
      <div className="flex items-center gap-4 w-1/4">
        {currentSong.coverImageUrl ? (
          <img src={`http://localhost:5000${currentSong.coverImageUrl}`} alt="Cover" className="w-14 h-14 rounded-md object-cover" />
        ) : (
          <div className="w-14 h-14 bg-gray-800 rounded-md"></div>
        )}
        <div className="flex flex-col">
          <span className="text-white text-sm font-semibold truncate hover:underline cursor-pointer">{currentSong.title}</span>
          <span className="text-light text-xs hover:underline cursor-pointer">{currentSong.artistId?.username || 'Unknown Artist'}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center justify-center w-2/4 max-w-2xl gap-2">
        <div className="flex items-center gap-6">
          <button className="text-light hover:text-white transition"><Shuffle size={20} /></button>
          <button onClick={playPrevious} className="text-light hover:text-white transition"><SkipBack size={20} /></button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)} 
            className="w-8 h-8 flex items-center justify-center bg-white rounded-full text-black hover:scale-105 transition"
          >
            {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-1" />}
          </button>
          <button onClick={playNext} className="text-light hover:text-white transition"><SkipForward size={20} /></button>
          <button className="text-light hover:text-white transition"><Repeat size={20} /></button>
        </div>
        
        <div className="flex items-center gap-2 w-full text-xs text-light font-medium">
          <span>{formatTime(progress)}</span>
          <input 
            type="range" 
            min="0" 
            max={duration || 100} 
            value={progress} 
            onChange={handleSeek}
            className="flex-1 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-white hover:accent-primary"
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume */}
      <div className="flex items-center justify-end gap-3 w-1/4">
        <Volume2 size={20} className="text-light" />
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-24 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-white hover:accent-primary"
        />
      </div>
    </div>
  );
};

export default MusicPlayer;
