# PhraseBook Mobile App

A multilingual mobile application built with React Native and Expo, supporting English, Indonesian, Portuguese, and Tetum languages.

## Features

- **Multi-language Support**: English, Indonesian, Portuguese, and Tetum
- **Category-based Organization**: Phrases organized by categories like Travel, Food, Health, etc.
- **Flag-based Language Selection**: Visual language selection using country flags
- **Search Functionality**: Search through phrases in any language
- **Favorites**: Save frequently used phrases
- **Clean Modern UI**: Based on Material Design principles

## Project Structure

```
PhraseBook/
├── app/                    # App screens and routing (Expo Router)
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx      # Home screen
│   │   ├── categories.tsx # Categories list
│   │   └── favorites.tsx  # Saved phrases
│   ├── category/          # Category detail screens
│   │   └── [id].tsx       # Dynamic category screen
│   └── _layout.tsx        # Root layout
├── assets/                # App assets (flags, icons)
├── services/             # Data services and utilities
│   └── DataService.ts    # JSON data management
├── JSONfiles/            # Source data files
│   ├── categories.json   # Main categories
│   ├── basic.json        # Basic phrases
│   └── ...               # Other category files
└── package.json
```

## Data Structure

### Categories

The app supports 10 main categories:

1. Basics & Social Life
2. Numbers, Time & Weather
3. Directions & Navigation
4. Travel, Transport & Border
5. Food & Dining
6. Shopping & Money
7. Accommodation & Services
8. Health, Pharmacy & Emergencies
9. Education, Office & Meetings
10. Apps, Communication & Technology

### Phrase Format

Each phrase includes translations in all four languages:

```json
{
  "id": 1,
  "english": "Hello",
  "tetum": "Olá / Bondia",
  "portuguese": "Olá",
  "indonesian": "Halo"
}
```

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Expo CLI
- Android Studio (for testing)

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

3. Run on Android emulator:

```bash
npm run android
```

### Testing

Test the app using Android Studio Emulator for optimal mobile experience.

## Languages Supported

| Language   | Code | Flag |
| ---------- | ---- | ---- |
| English    | EN   | 🇬🇧   |
| Indonesian | ID   | 🇮🇩   |
| Portuguese | PT   | 🇵🇹   |
| Tetum      | TET  | 🇹🇱   |

## License

This project is for educational and personal use.
