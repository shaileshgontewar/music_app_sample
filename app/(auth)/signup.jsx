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

/* ------------------ Validation Schema ------------------ */
const signupSchema = yup.object().shape({
  name: yup
    .string()
    .min(2, "Name must be at least 2 characters")
    .required("Name is required"),

  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),

  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),

  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords do not match")
    .required("Confirm password is required"),
});

export default function Signup() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (key, value) => {
    setForm((p) => ({ ...p, [key]: value }));
    setErrors((p) => ({ ...p, [key]: "" }));
  };

  const handleSignup = async () => {
    try {
      if (loading) return;

      setErrors({});
      setLoading(true);

      await signupSchema.validate(form, { abortEarly: false });

      // fake API
      setTimeout(() => {
        setLoading(false);
        alert("Signup successful 🎉");
        router.replace("/login");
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
      className="flex-1 bg-gray-100 justify-center px-6"
    >
      <View className="bg-white rounded-2xl p-6 shadow-lg">
        {/* Header */}
        <Text className="text-3xl font-bold text-gray-900 mb-1">
          Create Account
        </Text>
        <Text className="text-gray-500 mb-6">
          Sign up to get started
        </Text>

        {/* Name */}
        <Input
          label="Name"
          value={form.name}
          error={errors.name}
          onChangeText={(v) => handleChange("name", v)}
          placeholder="John Doe"
        />

        {/* Email */}
        <Input
          label="Email"
          value={form.email}
          error={errors.email}
          onChangeText={(v) => handleChange("email", v)}
          placeholder="you@email.com"
          autoCapitalize="none"
        />

        {/* Password */}
        <PasswordInput
          label="Password"
          value={form.password}
          error={errors.password}
          show={showPassword}
          toggle={() => setShowPassword(!showPassword)}
          onChangeText={(v) => handleChange("password", v)}
        />

        {/* Confirm Password */}
        <PasswordInput
          label="Confirm Password"
          value={form.confirmPassword}
          error={errors.confirmPassword}
          show={showConfirmPassword}
          toggle={() => setShowConfirmPassword(!showConfirmPassword)}
          onChangeText={(v) => handleChange("confirmPassword", v)}
        />

        {/* Button */}
        <Pressable
          onPress={handleSignup}
          disabled={loading}
          className="bg-blue-600 py-4 rounded-xl mt-2 items-center"
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white font-semibold text-lg">
              Sign Up
            </Text>
          )}
        </Pressable>

        {/* Footer */}
        <View className="flex-row justify-center mt-6">
          <Text className="text-gray-500">
            Already have an account?{" "}
          </Text>
          <Link href="/login" className="text-blue-600 font-semibold">
            Login
          </Link>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

/* ------------------ Reusable Inputs ------------------ */

function Input({ label, error, ...props }) {
  return (
    <View className="mb-4">
      <Text className="text-gray-600 mb-1">{label}</Text>
      <TextInput
        {...props}
        placeholderTextColor="#9CA3AF"
        className={`bg-gray-100 rounded-xl px-4 py-3 text-gray-900 ${
          error ? "border border-red-500" : ""
        }`}
      />
      {error && (
        <Text className="text-red-500 text-xs mt-1">{error}</Text>
      )}
    </View>
  );
}

function PasswordInput({ label, error, show, toggle, ...props }) {
  return (
    <View className="mb-4">
      <Text className="text-gray-600 mb-1">{label}</Text>
      <View
        className={`flex-row items-center bg-gray-100 rounded-xl px-4 ${
          error ? "border border-red-500" : ""
        }`}
      >
        <TextInput
          {...props}
          secureTextEntry={!show}
          placeholder="••••••••"
          placeholderTextColor="#9CA3AF"
          className="flex-1 py-3 text-gray-900"
        />
        <Pressable onPress={toggle}>
          <Ionicons
            name={show ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#6B7280"
          />
        </Pressable>
      </View>
      {error && (
        <Text className="text-red-500 text-xs mt-1">{error}</Text>
      )}
    </View>
  );
}
