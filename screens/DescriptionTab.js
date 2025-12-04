// screens/DescriptionTab.js
import { Image } from "expo-image";
import { StatusBar } from "expo-status-bar";
import { RefreshCw } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function DescriptionTab() {
  const insets = useSafeAreaInsets();
  const [imageData, setImageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageKey, setImageKey] = useState(0);

  const fetchImage = async () => {
    try {
      setLoading(true);
      setError(null);

      // Simple, reliable, no API key
      const imageUrl = `https://picsum.photos/800/1200?random=${Date.now()}`;

      setImageData({
        url: imageUrl,
        description: "Beautiful Random Photography",
        photographer: "Lorem Picsum",
        location: "Random Location",
      });
      setImageKey((prev) => prev + 1);
    } catch (err) {
      console.error("Error loading image:", err);
      setError(
        "Failed to load image. Please check your internet connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImage();
  }, []);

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
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "#ffffff",
          }}
        >
          Photo Gallery
        </Text>
        <TouchableOpacity
          onPress={fetchImage}
          style={{
            padding: 8,
            borderRadius: 8,
            backgroundColor: "#1a1a1a",
          }}
          disabled={loading}
        >
          <RefreshCw color="#10b981" size={24} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <View
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              paddingTop: 100,
            }}
          >
            <ActivityIndicator size="large" color="#10b981" />
            <Text style={{ color: "#6b7280", marginTop: 16, fontSize: 16 }}>
              Loading beautiful photo...
            </Text>
          </View>
        ) : error ? (
          <View
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              paddingTop: 100,
              paddingHorizontal: 32,
            }}
          >
            <Text
              style={{
                color: "#ef4444",
                fontSize: 16,
                textAlign: "center",
                marginBottom: 16,
              }}
            >
              {error}
            </Text>
            <TouchableOpacity
              onPress={fetchImage}
              style={{
                backgroundColor: "#10b981",
                paddingHorizontal: 24,
                paddingVertical: 12,
                borderRadius: 8,
              }}
            >
              <Text
                style={{ color: "#ffffff", fontSize: 16, fontWeight: "600" }}
              >
                Try Again
              </Text>
            </TouchableOpacity>
          </View>
        ) : imageData ? (
          <View style={{ padding: 16 }}>
            {/* Image Card */}
            <View
              style={{
                backgroundColor: "#1a1a1a",
                borderRadius: 16,
                overflow: "hidden",
                borderWidth: 1,
                borderColor: "#2a2a2a",
              }}
            >
              <Image
                key={imageKey}
                source={{ uri: imageData.url }}
                style={{ width: "100%", height: 400 }}
                contentFit="cover"
                transition={300}
                cachePolicy="none"
              />

              <View style={{ padding: 20 }}>
                {/* Description */}
                <Text
                  style={{
                    fontSize: 20,
                    fontWeight: "bold",
                    color: "#ffffff",
                    marginBottom: 12,
                    lineHeight: 28,
                  }}
                >
                  {imageData.description}
                </Text>

                {/* Metadata */}
                <View style={{ gap: 8 }}>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Text style={{ color: "#6b7280", fontSize: 14 }}>
                      Photo by{" "}
                    </Text>
                    <Text
                      style={{
                        color: "#10b981",
                        fontSize: 14,
                        fontWeight: "600",
                      }}
                    >
                      {imageData.photographer}
                    </Text>
                  </View>

                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Text style={{ color: "#6b7280", fontSize: 14 }}>
                      Location:{" "}
                    </Text>
                    <Text style={{ color: "#e5e7eb", fontSize: 14 }}>
                      {imageData.location}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Info Card */}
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
              <Text style={{ color: "#6b7280", fontSize: 14, lineHeight: 20 }}>
                Tap the refresh icon to discover more beautiful photography.
              </Text>
            </View>
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}