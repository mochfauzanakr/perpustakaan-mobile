import { View, Text } from "react-native";
import { TextInput, Button } from "react-native-paper";
import { Link, router } from "expo-router";
import { useState } from "react";
import ScreenContainer from "@/components/container/ScreenContainer";
import AuthCenter from "@/components/container/AuthCenter";

interface RegisterForm {
  username: string;
  email: string;
  password: string;
}

export default function RegisterScreen() {
  const [form, setForm] = useState<RegisterForm>({
    username: "",
    email: "",
    password: "",
  });

  function handleRegister() {
    router.replace("/user/home");
  }
  return (
    <ScreenContainer>
      <AuthCenter>

        {/* Title */}
        <Text className="text-4xl font-bold text-primary text-center mb-8">
          Create Account
        </Text>

        {/* Inputs */}
        <View className="gap-4 mb-4">
          <TextInput
            label="Username"
            mode="outlined"
            value={form.username}
            onChangeText={(t) => setForm({ ...form, username: t })}
          />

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
          onPress={handleRegister}
        >
          Register
        </Button>

        {/* Link */}
        <View className="flex-row justify-center items-center mt-4">
          <Text className="text-neutral-500">Already have an account? </Text>
          <Link href="/login" asChild>
            <Text className="text-primary-light font-semibold">Login</Text>
          </Link>
        </View>

      </AuthCenter>
    </ScreenContainer>
  );
}
