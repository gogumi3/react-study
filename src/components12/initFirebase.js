// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASEKEY,
  authDomain: "inhac-baf80.firebaseapp.com",
  databaseURL: "https://inhac-baf80-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "inhac-baf80",
  storageBucket: "inhac-baf80.firebasestorage.app",
  messagingSenderId: "63966311432",
  appId: "1:63966311432:web:bef38ce3e67bf91d50cdbd",
  measurementId: "G-PQBSRZMQ71"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);