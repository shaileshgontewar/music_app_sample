import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PageContainer({ children }) {
  return (
    <SafeAreaView
      edges={["top", "bottom"]}
      className="flex-1 bg-gray-100 dark:bg-black"
    >
      <View className="flex-1 pt-4">
        {children}
      </View>
    </SafeAreaView>
  );
}
