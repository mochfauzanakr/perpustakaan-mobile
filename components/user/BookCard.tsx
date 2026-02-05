import { View, Text, Image, TouchableOpacity } from "react-native";

export default function BookCard({
  id_book,
  cover,
  title,
  author,
  color,
  onPress,
}: {
  id_book: number;
  cover: string;
  title: string;
  author: string;
  color: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      className="w-40 mr-4 rounded-xl bg-white shadow-sm"
      onPress={onPress}
    >
      <View className="h-44 rounded-t-xl" style={{ backgroundColor: color }}>
        <Image
          source={{ uri: cover }}
          className="w-full h-full p-3"
          resizeMode="contain"
        />
      </View>

      <View className="px-3 py-2">
        <Text className="text-red-700 font-semibold text-xs">{author}</Text>

        <Text className="text-neutral-800 font-bold text-sm mt-1" numberOfLines={2}>
          {title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
