// import { Link } from "expo-router";
// import { useState } from "react";
// import { Pressable, Text, TextInput, View } from "react-native";

// export default function Signup() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   return (
//     <View className="flex-1 bg-gray-100 px-6 justify-center">
      
//       {/* Card */}
//       <View className="bg-white rounded-2xl p-6 shadow-lg">

//         {/* Header */}
//         <Text className="text-3xl font-bold text-gray-900 mb-1">
//           Create Account
//         </Text>
//         <Text className="text-gray-500 mb-6">
//           Sign up to get started
//         </Text>

//         {/* Name */}
//         <View className="mb-4">
//           <Text className="text-gray-600 mb-1">Name</Text>
//           <TextInput
//             placeholder="John Doe"
//             value={name}
//             onChangeText={setName}
//             className="bg-gray-100 rounded-xl px-4 py-3 text-gray-900"
//           />
//         </View>

//         {/* Email */}
//         <View className="mb-4">
//           <Text className="text-gray-600 mb-1">Email</Text>
//           <TextInput
//             placeholder="john@email.com"
//             autoCapitalize="none"
//             value={email}
//             onChangeText={setEmail}
//             className="bg-gray-100 rounded-xl px-4 py-3 text-gray-900"
//           />
//         </View>

//         {/* Password */}
//         <View className="mb-6">
//           <Text className="text-gray-600 mb-1">Password</Text>
//           <TextInput
//             placeholder="••••••••"
//             secureTextEntry
//             value={password}
//             onChangeText={setPassword}
//             className="bg-gray-100 rounded-xl px-4 py-3 text-gray-900"
//           />
//         </View>

//         {/* Button */}
//         <Pressable className="bg-green-600 py-4 rounded-xl shadow-md">
//           <Text className="text-white text-center font-semibold text-lg">
//             Sign Up
//           </Text>
//         </Pressable>

//         {/* Footer */}
//         <View className="flex-row justify-center mt-6">
//           <Text className="text-gray-500">Already have an account? </Text>
//           <Link href="/login" className="text-green-600 font-semibold">
//             Login
//           </Link>
//         </View>

//       </View>
//     </View>
//   );
// }


// // 

// import { Ionicons } from "@expo/vector-icons";
// import {
//   ActivityIndicator,
//   KeyboardAvoidingView,
//   Platform
// } from "react-native";

// export default function Signup() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSignup = () => {
//     setError("");

//     if (!name || !email || !password) {
//       setError("All fields are required");
//       return;
//     }

//     setLoading(true);

//     // fake API call
//     setTimeout(() => {
//       setLoading(false);
//       alert("Account created successfully 🎉");
//     }, 1500);
//   };

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === "ios" ? "padding" : undefined}
//       className="flex-1 bg-gray-100 dark:bg-black justify-center px-6"
//     >
//       <View className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg">

//         {/* Header */}
//         <Text className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
//           Create Account ✨
//         </Text>
//         <Text className="text-gray-500 mb-6">
//           Sign up to get started
//         </Text>

//         {/* Error */}
//         {error ? (
//           <Text className="text-red-500 mb-4 text-sm">{error}</Text>
//         ) : null}

//         {/* Name */}
//         <View className="mb-4">
//           <Text className="text-gray-600 dark:text-gray-300 mb-1">
//             Name
//           </Text>
//           <TextInput
//             placeholder="John Doe"
//             placeholderTextColor="#9CA3AF"
//             value={name}
//             onChangeText={setName}
//             className="bg-gray-100 dark:bg-gray-800 rounded-xl px-4 py-3 text-gray-900 dark:text-white"
//           />
//         </View>

//         {/* Email */}
//         <View className="mb-4">
//           <Text className="text-gray-600 dark:text-gray-300 mb-1">
//             Email
//           </Text>
//           <TextInput
//             placeholder="you@example.com"
//             placeholderTextColor="#9CA3AF"
//             autoCapitalize="none"
//             value={email}
//             onChangeText={setEmail}
//             className="bg-gray-100 dark:bg-gray-800 rounded-xl px-4 py-3 text-gray-900 dark:text-white"
//           />
//         </View>

//         {/* Password */}
//         <View className="mb-6">
//           <Text className="text-gray-600 dark:text-gray-300 mb-1">
//             Password
//           </Text>

//           <View className="flex-row items-center bg-gray-100 dark:bg-gray-800 rounded-xl px-4">
//             <TextInput
//               placeholder="••••••••"
//               placeholderTextColor="#9CA3AF"
//               secureTextEntry={!showPassword}
//               value={password}
//               onChangeText={setPassword}
//               className="flex-1 py-3 text-gray-900 dark:text-white"
//             />

//             <Pressable onPress={() => setShowPassword(!showPassword)}>
//               <Ionicons
//                 name={showPassword ? "eye-off-outline" : "eye-outline"}
//                 size={22}
//                 color="#6B7280"
//               />
//             </Pressable>
//           </View>
//         </View>

//         {/* Sign Up Button */}
//         <Pressable
//           onPress={handleSignup}
//           disabled={loading}
//           className="bg-green-600 py-4 rounded-xl items-center"
//         >
//           {loading ? (
//             <ActivityIndicator color="#fff" />
//           ) : (
//             <Text className="text-white font-semibold text-lg">
//               Sign Up
//             </Text>
//           )}
//         </Pressable>

//         {/* Footer */}
//         <View className="flex-row justify-center mt-6">
//           <Text className="text-gray-500">Already have an account? </Text>
//           <Link href="/login" className="text-green-600 font-semibold">
//             Login
//           </Link>
//         </View>

//       </View>
//     </KeyboardAvoidingView>
//   );
// }
