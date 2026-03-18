import { create } from 'zustand';
import { Audio } from 'expo-av';

export const usePlayerStore = create((set, get) => ({
  sound: null,
  currentSong: null,
  isPlaying: false,
  queue: [],

  // 🎧 PLAY SONG (FIXED)
  playSong: async (song) => {
    try {
      let sound = get().sound;

      // 🔹 Stop previous song
      if (sound) {
        await sound.unloadAsync();
      }

      // 🔹 Get safe audio URL
      const urlObj =
        song.downloadUrl?.find((q) => q.quality === '320kbps') ||
        song.downloadUrl?.[0];

      if (!urlObj) {
        console.log('❌ No valid audio URL found');
        return;
      }

      const audioUrl = urlObj.link || urlObj.url;

      if (!audioUrl) {
        console.log('❌ Invalid audio URL');
        return;
      }

      // 🔹 Create and play sound
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: true }
      );

      set({
        sound: newSound,
        currentSong: song,
        isPlaying: true,
      });

    } catch (error) {
      console.log('🔥 Play error:', error);
    }
  },

  // ▶️ TOGGLE PLAY / PAUSE
  togglePlay: async () => {
    try {
      const { sound, isPlaying } = get();

      if (!sound) return;

      if (isPlaying) {
        await sound.pauseAsync();
        set({ isPlaying: false });
      } else {
        await sound.playAsync();
        set({ isPlaying: true });
      }
    } catch (error) {
      console.log('🔥 Toggle error:', error);
    }
  },

  // ➕ QUEUE
  addToQueue: (song) =>
    set((state) => ({
      queue: [...state.queue, song],
    })),

  // ⏭ NEXT SONG (basic)
  playNext: async () => {
    const { queue, playSong } = get();

    if (queue.length === 0) return;

    const nextSong = queue[0];

    set((state) => ({
      queue: state.queue.slice(1),
    }));

    playSong(nextSong);
  },

  // ⏹ STOP (bonus)
  stop: async () => {
    const { sound } = get();

    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
    }

    set({
      sound: null,
      isPlaying: false,
      currentSong: null,
    });
  },
}));