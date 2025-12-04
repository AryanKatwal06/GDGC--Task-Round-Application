// screens/LoginScreen.js
import { StatusBar } from "expo-status-bar";
import { Text, TouchableOpacity, View } from "react-native";

export default function LoginScreen({ onSignIn }) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#0f0f0f",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
      }}
    >
      <StatusBar style="light" />

      <Text
        style={{
          color: "#ffffff",
          fontSize: 32,
          fontWeight: "bold",
          marginBottom: 8,
        }}
      >
        Welcome
      </Text>

      <Text
        style={{
          color: "#9ca3af",
          fontSize: 14,
          textAlign: "center",
          marginBottom: 40,
        }}
      >
        Sign in to access your feed, photo gallery, and profile.
      </Text>

      <TouchableOpacity
        onPress={onSignIn}
        style={{
          backgroundColor: "#10b981",
          paddingVertical: 16,
          paddingHorizontal: 32,
          borderRadius: 999,
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <Text
          style={{
            color: "#ffffff",
            fontSize: 16,
            fontWeight: "600",
          }}
        >
          Continue with Google
        </Text>
      </TouchableOpacity>

      <Text
        style={{
          color: "#4b5563",
          fontSize: 12,
          textAlign: "center",
          marginTop: 24,
        }}
      >
        In this demo build, Google Sign-In is simulated locally
        for project purposes.
      </Text>
    </View>
  );
}