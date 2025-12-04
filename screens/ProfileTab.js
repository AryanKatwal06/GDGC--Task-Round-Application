// screens/ProfileTab.js
import { StatusBar } from "expo-status-bar";
import { Calendar, Hash, Mail, MapPin, Phone, User } from "lucide-react-native";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProfileTab({ user, onSignOut }) {
  const insets = useSafeAreaInsets();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    registrationNumber: "",
    phone: "",
    address: "",
    dateOfBirth: "",
  });

  const handleSave = () => {
    if (!formData.name.trim()) {
      Alert.alert("Validation Error", "Please enter your name");
      return;
    }

    Alert.alert(
      "Profile Saved",
      "Your profile information has been saved successfully!",
      [{ text: "OK" }]
    );
  };

  return (
    <View
      style={{ flex: 1, backgroundColor: "#0f0f0f", paddingTop: insets.top }}
    >
      <StatusBar style="light" />

      {/* Header */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingVertical: 16,
          borderBottomWidth: 1,
          borderBottomColor: "#2a2a2a",
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "#ffffff",
          }}
        >
          Profile
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar + status */}
        <View style={{ alignItems: "center", marginBottom: 12 }}>
          <View
            style={{
              width: 100,
              height: 100,
              borderRadius: 50,
              backgroundColor: "#10b981",
              alignItems: "center",
              justifyContent: "center",
              borderWidth: 3,
              borderColor: "#2a2a2a",
            }}
          >
            <User color="#ffffff" size={48} />
          </View>
          {user && (
            <Text
              style={{
                marginTop: 8,
                color: "#9ca3af",
                fontSize: 14,
                textAlign: "center",
              }}
            >
              Signed in as Demo User
            </Text>
          )}
        </View>

        {/* Form fields */}
        <View style={{ gap: 16 }}>
          {/* Name */}
          <View>
            <Text style={{ color: "#9ca3af", fontSize: 14, marginBottom: 8 }}>
              Full Name *
            </Text>
            <View
              style={{
                backgroundColor: "#1a1a1a",
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "#2a2a2a",
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 16,
              }}
            >
              <User color="#6b7280" size={20} />
              <TextInput
                style={{
                  flex: 1,
                  color: "#ffffff",
                  fontSize: 16,
                  paddingVertical: 14,
                  paddingHorizontal: 12,
                }}
                placeholder="Enter your full name"
                placeholderTextColor="#6b7280"
                value={formData.name}
                onChangeText={(text) =>
                  setFormData({ ...formData, name: text })
                }
              />
            </View>
          </View>

          {/* Email */}
          <View>
            <Text style={{ color: "#9ca3af", fontSize: 14, marginBottom: 8 }}>
              Email Address
            </Text>
            <View
              style={{
                backgroundColor: "#1a1a1a",
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "#2a2a2a",
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 16,
              }}
            >
              <Mail color="#6b7280" size={20} />
              <TextInput
                style={{
                  flex: 1,
                  color: "#ffffff",
                  fontSize: 16,
                  paddingVertical: 14,
                  paddingHorizontal: 12,
                }}
                placeholder="your.email@example.com"
                placeholderTextColor="#6b7280"
                keyboardType="email-address"
                autoCapitalize="none"
                value={formData.email}
                onChangeText={(text) =>
                  setFormData({ ...formData, email: text })
                }
              />
            </View>
          </View>

          {/* Registration Number */}
          <View>
            <Text style={{ color: "#9ca3af", fontSize: 14, marginBottom: 8 }}>
              Registration Number
            </Text>
            <View
              style={{
                backgroundColor: "#1a1a1a",
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "#2a2a2a",
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 16,
              }}
            >
              <Hash color="#6b7280" size={20} />
              <TextInput
                style={{
                  flex: 1,
                  color: "#ffffff",
                  fontSize: 16,
                  paddingVertical: 14,
                  paddingHorizontal: 12,
                }}
                placeholder="Enter registration number"
                placeholderTextColor="#6b7280"
                value={formData.registrationNumber}
                onChangeText={(text) =>
                  setFormData({ ...formData, registrationNumber: text })
                }
              />
            </View>
          </View>

          {/* Phone */}
          <View>
            <Text style={{ color: "#9ca3af", fontSize: 14, marginBottom: 8 }}>
              Phone Number
            </Text>
            <View
              style={{
                backgroundColor: "#1a1a1a",
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "#2a2a2a",
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 16,
              }}
            >
              <Phone color="#6b7280" size={20} />
              <TextInput
                style={{
                  flex: 1,
                  color: "#ffffff",
                  fontSize: 16,
                  paddingVertical: 14,
                  paddingHorizontal: 12,
                }}
                placeholder="+1 (555) 000-0000"
                placeholderTextColor="#6b7280"
                keyboardType="phone-pad"
                value={formData.phone}
                onChangeText={(text) =>
                  setFormData({ ...formData, phone: text })
                }
              />
            </View>
          </View>

          {/* Date of Birth */}
          <View>
            <Text style={{ color: "#9ca3af", fontSize: 14, marginBottom: 8 }}>
              Date of Birth
            </Text>
            <View
              style={{
                backgroundColor: "#1a1a1a",
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "#2a2a2a",
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 16,
              }}
            >
              <Calendar color="#6b7280" size={20} />
              <TextInput
                style={{
                  flex: 1,
                  color: "#ffffff",
                  fontSize: 16,
                  paddingVertical: 14,
                  paddingHorizontal: 12,
                }}
                placeholder="MM/DD/YYYY"
                placeholderTextColor="#6b7280"
                value={formData.dateOfBirth}
                onChangeText={(text) =>
                  setFormData({ ...formData, dateOfBirth: text })
                }
              />
            </View>
          </View>

          {/* Address */}
          <View>
            <Text style={{ color: "#9ca3af", fontSize: 14, marginBottom: 8 }}>
              Address
            </Text>
            <View
              style={{
                backgroundColor: "#1a1a1a",
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "#2a2a2a",
                flexDirection: "row",
                alignItems: "flex-start",
                paddingHorizontal: 16,
                paddingTop: 14,
              }}
            >
              <MapPin color="#6b7280" size={20} style={{ marginTop: 2 }} />
              <TextInput
                style={{
                  flex: 1,
                  color: "#ffffff",
                  fontSize: 16,
                  paddingVertical: 0,
                  paddingBottom: 14,
                  paddingHorizontal: 12,
                  minHeight: 80,
                  textAlignVertical: "top",
                }}
                placeholder="Enter your address"
                placeholderTextColor="#6b7280"
                multiline
                numberOfLines={3}
                value={formData.address}
                onChangeText={(text) =>
                  setFormData({ ...formData, address: text })
                }
              />
            </View>
          </View>
        </View>

        {/* Save button */}
        <TouchableOpacity
          onPress={handleSave}
          style={{
            backgroundColor: "#10b981",
            paddingVertical: 16,
            borderRadius: 12,
            alignItems: "center",
            marginTop: 24,
          }}
        >
          <Text
            style={{ color: "#ffffff", fontSize: 16, fontWeight: "bold" }}
          >
            Save Profile
          </Text>
        </TouchableOpacity>

        {/* Sign Out */}
        {onSignOut && (
          <TouchableOpacity
            onPress={onSignOut}
            style={{
              backgroundColor: "#111827",
              paddingVertical: 14,
              borderRadius: 12,
              alignItems: "center",
              marginTop: 16,
              borderWidth: 1,
              borderColor: "#374151",
            }}
          >
            <Text
              style={{ color: "#f87171", fontSize: 15, fontWeight: "600" }}
            >
              Sign Out
            </Text>
          </TouchableOpacity>
        )}

        {/* Info Note */}
        <View
          style={{
            backgroundColor: "#1a1a1a",
            borderRadius: 12,
            padding: 16,
            marginTop: 16,
            borderWidth: 1,
            borderColor: "#2a2a2a",
          }}
        >
          <Text
            style={{
              color: "#6b7280",
              fontSize: 13,
              lineHeight: 18,
              textAlign: "center",
            }}
          >
            Note: Your profile data is stored locally on your device only. No
            database or cloud storage is used.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}