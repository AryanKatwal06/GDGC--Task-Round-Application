// App.js
import { NavigationContainer } from "@react-navigation/native";
import { useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

import BottomTabs from "./navigation/BottomTabs";
import LoginScreen from "./screens/LoginScreen";

export default function App() {
  const [user, setUser] = useState(null);

  const handleSignIn = () => {
    // In a real app you’d set the Google user object here.
    setUser({ name: "Demo User" });
  };

  const handleSignOut = () => {
    setUser(null);
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {user ? (
          <BottomTabs user={user} onSignOut={handleSignOut} />
        ) : (
          <LoginScreen onSignIn={handleSignIn} />
        )}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}