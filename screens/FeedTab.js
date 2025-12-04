// screens/FeedTab.js
import { StatusBar } from "expo-status-bar";
import { Heart, MessageCircle } from "lucide-react-native";
import { useCallback, useState } from "react";
import { RefreshControl, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const POST_DATA = [
  {
    id: 1,
    author: "Sarah Chen",
    content:
      "Just discovered the most beautiful hiking trail today. The views were absolutely breathtaking!",
    likes: 24,
    comments: 8,
  },
  {
    id: 2,
    author: "Mike Rodriguez",
    content:
      "Coffee tastes better when you're watching the sunrise. Morning wisdom ☕",
    likes: 156,
    comments: 23,
  },
  {
    id: 3,
    author: "Emma Johnson",
    content:
      "Sometimes the best therapy is a long drive with good music and no destination.",
    likes: 89,
    comments: 12,
  },
  {
    id: 4,
    author: "David Kim",
    content:
      "Started learning photography this week. Any tips for a complete beginner?",
    likes: 42,
    comments: 31,
  },
  {
    id: 5,
    author: "Lisa Anderson",
    content:
      "Finished reading 3 books this month! Feeling accomplished and inspired 📚",
    likes: 67,
    comments: 15,
  },
  {
    id: 6,
    author: "Alex Thompson",
    content:
      "The sunset tonight reminded me why I love living here. Nature never disappoints.",
    likes: 198,
    comments: 27,
  },
  {
    id: 7,
    author: "Maria Garcia",
    content:
      "Tried cooking a new recipe today and it actually turned out great! Small wins matter 🍳",
    likes: 73,
    comments: 19,
  },
  {
    id: 8,
    author: "James Wilson",
    content:
      "Nothing beats a good workout to start the day. Energy levels through the roof!",
    likes: 112,
    comments: 22,
  },
  {
    id: 9,
    author: "Nina Patel",
    content:
      "Had a long walk in the rain today. Somehow it was exactly what I needed.",
    likes: 54,
    comments: 11,
  },
  {
    id: 10,
    author: "Ryan Cooper",
    content:
      "Finally finished my side project after weeks of work. Feeling proud of this small win!",
    likes: 133,
    comments: 29,
  },
  {
    id: 11,
    author: "Olivia Martinez",
    content:
      "Spent the evening stargazing with friends. The sky looked like a painting.",
    likes: 87,
    comments: 14,
  },
  {
    id: 12,
    author: "Daniel Lee",
    content:
      "Tried journaling again after months. It really helps clear my head.",
    likes: 39,
    comments: 9,
  },
  {
    id: 13,
    author: "Chloe Brown",
    content:
      "Baked cookies for the first time and the whole house smells like happiness 🍪",
    likes: 101,
    comments: 18,
  },
  {
    id: 14,
    author: "Ishaan Verma",
    content:
      "Started learning guitar today. Fingers hurt, but I’m excited for this journey.",
    likes: 76,
    comments: 20,
  },
  {
    id: 15,
    author: "Sofia Rossi",
    content:
      "Had a tech-free day and it felt amazing. Highly recommend unplugging for a bit.",
    likes: 64,
    comments: 13,
  },
  {
    id: 16,
    author: "Liam Anderson",
    content:
      "Met an old friend after years. Some conversations just instantly recharge your soul.",
    likes: 142,
    comments: 26,
  },
];

export default function FeedTab() {
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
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
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "bold",
            color: "#ffffff",
          }}
        >
          Feed
        </Text>
      </View>

      {/* Posts List */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#10b981"
          />
        }
      >
        {POST_DATA.map((post) => (
          <View
            key={post.id}
            style={{
              backgroundColor: "#1a1a1a",
              marginHorizontal: 16,
              marginTop: 16,
              padding: 16,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: "#2a2a2a",
            }}
          >
            {/* Author */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: "#10b981",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                }}
              >
                <Text
                  style={{ color: "#ffffff", fontSize: 16, fontWeight: "bold" }}
                >
                  {post.author.charAt(0)}
                </Text>
              </View>
              <Text
                style={{ color: "#ffffff", fontSize: 16, fontWeight: "600" }}
              >
                {post.author}
              </Text>
            </View>

            {/* Content */}
            <Text
              style={{
                color: "#e5e7eb",
                fontSize: 15,
                lineHeight: 22,
                marginBottom: 12,
              }}
            >
              {post.content}
            </Text>

            {/* Actions */}
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 24 }}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
              >
                <Heart color="#6b7280" size={20} />
                <Text style={{ color: "#6b7280", fontSize: 14 }}>
                  {post.likes}
                </Text>
              </View>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
              >
                <MessageCircle color="#6b7280" size={20} />
                <Text style={{ color: "#6b7280", fontSize: 14 }}>
                  {post.comments}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}