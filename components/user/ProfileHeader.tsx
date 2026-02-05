import { View, Text, Image } from "react-native";

export default function ProfileHeader({ user }) {
  return (
    <View className="items-center mt-6 mb-8">
      <Image
        source={{ uri: user.avatar }}
        className="w-28 h-28 rounded-full mb-3"
      />

      <Text className="text-2xl font-bold text-neutral-900">{user.username}</Text>
      <Text className="text-neutral-500">{user.email}</Text>
    </View>
  );
}
