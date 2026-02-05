import { View, Text } from "react-native";

export default function SectionHeader({
  title,
  onPress,
}: {
  title: string;
  onPress?: () => void;
}) {
  return (
    <View className="flex-row justify-between items-center px-1 mb-2">
      <Text className="text-[17px] font-bold text-neutral-800">{title}</Text>

      <Text
        className="text-primary font-semibold"
        onPress={onPress}
      >
        See All
      </Text>
    </View>
  );
}
