import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SearchHeader from "@/components/user/SearchHeader";
import SectionHeader from "@/components/user/SectionHeader";
import BookCard from "@/components/user/BookCard";
import booksData from "@/data/books.json";
import { router } from "expo-router";

const colors = ["#60A5FA", "#34D399", "#F87171", "#A78BFA", "#FBBF24"];

export default function HomePage() {
  // inject warna ke tiap buku
  const books = booksData.map((b, i) => ({
    ...b,
    color: colors[i % colors.length],
  }));

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <ScrollView className="flex-1 px-3 pt-3">

        <SearchHeader />

        <SectionHeader
          title="NEW BOOKS"
          onPress={() => router.push("/user/book")}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {books.slice(0, 6).map((b) => (
            <BookCard
              key={b.id_book}
              id_book={b.id_book}
              cover={b.book_cover}
              title={b.title}
              author={b.author}
              color={b.color}
              onPress={() => router.push(`/user/book/${b.id_book}`)}
            />
          ))}
        </ScrollView>

        <View className="mt-6" />

        <SectionHeader
          title="POPULAR BOOKS"
          onPress={() => router.push("/user/book")}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {books.slice(6, 12).map((b) => (
            <BookCard
              key={b.id_book}
              id_book={b.id_book}
              cover={b.book_cover}
              title={b.title}
              author={b.author}
              color={b.color}
              onPress={() => router.push(`/user/book/${b.id_book}`)}
            />
          ))}
        </ScrollView>

        <View className="h-16" />
      </ScrollView>
    </SafeAreaView>
  );
}
