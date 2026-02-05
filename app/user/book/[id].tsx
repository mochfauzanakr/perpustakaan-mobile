import { useLocalSearchParams, router } from "expo-router";
import { ScrollView, View, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import books from "@/data/books.json";

export default function BookDetailPage() {
  const { id } = useLocalSearchParams();

  const book = books.find((b) => b.id_book === Number(id));

  if (!book) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-neutral-50">
        <Text>Book not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <View className="flex-row items-center px-4 pt-3 pb-1">
        <TouchableOpacity
          onPress={() => router.back()}
          className="p-2 rounded-full bg-white shadow-sm"
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back" size={20} color="#111827" />
        </TouchableOpacity>
        <Text className="ml-3 text-lg font-semibold text-neutral-900">
          Book Detail
        </Text>
      </View>

      <ScrollView className="flex-1 p-4">
        {/* COVER */}
        <View className="items-center mb-6">
          <View className="w-full h-72 rounded-xl bg-neutral-200 justify-center items-center">
            <Image
              source={{ uri: book.book_cover }}
              className="w-full h-full p-4"
              resizeMode="contain"
            />
          </View>
        </View>

        {/* TITLE */}
        <Text className="text-2xl font-bold text-neutral-900">{book.title}</Text>
        <Text className="text-neutral-600 text-lg mb-4">{book.author}</Text>

        {/* INFO */}
        <View className="space-y-2 mb-6">
          <Text className="text-neutral-700">
            <Text className="font-semibold">Publisher:</Text> {book.publisher}
          </Text>
          <Text className="text-neutral-700">
            <Text className="font-semibold">Publication Year:</Text> {book.year}
          </Text>
          <Text className="text-neutral-700">
            <Text className="font-semibold">Language:</Text> {book.language}
          </Text>
          <Text className="text-neutral-700">
            <Text className="font-semibold">Pages:</Text> {book.total_pages}
          </Text>
          <Text className="text-neutral-700">
            <Text className="font-semibold">Stock:</Text> {book.stock}
          </Text>
        </View>

        {/* DESC */}
        <Text className="leading-6 text-neutral-800">{book.description}</Text>

        {/* ACTION */}
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: "/user/borrow/status",
              params: { id: String(book.id_book) }
            })
          }
          className="mt-6 bg-blue-600 rounded-xl py-3 items-center shadow-sm"
          activeOpacity={0.9}
        >
          <Text className="text-white font-semibold text-base">Borrow Book</Text>
        </TouchableOpacity>


        <View className="h-20" />
      </ScrollView>
    </SafeAreaView>
  );
}
