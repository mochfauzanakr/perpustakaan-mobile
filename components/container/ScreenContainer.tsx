import { View, ViewProps } from "react-native";
import React from "react";

interface ScreenContainerProps extends ViewProps {
  children: React.ReactNode;
}

export default function ScreenContainer({ children, className, ...rest }: ScreenContainerProps) {
  return (
    <View
      className={[
        "flex-1 bg-gray-50 px-6",
        className ?? "",
      ].join(" ")}
      {...rest}
    >
      {children}
    </View>
  );
}
