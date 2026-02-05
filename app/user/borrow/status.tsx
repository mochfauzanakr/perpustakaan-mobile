import { useLocalSearchParams, router } from "expo-router";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import books from "@/data/books.json";

export default function BorrowStatusPage() {
  const { id } = useLocalSearchParams();
  const book = books.find((b) => b.id_book === Number(id));

  if (!book) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-neutral-50">
        <Text>Book not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-neutral-50 p-4">

      {/* HEADER */}
      <View className="flex-row items-center mb-4">
        <TouchableOpacity
          onPress={() => router.back()}
          className="p-2 rounded-full bg-white shadow-sm"
        >
          <Ionicons name="arrow-back" size={20} color="#111827" />
        </TouchableOpacity>
        <Text className="ml-3 text-xl font-semibold">Borrow Status</Text>
      </View>

      {/* CONTENT */}
      <View className="bg-white rounded-xl p-5 shadow-sm">

        <View className="items-center mb-4">
          <Image
            source={{ uri: book.book_cover }}
            className="w-32 h-44 rounded-lg"
            resizeMode="cover"
          />
        </View>

        <Text className="text-xl font-bold text-neutral-900 text-center">
          {book.title}
        </Text>

        <Text className="text-neutral-600 text-center mb-4">
          {book.author}
        </Text>

        {/* STATUS BADGE */}
        <View className="bg-yellow-100 py-2 px-4 rounded-full mx-auto mb-4">
          <Text className="text-yellow-700 font-semibold">
            Pending Approval
          </Text>
        </View>

        {/* SIMPLE DATES (DUMMY) */}
        <Text className="text-neutral-700 text-center">
          Your borrow request has been received.
        </Text>
        <Text className="text-neutral-700 text-center">
          Please wait for staff approval.
        </Text>
      </View>

      {/* CTA */}
      <TouchableOpacity
        onPress={() => router.replace("/user/borrow")}
        className="bg-blue-600 mt-6 py-3 rounded-xl items-center"
      >
        <Text className="text-white font-semibold">Go to Borrow History</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}
