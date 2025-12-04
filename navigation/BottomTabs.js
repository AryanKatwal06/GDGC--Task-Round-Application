// navigation/BottomTabs.js
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Home, Image as ImageIcon, User } from "lucide-react-native";

import DescriptionTab from "../screens/DescriptionTab";
import FeedTab from "../screens/FeedTab";
import ProfileTab from "../screens/ProfileTab";

const Tab = createBottomTabNavigator();

export default function BottomTabs({ user, onSignOut }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#020617",
          borderTopColor: "#111827",
          height: 64,
          paddingBottom: 10,
          paddingTop: 8,
        },
        tabBarActiveTintColor: "#10b981",
        tabBarInactiveTintColor: "#6b7280",
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "500",
        },
        tabBarIcon: ({ color, size }) => {
          if (route.name === "Feed") return <Home color={color} size={size} />;
          if (route.name === "Description")
            return <ImageIcon color={color} size={size} />;
          if (route.name === "Profile")
            return <User color={color} size={size} />;
          return null;
        },
      })}
    >
      <Tab.Screen name="Feed" component={FeedTab} />
      <Tab.Screen name="Description" component={DescriptionTab} />
      <Tab.Screen
        name="Profile"
        children={() => (
          <ProfileTab user={user} onSignOut={onSignOut} />
        )}
      />
    </Tab.Navigator>
  );
}