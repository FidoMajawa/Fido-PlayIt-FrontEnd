import { create } from 'zustand';

const usePlayerStore = create((set) => ({
  currentSong: null,
  queue: [],
  isPlaying: false,
  volume: 1,
  setSong: (song) => set({ currentSong: song, isPlaying: true }),
  setQueue: (queue) => set({ queue }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setVolume: (volume) => set({ volume }),
  playNext: () => set((state) => {
    const currentIndex = state.queue.findIndex(s => s._id === state.currentSong?._id);
    if (currentIndex !== -1 && currentIndex < state.queue.length - 1) {
      return { currentSong: state.queue[currentIndex + 1], isPlaying: true };
    }
    return state;
  }),
  playPrevious: () => set((state) => {
    const currentIndex = state.queue.findIndex(s => s._id === state.currentSong?._id);
    if (currentIndex > 0) {
      return { currentSong: state.queue[currentIndex - 1], isPlaying: true };
    }
    return state;
  })
}));

export default usePlayerStore;
