import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import * as yup from "yup";

const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleLogin = async () => {
    try {
      setErrors({});
      setLoading(true);

      // ✅ Validate form
      await loginSchema.validate({ email, password }, { abortEarly: false });

      // fake API call
      setTimeout(() => {
        setLoading(false);
        login({
          email,
          token: "fake-jwt-token",
        });
        router.replace("/home");
      }, 1500);
    } catch (err) {
      setLoading(false);

      if (err.inner) {
        const formErrors = {};
        err.inner.forEach((e) => {
          formErrors[e.path] = e.message;
        });
        setErrors(formErrors);
      }
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-gray-100 dark:bg-black justify-center px-6"
    >
      <View className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">
        {/* Header */}
        <Text className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
          Welcome Back 👋
        </Text>
        <Text className="text-gray-500 mb-6">Login to continue</Text>

        {/* Error */}
        {/* {error ? (
          <Text className="text-red-500 mb-4 text-sm">{error}</Text>
        ) : null} */}

        {/* Email */}
        <View className="mb-4">
          <Text className="text-gray-600 dark:text-gray-300 mb-1">Email</Text>
          <TextInput
            placeholder="you@example.com"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="none"
            value={email}
            onChangeText={(v) => {
              setEmail(v);
              setErrors((p) => ({ ...p, email: "" }));
            }}
            className={`bg-gray-100 dark:bg-gray-800 rounded-xl px-4 py-3 text-gray-900 dark:text-white ${
              errors.email ? "border border-red-500" : ""
            }`}
          />
          {errors.email && (
            <Text className="text-red-500 text-xs mt-1">{errors.email}</Text>
          )}
        </View>

        {/* Password */}
        <View className="mb-6">
          <Text className="text-gray-600 dark:text-gray-300 mb-1">
            Password
          </Text>

          <View
            className={`flex-row items-center bg-gray-100 dark:bg-gray-800 rounded-xl px-4 ${
              errors.password ? "border border-red-500" : ""
            }`}
          >
            <TextInput
              placeholder="••••••••"
              placeholderTextColor="#9CA3AF"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              className="flex-1 py-3 text-gray-900 dark:text-white"
            />

            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={22}
                color="#6B7280"
              />
            </Pressable>
          </View>
          {errors.password && (
            <Text className="text-red-500 text-xs mt-1">{errors.password}</Text>
          )}
        </View>

        {/* Login Button */}
        <Pressable
          onPress={handleLogin}
          disabled={loading}
          className="bg-blue-600 py-4 rounded-xl items-center"
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white font-semibold text-lg">Login</Text>
          )}
        </Pressable>

        {/* Social Login */}
        <View className="mt-6 space-y-3">
          <Pressable className="flex-row items-center justify-center border border-gray-300 rounded-xl py-3">
            <Ionicons name="logo-google" size={20} />
            <Text className="ml-2 font-medium">Continue with Google</Text>
          </Pressable>

          <Pressable className="flex-row items-center justify-center border border-gray-300 rounded-xl py-3">
            <Ionicons name="logo-apple" size={20} />
            <Text className="ml-2 font-medium">Continue with Apple</Text>
          </Pressable>
        </View>

        {/* Footer */}
        <View className="flex-row justify-center mt-6">
          <Text className="text-gray-500">Don’t have an account? </Text>
          <Link href="/signup" className="text-blue-600 font-semibold">
            Sign Up
          </Link>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
