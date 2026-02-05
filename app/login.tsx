import { View, Text } from "react-native";
import { TextInput, Button } from "react-native-paper";
import { Link, router } from "expo-router";
import { useState } from "react";
import ScreenContainer from "@/components/container/ScreenContainer";
import AuthCenter from "@/components/container/AuthCenter";

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginScreen() {
  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

    function handleLogin() {
    // nanti tinggal ganti validasi ke API lu
    router.replace("/user/home"); 
  }

  return (
    <ScreenContainer>
      <AuthCenter>

        {/* Title */}
        <Text className="text-4xl font-bold text-primary text-center mb-8">
          Welcome Back
        </Text>

        {/* Inputs */}
        <View className="gap-4 mb-4">
          <TextInput
            label="Email"
            mode="outlined"
            value={form.email}
            onChangeText={(t) => setForm({ ...form, email: t })}
          />

          <TextInput
            label="Password"
            mode="outlined"
            secureTextEntry
            value={form.password}
            onChangeText={(t) => setForm({ ...form, password: t })}
          />
        </View>

        {/* Main Button */}
        <Button
          mode="contained"
          buttonColor="#2563EB"
          textColor="white"
          className="py-1"
          onPress={handleLogin}
        >
          Login
        </Button>

        {/* Link */}
        <View className="flex-row justify-center items-center mt-4">
          <Text className="text-neutral-500">Don&apos;t have an account? </Text>
          <Link href="/register" asChild>
            <Text className="text-primary-light font-semibold">Register</Text>
          </Link>
        </View>

      </AuthCenter>
    </ScreenContainer>
  );
}
