import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileMenuItem({ icon, label, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row items-center bg-white px-4 py-3 rounded-xl shadow-sm mb-3"
    >
      <Ionicons name={icon} size={20} color="#4B5563" />
      <Text className="ml-3 text-[16px] font-medium text-neutral-800 flex-1">
        {label}
      </Text>
      <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
    </TouchableOpacity>
  );
}
