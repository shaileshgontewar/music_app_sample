import { usePlayer } from "@/context/PlayerContext";
import { Ionicons } from "@expo/vector-icons";
import { FlatList, Pressable, Text, View } from "react-native";

export default function LibraryScreen() {
  const { songs, playSong, currentSong } = usePlayer();

  return (
    <View className="flex-1 bg-white dark:bg-black px-4 pt-6 pb-32">
      <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
        All Songs
      </Text>
      <Text className="text-sm text-gray-500 mb-4">
        {songs.length} songs on device
      </Text>

      <FlatList
        data={songs}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => (
          <View className="h-[1px] bg-gray-200 dark:bg-gray-800 my-2" />
        )}
        renderItem={({ item }) => {
          const isPlaying = currentSong?.id === item.id;

          return (
            <Pressable
              onPress={() => playSong(item)}
              className="flex-row items-center py-2"
            >
              {/* Icon */}
              <View className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-gray-800 items-center justify-center">
                <Ionicons
                  name={isPlaying ? "musical-notes" : "musical-note-outline"}
                  size={20}
                  color={isPlaying ? "#2563eb" : "#6b7280"}
                />
              </View>

              {/* Song Info */}
              <View className="flex-1 ml-3">
                <Text
                  numberOfLines={1}
                  className={`font-semibold ${
                    isPlaying
                      ? "text-blue-600"
                      : "text-gray-900 dark:text-white"
                  }`}
                >
                  {item.filename}
                </Text>
                <Text className="text-xs text-gray-500 mt-1">
                  {Math.floor(item.duration)} sec
                </Text>
              </View>

              {/* Playing Indicator */}
              {isPlaying && (
                <Ionicons name="volume-high" size={18} color="#2563eb" />
              )}
            </Pressable>
          );
        }}
      />
    </View>
  );
}
