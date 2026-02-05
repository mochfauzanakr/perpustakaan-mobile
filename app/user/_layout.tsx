import { Tabs } from "expo-router";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";

export default function UserLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#2563EB",
        tabBarInactiveTintColor: "#6B7280",
        tabBarStyle: {
          backgroundColor: "white",
          borderTopColor: "#E5E7EB",
          height: 60,
          paddingBottom: 6,
          paddingTop: 6,
        },
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="home/index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={22} color={color} />
          ),
        }}
      />

      {/* WISHLIST */}
      <Tabs.Screen
        name="wishlist/index"
        options={{
          title: "Wishlist",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="favorite-border" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="wishlist/[id]"
        options={{
          href: null,
        }}
      />

      {/* BORROW HISTORY */}
      <Tabs.Screen
        name="borrow/index"
        options={{
          title: "Borrow",
          tabBarIcon: ({ color }) => (
            <Ionicons name="book-outline" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="borrow/[id]"
        options={{
          href: null,
        }}
      />

      {/* PROFILE */}
      <Tabs.Screen
        name="profile/index"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-outline" size={22} color={color} />
          ),
        }}
      />

      {/* Hidden screens for book list/detail (no tab item) */}
      <Tabs.Screen
        name="book/index"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="book/[id]"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
