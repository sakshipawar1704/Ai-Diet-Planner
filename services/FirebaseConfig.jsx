// firebaseConfig.js

import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { Platform } from "react-native";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: "project-2025-8dc92.firebaseapp.com",
  projectId: "project-2025-8dc92",
  storageBucket: "project-2025-8dc92.firebasestorage.app",
  messagingSenderId: "998728634601",
  appId: "1:998728634601:web:1cf21f35013e77f0c5a078",
  measurementId: "G-ESFTNFP4ED",
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// ✅ Setup Auth correctly for both platforms
let auth;
if (Platform.OS === "web") {
  auth = getAuth(app);
} else {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage),
  });
}

export { app, auth };
