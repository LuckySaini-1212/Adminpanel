// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAD8mCNyyeJmADOfQalMbkjwqwQ_Xq9VbU",
  authDomain: "sainiboy-622f7.firebaseapp.com",
  databaseURL: "https://sainiboy-622f7-default-rtdb.firebaseio.com",
  projectId: "sainiboy-622f7",
  storageBucket: "sainiboy-622f7.firebasestorage.app",
  messagingSenderId: "709954310261",
  appId: "1:709954310261:web:6a27b0eddd2efc0d6e683c",
  measurementId: "G-206P41Q1EP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };