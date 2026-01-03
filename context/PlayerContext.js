import { Audio } from "expo-av";
import * as MediaLibrary from "expo-media-library";
import { createContext, useContext, useEffect, useRef, useState } from "react";
const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const soundRef = useRef(null);
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);

  useEffect(() => {
    (async () => {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== "granted") return;
      const media = await MediaLibrary.getAssetsAsync({
        mediaType: "audio",
        first: 400,
      });
      // setSongs(media.assets);
      setSongs(media.assets.slice(23));
    })();
  }, []);

  const playSong = async (song) => {
    try {
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      }
      const { sound } = await Audio.Sound.createAsync(
        { uri: song.uri },
        { shouldPlay: true },
        onPlaybackStatusUpdate
      );
      soundRef.current = sound;
      setCurrentSong(song);
      setIsPlaying(true);
    } catch (err) {
      console.log("Play error:", err);
    }
  };
  const onPlaybackStatusUpdate = (status) => {
    if (!status.isLoaded) return;

    setPosition(status.positionMillis);
    setDuration(status.durationMillis || 1);
    setIsPlaying(status.isPlaying);
  };
  const togglePlayPause = async () => {
    if (!soundRef.current) return;
    const status = await soundRef.current.getStatusAsync();
    if (status.isPlaying) {
      await soundRef.current.pauseAsync();
      setIsPlaying(false);
    } else {
      await soundRef.current.playAsync();
      setIsPlaying(true);
    }
  };

  const playNext = () => {
    if (!currentSong || songs?.length === 0) return;
    const index = songs?.findIndex((s) => s.id === currentSong.id);
    const next = songs[index + 1] || songs[0];
    playSong(next);
  };

  const playPrev = () => {
    if (!currentSong || songs.length === 0) return;
    const index = songs.findIndex((s) => s.id === currentSong.id);
    const prev = songs[index - 1] || songs[songs.length - 1];
    playSong(prev);
  };
  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  const seekTo = async (value) => {
    if (!soundRef.current) return;
    await soundRef.current.setPositionAsync(value);
  };

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        playSong,
        togglePlayPause,
        songs,
        playNext,
        playPrev,
        position,
        duration,
        seekTo,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export const usePlayer = () => useContext(PlayerContext);
