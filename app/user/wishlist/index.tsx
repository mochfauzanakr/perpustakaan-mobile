import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import wishlist from "@/data/wishlist.json";
import books from "@/data/books.json";

export default function WishlistPage() {
  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <ScrollView className="flex-1 p-4">
        <Text className="text-2xl font-bold mb-4">Wishlist</Text>

        {wishlist.map((item) => {
          const book = books.find((b) => b.id_book === Number(item.book_id));
          const coverUri = book?.book_cover;

          return (
          <TouchableOpacity
            key={item.id_wishlist}
            className="flex-row bg-white p-3 mb-3 rounded-xl shadow-sm"
            activeOpacity={0.85}
            onPress={() => router.push(`/user/wishlist/${item.id_wishlist}`)}
          >
            {coverUri ? (
              <Image
                source={{ uri: coverUri }}
                className="w-20 h-28 rounded-lg"
                resizeMode="cover"
              />
            ) : (
              <View className="w-20 h-28 rounded-lg bg-neutral-200 items-center justify-center">
                <Text className="text-neutral-500 text-xs text-center">
                  No Cover
                </Text>
              </View>
            )}

            <View className="ml-3 flex-1 justify-between">
              <View>
                <Text className="text-lg font-semibold">
                  {book?.title ?? "Unknown title"}
                </Text>
                <Text className="text-neutral-500 text-sm">
                  {book?.author ?? "Unknown author"}
                </Text>
              </View>

              <TouchableOpacity>
                <Text className="text-red-500 font-semibold">Remove</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
