import { View } from "react-native";
import React from "react";

interface AuthCenterProps {
  children: React.ReactNode;
}

export default function AuthCenter({ children }: AuthCenterProps) {
  return (
    <View className="flex-1 justify-center">
      {children}
    </View>
  );
}
