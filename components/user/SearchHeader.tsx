import { View, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SearchHeader() {
  return (
    <View className="flex-row items-center mb-4 px-1">
      <View className="flex-row items-center bg-white px-3 py-2 rounded-xl shadow-sm flex-1">
        <Ionicons name="search" size={18} color="#6B7280" />
        <TextInput
          placeholder="Search books here"
          placeholderTextColor="#9CA3AF"
          className="ml-2 flex-1 text-[15px]"
        />
      </View>
    </View>
  );
}
