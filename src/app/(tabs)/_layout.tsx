import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: "#15803d" }}>
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Ionicons name="home" color={color as string} size={size} />,
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          title: "discover",
          tabBarIcon: ({ color, size }) => <Ionicons name="compass" color={color as string} size={size} />,
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          tabBarIcon: ({ color, size }) => <Ionicons name="bookmark" color={color as string} size={size} />,
        }}
      />
      <Tabs.Screen
      name="search"
      options={{
        title: "Search",
        tabBarIcon: ({ color, size }) => <Ionicons name="search" color={color as string} size={size} />,
      }}
      />
    </Tabs>
  );
}