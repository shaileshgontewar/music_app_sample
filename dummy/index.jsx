<View className="flex-1 justify-center items-center gap-4 bg-white">
      <TouchableOpacity
        className="bg-green-500 px-6 py-3 rounded-lg"
        onPress={() => router.push("/login")}
      >
        <Text className="text-white font-semibold">Go to Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        className="bg-blue-500 px-6 py-3 rounded-lg"
        onPress={() => router.push("/signup")}
      >
        <Text className="text-white font-semibold">Go to Signup</Text>
      </TouchableOpacity>
    </View>