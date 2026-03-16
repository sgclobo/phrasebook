// Data service to load JSON files
const categoriesData = require("../JSONfiles/categories.json");
const basicData = require("../JSONfiles/basic.json");
const numbersData = require("../JSONfiles/numbers.json");
const directionsData = require("../JSONfiles/directions.json");
const travelData = require("../JSONfiles/travel.json");
const foodData = require("../JSONfiles/food.json");
const shoppingData = require("../JSONfiles/shopping.json");
const accommodationData = require("../JSONfiles/accomodation.json");
const healthData = require("../JSONfiles/health.json");
const educationData = require("../JSONfiles/education.json");
const appsData = require("../JSONfiles/apps.json");

export interface Category {
  id: number;
  name: string;
}

export interface Phrase {
  id: number;
  english: string;
  tetum: string;
  portuguese: string;
  indonesian: string;
  pronunciation?: string;
}

export interface CategoryData {
  id: number;
  name: string;
  phrases: Phrase[];
}

export type Language = "english" | "tetum" | "portuguese" | "indonesian";

const phraseDataMap: { [key: number]: CategoryData } = {
  1: basicData,
  2: numbersData,
  3: directionsData,
  4: travelData,
  5: foodData,
  6: shoppingData,
  7: accommodationData,
  8: healthData,
  9: educationData,
  10: appsData,
};

export const DataService = {
  getCategories(): Category[] {
    return categoriesData.categories;
  },

  getCategoryData(categoryId: number): CategoryData | null {
    return phraseDataMap[categoryId] || null;
  },

  searchPhrases(query: string, language: Language = "english"): Phrase[] {
    const results: Phrase[] = [];
    const lowerQuery = query.toLowerCase();

    Object.values(phraseDataMap).forEach((categoryData) => {
      categoryData.phrases.forEach((phrase) => {
        if (phrase[language].toLowerCase().includes(lowerQuery)) {
          results.push(phrase);
        }
      });
    });

    return results;
  },

  getAllPhrases(): Phrase[] {
    const allPhrases: Phrase[] = [];
    Object.values(phraseDataMap).forEach((categoryData) => {
      allPhrases.push(...categoryData.phrases);
    });
    return allPhrases;
  },
};
