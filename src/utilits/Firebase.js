import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// ❌ Analytics optional — don’t use now
// import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBxzNLG0matYkg8eqPZUEwORbD04wZ0k78",
  authDomain: "netflixgpt-ca2c5.firebaseapp.com",
  projectId: "netflixgpt-ca2c5",
  storageBucket: "netflixgpt-ca2c5.firebasestorage.app",
  messagingSenderId: "2892555924",
  appId: "1:2892555924:web:d6fc6829d5698e164e3681",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
