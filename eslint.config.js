// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ["dist/*"],

    rules: {
      // 👇 Ignore Convex native import warnings
      "import/no-unresolved": [
        "error",
        { ignore: ["^convex/react-native$"] },
      ],
    },
  },
]);
