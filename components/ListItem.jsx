import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

export default function ListItem({ icon, title, onPress }) {
  return (
    <Pressable onPress={onPress}>
      <View className="flex-row items-center bg-white dark:bg-gray-900 p-4 rounded-xl mb-3">
        <Ionicons name={icon} size={22} color="#2563eb" />
        <Text className="ml-4 text-gray-900 dark:text-white text-base">
          {title}
        </Text>
      </View>
    </Pressable>
  );
}
