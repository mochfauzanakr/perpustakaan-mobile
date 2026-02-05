import { useLocalSearchParams, router } from "expo-router";
import { ScrollView, View, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import wishlist from "@/data/wishlist.json";
import books from "@/data/books.json";

export default function WishlistDetailPage() {
  const { id } = useLocalSearchParams();

  const wishlistItem = wishlist.find((w) => w.id_wishlist === Number(id));
  const bookDetail = books.find(
    (b) => b.id_book === Number(wishlistItem?.book_id)
  );

  if (!wishlistItem) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-neutral-50">
        <Text>Wishlist not found.</Text>
      </SafeAreaView>
    );
  }

  const book = bookDetail ?? null;
  const coverUri = book?.book_cover;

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
          Wishlist Detail
        </Text>
      </View>

      <ScrollView className="flex-1 p-4">
        {/* COVER */}
        <View className="items-center mb-6">
          <View className="w-full h-72 rounded-xl bg-white shadow-sm justify-center items-center">
            {coverUri ? (
              <Image
                source={{ uri: coverUri }}
                className="w-full h-full p-4"
                resizeMode="contain"
              />
            ) : (
              <Text className="text-neutral-500">No cover available</Text>
            )}
          </View>
        </View>

        {/* TITLE */}
        <Text className="text-2xl font-bold text-neutral-900">
          {book?.title ?? "Unknown title"}
        </Text>
        <Text className="text-neutral-600 text-lg mb-3">
          {book?.author ?? "Unknown author"}
        </Text>
        <Text className="text-neutral-500 mb-6">
          Added to wishlist on {wishlistItem.created_at}
        </Text>

        {/* INFO */}
        <View className="space-y-2 mb-6">
          {bookDetail && (
            <>
              <Text className="text-neutral-700">
                <Text className="font-semibold">Publisher:</Text>{" "}
                {bookDetail.publisher}
              </Text>
              <Text className="text-neutral-700">
                <Text className="font-semibold">Publication Year:</Text>{" "}
                {bookDetail.year}
              </Text>
              <Text className="text-neutral-700">
                <Text className="font-semibold">Language:</Text>{" "}
                {bookDetail.language}
              </Text>
              <Text className="text-neutral-700">
                <Text className="font-semibold">Pages:</Text>{" "}
                {bookDetail.total_pages}
              </Text>
              <Text className="text-neutral-700">
                <Text className="font-semibold">Stock:</Text> {bookDetail.stock}
              </Text>
            </>
          )}
        </View>

        {bookDetail?.description && (
          <Text className="leading-6 text-neutral-800">{bookDetail.description}</Text>
        )}

        {/* ACTION */}
        <TouchableOpacity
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
