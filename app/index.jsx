import { useAuth } from "@/context/AuthContext";
import { Redirect } from "expo-router";
import { ActivityIndicator } from "react-native";
export default function Index() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }
  return !user ? (
    <Redirect href={"/home"}></Redirect>
  ) : (
    <Redirect href={"/login"} />
  );
}


// href="/(auth)/login"