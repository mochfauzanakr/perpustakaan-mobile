import { useState } from "react";
import { ScrollView, View, Text, TextInput, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import books from "@/data/books.json";

export default function BookListPage() {
  const [query, setQuery] = useState("");

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <ScrollView className="flex-1 p-4">
        {/* SEARCH */}
        <View className="flex-row items-center bg-white px-3 py-2 rounded-xl shadow-sm mb-4">
          <Ionicons name="search" size={18} color="#6B7280" />
          <TextInput
            placeholder="Search books..."
            placeholderTextColor="#9CA3AF"
            className="ml-2 flex-1 text-[15px]"
            value={query}
            onChangeText={setQuery}
          />
        </View>

        <Text className="text-2xl font-bold mb-4">All Books</Text>

        {filteredBooks.map((b) => (
          <TouchableOpacity
            key={b.id_book}
            className="flex-row bg-white p-3 mb-3 rounded-xl shadow-sm"
            onPress={() => router.push(`/user/book/${b.id_book}`)}
          >
            <Image
              source={{ uri: b.book_cover }}
              className="w-20 h-28 rounded-lg"
              resizeMode="cover"
            />

            <View className="ml-3 flex-1 justify-between">
              <View>
                <Text className="text-lg font-semibold">{b.title}</Text>
                <Text className="text-neutral-500">{b.author}</Text>
              </View>

              <Text className="text-neutral-400 text-xs mt-2">
                {b.total_pages} pages - stock {b.stock}
              </Text>
            </View>
          </TouchableOpacity>
        ))}

        {filteredBooks.length === 0 && (
          <View className="mt-20 items-center">
            <Text className="text-neutral-500">No books found</Text>
          </View>
        )}

        <View className="h-16" />
      </ScrollView>
    </SafeAreaView>
  );
}
