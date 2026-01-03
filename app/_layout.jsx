import { AuthProvider } from "@/context/AuthContext";
import { PlayerProvider } from "@/context/PlayerContext";
import { Stack } from "expo-router";
export default function RootLayout() {
  return (
    <AuthProvider>
      <PlayerProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </PlayerProvider>
    </AuthProvider>
  );
}
