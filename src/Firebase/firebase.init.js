// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBxi3n1aTFMsaS6T7Im6o3MMEwlSco4lOo",
  authDomain: "first-recape.firebaseapp.com",
  projectId: "first-recape",
  storageBucket: "first-recape.firebasestorage.app",
  messagingSenderId: "886544788111",
  appId: "1:886544788111:web:ad3468f49a36b79e185efa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)



export default auth;