import { View, Text, TouchableOpacity, Image } from "react-native";
import { router } from "expo-router";

export default function BorrowCard({ borrow, book }) {
  const statusColor = {
    pending: "text-yellow-500",
    approved: "text-blue-500",
    return: "text-green-600",
    late: "text-red-600",
  };

  const coverUri = book?.book_cover;

  return (
    <TouchableOpacity
      className="flex-row bg-white p-3 mb-3 rounded-xl shadow-sm"
      activeOpacity={0.85}
      onPress={() => router.push(`/user/borrow/${borrow.id_borrows}`)}
    >
      {coverUri ? (
        <Image
          source={{ uri: coverUri }}
          className="w-20 h-28 rounded-lg"
          resizeMode="cover"
        />
      ) : (
        <View className="w-20 h-28 rounded-lg bg-neutral-200 items-center justify-center">
          <Text className="text-neutral-500 text-xs text-center">No Cover</Text>
        </View>
      )}

      <View className="ml-3 flex-1 justify-between">
        <View>
          <Text className="text-lg font-semibold">{book?.title ?? "Unknown title"}</Text>
          <Text className="text-neutral-500">{book?.author ?? "Unknown author"}</Text>

          <Text className={`mt-1 font-semibold ${statusColor[borrow.status]}`}>
            {borrow.status.toUpperCase()}
          </Text>
        </View>

        <Text className="text-neutral-400 text-xs mt-2">
          Borrowed: {borrow.borrow_date.split(" ")[0]}
        </Text>
        <Text className="text-neutral-400 text-xs">
          Due: {borrow.return_date.split(" ")[0]}
        </Text>

        {borrow.status === "late" && (
          <Text className="text-red-600 font-semibold mt-1">
            Fine: Rp{borrow.fine_amount.toLocaleString("id-ID")}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}
