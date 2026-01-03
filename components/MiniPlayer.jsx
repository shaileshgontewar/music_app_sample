import { usePlayer } from "@/context/PlayerContext";
import { Ionicons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
export default function MiniPlayer() {
  const {
    currentSong,
    isPlaying,
    togglePlayPause,
    position,
    duration,
    seekTo,
  } = usePlayer();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  if (!currentSong) return null;

  return (
    <View
      style={{
        bottom: 60 + insets.bottom,
      }}
      className="absolute bottom-0 left-0 right-0 bg-[#121212]"
    >
      <Slider
        minimumValue={0}
        maximumValue={duration}
        value={position}
        onSlidingComplete={seekTo}
        minimumTrackTintColor="#1DB954"
        maximumTrackTintColor="#333"
        thumbTintColor="#1DB954"
      />
      <Pressable
        style={{
          elevation: 10,
        }}
        onPress={() => router.push("/player")}
        className="flex-row items-center px-4 py-3"
      >
        <View className="flex-1">
          <Text
            className="font-semibold text-white"
            numberOfLines={1}
          >
            {currentSong.filename}
          </Text>
          <Text className="text-xs text-white">Playing</Text>
        </View>

        <Pressable onPress={togglePlayPause}>
          <Ionicons
            name={isPlaying ? "pause-circle" : "play-circle"}
            size={42}
            color="white"
          />
        </Pressable>
      </Pressable>
    </View>
  );
}
