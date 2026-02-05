import { useLocalSearchParams, router } from "expo-router";
import { ScrollView, View, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import borrowings from "@/data/borrowings.json";
import books from "@/data/books.json";

const statusLabel: Record<string, string> = {
  pending: "Pending approval",
  approved: "Borrowed",
  return: "Returned",
  late: "Late",
};

export default function BorrowDetailPage() {
  const { id } = useLocalSearchParams();
  const borrow = borrowings.find((b) => b.id_borrows === Number(id));
  const book = books.find((b) => b.id_book === borrow?.book_id);

  const formatDate = (value: string | null) => {
    if (!value) return "-";
    const date = new Date(value.replace(" ", "T"));
    return date.toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" });
  };

  if (!borrow) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-neutral-50">
        <Text>Borrowing data not found.</Text>
      </SafeAreaView>
    );
  }

  if (!book) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-neutral-50">
        <Text>Book data not found for this borrowing.</Text>
      </SafeAreaView>
    );
  }

  const statusColor =
    borrow.status === "late"
      ? "#DC2626"
      : borrow.status === "return"
      ? "#16A34A"
      : borrow.status === "approved"
      ? "#2563EB"
      : "#EAB308";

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
          Borrow Detail
        </Text>
      </View>

      <ScrollView className="flex-1 p-4">
        {/* COVER */}
        <View className="items-center mb-6">
          <View className="w-full h-72 rounded-xl bg-white shadow-sm justify-center items-center">
            <Image
              source={{ uri: book.book_cover }}
              className="w-full h-full p-4"
              resizeMode="contain"
            />
          </View>
        </View>

        {/* TITLE */}
        <Text className="text-2xl font-bold text-neutral-900">{book.title}</Text>
        <Text className="text-neutral-600 text-lg mb-3">{book.author}</Text>

        {/* STATUS */}
        <View className="flex-row items-center mb-4">
          <View
            className="px-3 py-2 rounded-full bg-white shadow-sm"
            style={{ borderColor: statusColor, borderWidth: 1 }}
          >
            <Text style={{ color: statusColor, fontWeight: "700" }}>
              {statusLabel[borrow.status] ?? borrow.status}
            </Text>
          </View>
        </View>

        {/* INFO */}
        <View className="space-y-2 mb-6">
          <Text className="text-neutral-700">
            <Text className="font-semibold">Borrowed on:</Text> {formatDate(borrow.borrow_date)}
          </Text>
          <Text className="text-neutral-700">
            <Text className="font-semibold">Due on:</Text>{" "}
            {formatDate(borrow.return_date)}
          </Text>
          <Text className="text-neutral-700">
            <Text className="font-semibold">Returned on:</Text>{" "}
            {formatDate(borrow.actual_return)}
          </Text>
          <Text className="text-neutral-700">
            <Text className="font-semibold">Fine status:</Text> {borrow.fine_status}
          </Text>
          <Text className="text-neutral-700">
            <Text className="font-semibold">Fine amount:</Text>{" "}
            {borrow.fine_amount > 0 ? `Rp${borrow.fine_amount.toLocaleString("id-ID")}` : "-"}
          </Text>
          {borrow.fine_notes && (
            <Text className="text-neutral-700">
              <Text className="font-semibold">Notes:</Text> {borrow.fine_notes}
            </Text>
          )}
        </View>

        <View className="h-20" />
      </ScrollView>
    </SafeAreaView>
  );
}
