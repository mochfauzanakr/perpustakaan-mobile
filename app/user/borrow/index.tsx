import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import borrowData from "@/data/borrowings.json";
import books from "@/data/books.json";
import BorrowCard from "@/components/user/BorrowCard";

export default function BorrowHistoryPage() {
  // join borrowings with book data; skip if not found to avoid mismatched UI
  const list = borrowData
    .map((b) => {
      const book = books.find((x) => x.id_book === Number(b.book_id));
      if (!book) return null;
      return { borrow: b, book };
    })
    .filter(Boolean) as { borrow: (typeof borrowData)[number]; book: (typeof books)[number] }[];

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <ScrollView className="flex-1 p-4">
        <Text className="text-3xl font-bold mb-4">Borrowing History</Text>

        {list.map((item) => (
          <BorrowCard
            key={item.borrow.id_borrows}
            borrow={item.borrow}
            book={item.book}
          />
        ))}

        {list.length === 0 && (
          <View className="items-center mt-20">
            <Text className="text-neutral-500">No borrowing history yet.</Text>
          </View>
        )}

        <View className="h-16" />
      </ScrollView>
    </SafeAreaView>
  );
}
