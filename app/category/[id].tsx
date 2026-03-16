import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, router } from "expo-router";
import {
  DataService,
  type CategoryData,
  type Phrase,
  type Language,
} from "../../services/DataService";

export default function CategoryScreen() {
  const {
    id,
    source = "english",
    target = "tetum",
  } = useLocalSearchParams<{
    id: string;
    source?: Language;
    target?: Language;
  }>();

  const [categoryData, setCategoryData] = useState<CategoryData | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    if (id) {
      const data = DataService.getCategoryData(parseInt(id));
      setCategoryData(data);
    }
  }, [id]);

  const toggleFavorite = (phraseId: number) => {
    setFavorites((prev) =>
      prev.includes(phraseId)
        ? prev.filter((fav) => fav !== phraseId)
        : [...prev, phraseId],
    );
  };

  const renderPhrase = ({ item }: { item: Phrase }) => (
    <View style={styles.phraseCard}>
      <View style={styles.phraseContent}>
        <View style={styles.phraseRow}>
          <Text style={styles.languageLabel}>{source.toUpperCase()}</Text>
          <Text style={styles.phraseText}>{item[source]}</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.phraseRow}>
          <Text style={styles.languageLabel}>{target.toUpperCase()}</Text>
          <Text style={styles.phraseText}>{item[target]}</Text>
        </View>
      </View>
      <TouchableOpacity
        onPress={() => toggleFavorite(item.id)}
        style={styles.favoriteButton}
      >
        <Ionicons
          name={favorites.includes(item.id) ? "heart" : "heart-outline"}
          size={24}
          color={favorites.includes(item.id) ? "#ff4757" : "#999"}
        />
      </TouchableOpacity>
    </View>
  );

  if (!categoryData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color="#333" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>{categoryData.name}</Text>
          <Text style={styles.headerSubtitle}>
            {categoryData.phrases.length} phrases
          </Text>
        </View>
      </View>

      <FlatList
        data={categoryData.phrases}
        renderItem={renderPhrase}
        keyExtractor={(item) => item.id.toString()}
        style={styles.phraseList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.phraseListContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7f9",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: "#ffffff",
  },
  backButton: {
    marginRight: 16,
    padding: 4,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#666",
  },
  phraseList: {
    flex: 1,
  },
  phraseListContent: {
    padding: 20,
  },
  phraseCard: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  phraseContent: {
    flex: 1,
  },
  phraseRow: {
    marginBottom: 8,
  },
  languageLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#004fd9",
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  phraseText: {
    fontSize: 16,
    color: "#333",
    lineHeight: 24,
  },
  separator: {
    height: 1,
    backgroundColor: "#f0f0f0",
    marginVertical: 8,
  },
  favoriteButton: {
    padding: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    fontSize: 16,
    color: "#666",
  },
});
