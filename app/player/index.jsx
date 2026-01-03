import { usePlayer } from "@/context/PlayerContext";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function PlayerScreen() {
  const { currentSong, isPlaying, togglePlayPause, playNext, playPrev } =
    usePlayer();
  const insets = useSafeAreaInsets();

  if (!currentSong) return null;

  return (
    <View
      className="flex-1 bg-black items-center justify-center px-6"
      style={{ paddingTop: insets.top }}
    >
      <Text
        className="text-white text-xl font-bold mt-6"
        numberOfLines={2}
        ellipsizeMode="tail"
      >
        {currentSong.filename}
      </Text>
      <View className="flex-row justify-center items-center mt-16 space-x-8">
        <Pressable onPress={playPrev}>
          <Ionicons name="play-skip-back" size={36} color="white" />
        </Pressable>
        <Pressable onPress={togglePlayPause}>
          <Ionicons
            name={isPlaying ? "pause-circle" : "play-circle"}
            size={80}
            color="white"
          />
        </Pressable>
        <Pressable onPress={playNext}>
          <Ionicons name="play-skip-forward" size={36} color="white" />
        </Pressable>
      </View>
    </View>
  );
}
