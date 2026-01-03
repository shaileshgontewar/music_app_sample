import { usePlayer } from "@/context/PlayerContext";
import { Image, Pressable, Text, View } from "react-native";
const formatTitle = (name) =>
  name.replace(".mp3", "").replace(".wav", "").replace(/_/g, " ");

export default function Home() {
  const { songs, playSong, currentSong } = usePlayer();
  const recentSongs = songs.slice(0, 6);

  return (
    <View className="flex-1 bg-white dark:bg-black px-4 pt-6 pb-32">
      <Text className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Good Evening Shailesh 🎧
      </Text>
      <Text className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
        Recently Played
      </Text>
      <View className="flex-row flex-wrap justify-between">
        {recentSongs.map((song) => {
          const isPlaying = currentSong?.id === song.id;

          return (
            <Pressable
              key={song.id}
              onPress={() => playSong(song)}
              className={`w-[48%] mb-4 p-3 rounded-xl ${
                isPlaying ? "bg-blue-100" : "bg-gray-100 dark:bg-gray-800"
              }`}
            >
              <Image
                source={require("../../assets/images/images.jpg")}
                className="w-full h-28 rounded-lg"
              />

              <Text
                numberOfLines={2}
                className={`mt-2 font-semibold ${
                  isPlaying ? "text-blue-600" : "text-gray-900 dark:text-white"
                }`}
              >
                {formatTitle(song.filename)}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {/* <FlatList
        data={songs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => playSong(item)}
            className="flex-row items-center p-4 border-b border-gray-200"
          >
            <Image
              source={require("../../assets/images/images.jpg")} // your placeholder image
              style={{ width: 50, height: 50, borderRadius: 6 }}
            />

            <View className="ml-3 flex-1">
              <Text className="font-semibold" numberOfLines={1}>
                {item.filename}
              </Text>
              <Text className="text-gray-500 text-xs">
                {Math.floor(item.duration)} sec
              </Text>
            </View>
          </Pressable>
        )}
      /> */}
    </View>
  );
}

{
  /* <Text className="text-2xl font-bold text-gray-900 dark:text-white p-2">
        Welcome Shailesh 👋
      </Text> */
}
