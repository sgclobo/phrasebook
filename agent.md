# PhraseBook Mobile App Implementation Instruction

## Overview

Build a multilingual mobile application named **PhraseBook** using [Expo.dev](https://expo.dev).  
The app must support **four languages**:

- English
- Indonesian
- Portuguese
- Tetum

---

## 1. Project Initialization

**Root Folder:** `X:/PhraseBook`

1. Initialize the project:
   ```bash
   npx create-expo-app . --template blank
   ```
2. **Critical:** Ensure all configuration files (`package.json`, `app.json`, etc.) are located in `X:/PhraseBook`.
3. Initialize a local Git repository:
   ```bash
   git init
   ```
4. Remove any prepopulated boilerplate folders (e.g., `assets/images`) not used in the custom asset structure.

---

## 2. UI & Design

**Model File:** `ui.html`

- **Replicate Layout:** Follow the structure and design of the provided `ui.html`.
- **Language Switcher:**  
  Display the four flags (located in `X:/PhraseBook/flags/`) as the primary interface for users to choose their **Source** and **Target** languages.

| Language   | Code | Flag File  |
| ---------- | ---- | ---------- |
| English    | EN   | `EN.webp`  |
| Indonesian | ID   | `ID.webp`  |
| Portuguese | PT   | `PT.webp`  |
| Tetum      | TET  | `TET.webp` |

- **Navigation:**  
  Use a **clean, list-based view** for **Categories** and a **detail view** for **Phrases**.

---

## 3. Data Integration

- **Category Data Source:**  
  Use the JSON file located at:
  ```
  X:/PhraseBook/JSONfiles/categories.json
  ```
- **Phrase Loading:**  
  When a category is selected, load its corresponding phrases from the related JSON file  
  (e.g., `basic.json`, `travel.json`, `food.json`) located in the same `JSONfiles/` directory.
- **Pronunciation Support:**  
  Ensure the app can handle pronunciation strings if present in the JSON data.

**Available JSON Files:**

- `categories.json` - Main categories list
- `basic.json` - Basics & Social Life phrases
- `numbers.json` - Numbers, Time & Weather phrases
- `directions.json` - Directions & Navigation phrases
- `travel.json` - Travel, Transport & Border phrases
- `food.json` - Food & Dining phrases
- `shopping.json` - Shopping & Money phrases
- `accomodation.json` - Accommodation & Services phrases
- `health.json` - Health, Pharmacy & Emergencies phrases
- `education.json` - Education, Office & Meetings phrases
- `apps.json` - Apps, Communication & Technology phrases

---

## 4. Technical Specifications

- **Stack:**
  - React Native
  - Expo Router
  - Tailwind CSS (NativeWind) _or_ Styled Components

- **Key Components:**
  - `LanguageToggle`: Flag-based language selector
  - `CategoryList`: Interactive list of categories
  - `PhraseCard`: Displays phrases in selected languages, including pronunciation

- **Performance:**  
  Use efficient list rendering (`FlashList` or `FlatList`) for large phrase sets.

---

## 5. Final Delivery Steps

- Ensure `X:/PhraseBook/JSONfiles/` remains the **single source of truth** for all data.
- Confirm that all assets in `X:/PhraseBook/flags/` are correctly linked in the code.
- Prepare and test the app on the **Android Studio Emulator**.

---

## Recommended Folder Structure

```
PhraseBook/
│
├── app/
│   ├── index.js
│   ├── components/
│   │   ├── LanguageToggle.js
│   │   ├── CategoryList.js
│   │   └── PhraseCard.js
│   ├── screens/
│   │   ├── HomeScreen.js
│   │   ├── CategoryScreen.js
│   │   └── PhraseScreen.js
│   └── styles/
│       └── global.js
│
├── flags/
│   ├── EN.webp
│   ├── ID.webp
│   ├── PT.webp
│   └── TET.webp
│
├── JSONfiles/
│   ├── categories.json
│   ├── basic.json
│   ├── numbers.json
│   ├── directions.json
│   ├── travel.json
│   ├── food.json
│   ├── shopping.json
│   ├── accomodation.json
│   ├── health.json
│   ├── education.json
│   └── apps.json
│
├── ui.html
├── app.json
├── package.json
└── README.md
```

```

```
