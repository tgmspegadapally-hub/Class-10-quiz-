// Dedicated Firebase Configuration File (firebase-config.js)
// Shared across index.html and admin.html for TS SSC Class 10 SCERT Quiz Portal

const firebaseConfig = {
  apiKey: "AIzaSyBg2q81V-cLixPh5s3AEYByVrYHG57sZkI",
  authDomain: "class-10-quizz.firebaseapp.com",
  databaseURL: "https://class-10-quizz-default-rtdb.firebaseio.com",
  projectId: "class-10-quizz",
  storageBucket: "class-10-quizz.firebasestorage.app",
  messagingSenderId: "930749922038",
  appId: "1:930749922038:web:aa9013cf65573c2e818ad7",
  measurementId: "G-FRQ29032G7"
};

// Initialize Firebase App and Realtime Database safely (prevents duplicate init)
if (typeof firebase !== "undefined") {
  if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
  }
  window.sscDb = firebase.database();
}
