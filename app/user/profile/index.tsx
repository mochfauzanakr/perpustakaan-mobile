import { ScrollView, Text, View } from "react-native";
import ProfileHeader from "@/components/user/ProfileHeader";
import ProfileMenuItem from "@/components/user/ProfileMenuItem";
import user from "@/data/user.json";
import { router } from "expo-router";

export default function ProfilePage() {
  return (
    <ScrollView className="flex-1 bg-neutral-50 p-4">

      <ProfileHeader user={user} />

      <Text className="text-lg font-semibold mb-3 text-neutral-700">
        Pengaturan Akun
      </Text>

      <ProfileMenuItem
        icon="person-outline"
        label="Edit Profil"
        onPress={() => {}}
      />

      <ProfileMenuItem
        icon="book-outline"
        label="Riwayat Peminjaman"
        onPress={() => router.push("/user/borrow")}
      />

      <ProfileMenuItem
        icon="heart-outline"
        label="Wishlist"
        onPress={() => router.push("/user/wishlist")}
      />

      <ProfileMenuItem
        icon="settings-outline"
        label="Pengaturan"
        onPress={() => {}}
      />

      <ProfileMenuItem
        icon="log-out-outline"
        label="Logout"
        onPress={() => router.replace("/login")}
      />

      <View className="h-16" />
    </ScrollView>
  );
}
