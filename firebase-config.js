// Firebase Configuration — PM SHRI TGMS Pegadapally (Class 10 SSC Portal)
const firebaseConfig = {
  apiKey: "AIzaSyBg2q81V-cLixPh5s3AEYByVrYHG57sZkI",
  authDomain: "class-10-quizz.firebaseapp.com",
  databaseURL: "https://class-10-quizz-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "class-10-quizz",
  storageBucket: "class-10-quizz.firebasestorage.app",
  messagingSenderId: "930749922038",
  appId: "1:930749922038:web:aa9013cf65573c2e818ad7",
  measurementId: "G-FRQ29032G7"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

window.sscDb = firebase.database();
