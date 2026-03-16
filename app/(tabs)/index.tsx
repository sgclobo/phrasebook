import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { DataService, type Language } from "../../services/DataService";

const languages = [
  {
    code: "english" as Language,
    flag: require("../../assets/EN.webp"),
    name: "English",
  },
  {
    code: "indonesian" as Language,
    flag: require("../../assets/ID.webp"),
    name: "Indonesian",
  },
  {
    code: "portuguese" as Language,
    flag: require("../../assets/PT.webp"),
    name: "Portuguese",
  },
  {
    code: "tetum" as Language,
    flag: require("../../assets/TET.webp"),
    name: "Tetum",
  },
];

export default function HomeScreen() {
  const [sourceLanguage, setSourceLanguage] = useState<Language>("english");
  const [targetLanguage, setTargetLanguage] = useState<Language>("tetum");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = DataService.getCategories();

  const handleCategoryPress = (categoryId: number) => {
    router.push(
      `/category/${categoryId}?source=${sourceLanguage}&target=${targetLanguage}`,
    );
  };

  const swapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.titleContainer}>
            <Ionicons name="language" size={32} color="#ffffff" />
            <Text style={styles.title}>PhraseBook</Text>
          </View>
        </View>

        {/* Language Selector */}
        <View style={styles.languageContainer}>
          <View style={styles.languageSelector}>
            <TouchableOpacity
              style={styles.languageCard}
              onPress={() => {
                /* TODO: Open language picker */
              }}
            >
              <Image
                source={languages.find((l) => l.code === sourceLanguage)?.flag}
                style={styles.flagImage}
              />
              <Text style={styles.languageLabel}>From</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={swapLanguages} style={styles.swapButton}>
              <Ionicons name="swap-horizontal" size={24} color="#004fd9" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.languageCard}
              onPress={() => {
                /* TODO: Open language picker */
              }}
            >
              <Image
                source={languages.find((l) => l.code === targetLanguage)?.flag}
                style={styles.flagImage}
              />
              <Text style={styles.languageLabel}>To</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons
            name="search"
            size={20}
            color="#004fd9"
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search phrases or categories..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#999"
          />
          <Ionicons name="mic" size={20} color="#999" style={styles.micIcon} />
        </View>
      </View>

      {/* Categories */}
      <ScrollView
        style={styles.categoriesContainer}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Categories</Text>
        <View style={styles.categoriesGrid}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryCard}
              onPress={() => handleCategoryPress(category.id)}
            >
              <View style={styles.categoryIconContainer}>
                <Ionicons
                  name="chatbubble-ellipses"
                  size={24}
                  color="#004fd9"
                />
              </View>
              <Text style={styles.categoryTitle}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7f9",
  },
  header: {
    backgroundColor: "#004fd9",
    paddingTop: 40,
    paddingBottom: 80,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    marginBottom: 30,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
  },
  languageContainer: {
    position: "absolute",
    bottom: -40,
    left: 20,
    right: 20,
  },
  languageSelector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  languageCard: {
    alignItems: "center",
    flex: 1,
  },
  flagImage: {
    width: 40,
    height: 30,
    borderRadius: 4,
    marginBottom: 8,
  },
  languageLabel: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  swapButton: {
    padding: 8,
  },
  searchContainer: {
    marginTop: 60,
    paddingHorizontal: 20,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  micIcon: {
    marginLeft: 12,
  },
  categoriesContainer: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  categoryCard: {
    width: "48%",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  categoryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#f0f4ff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
  },
});
