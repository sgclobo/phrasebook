module.exports = {
  expo: {
    name: "PhraseBook",
    slug: "phrasebook",
    version: "1.0.0",
    orientation: "portrait",
    userInterfaceStyle: "light",
    splash: {
      resizeMode: "contain",
      backgroundColor: "#004fd9",
    },
    assetBundlePatterns: ["**/*"],
    ios: {
      supportsTablet: true,
    },
    android: {
      adaptiveIcon: {
        backgroundColor: "#004fd9",
      },
    },
    web: {
      bundler: "metro",
    },
    scheme: "phrasebook",
    experiments: {
      tsconfigPaths: true,
    },
  },
};
