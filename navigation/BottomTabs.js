// navigation/BottomTabs.js
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { House, Image as ImageIcon, User } from "lucide-react-native";

import DescriptionTab from "../screens/DescriptionTab";
import FeedTab from "../screens/FeedTab";
import ProfileTab from "../screens/ProfileTab";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#050505",
          borderTopColor: "#1f2933",
          height: 70,
        },
        tabBarActiveTintColor: "#10b981",
        tabBarInactiveTintColor: "#6b7280",
        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 6,
        },
        tabBarIcon: ({ color }) => {
          if (route.name === "Feed") {
            return <House color={color} size={22} />;
          }
          if (route.name === "Description") {
            return <ImageIcon color={color} size={22} />;
          }
          if (route.name === "Profile") {
            return <User color={color} size={22} />;
          }
          return null;
        },
      })}
    >
      <Tab.Screen name="Feed" component={FeedTab} />
      <Tab.Screen name="Description" component={DescriptionTab} />
      <Tab.Screen name="Profile" component={ProfileTab} />
    </Tab.Navigator>
  );
}