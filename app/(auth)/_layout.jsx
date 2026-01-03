import { Stack } from "expo-router";
import { View } from "react-native";

export default function AuthLayout() {
  return (
    <View style={{ flex: 1 }}>
      {/* <View
        style={{
          alignItems: "center",
          marginTop: 50,
          marginBottom: 20,
        }}
      >
        <Image
          source={require("../../assets/images/sg.jpg")}
          style={{
            width: 120,
            height: 120,
            resizeMode: "contain",
          }}
        />
      </View> */}

      <Stack
        screenOptions={{ headerShown: false, animation: "slide_from_right" }}
      />
    </View>
  );
}
