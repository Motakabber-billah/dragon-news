import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBL6NvBJe8gaLqG9awWJsIaeMk7IvtZGBE",
  authDomain: "dragon-news-auth-27e02.firebaseapp.com",
  projectId: "dragon-news-auth-27e02",
  storageBucket: "dragon-news-auth-27e02.firebasestorage.app",
  messagingSenderId: "275749141826",
  appId: "1:275749141826:web:d712d1deeeaa380d2b1cdb"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export default auth;