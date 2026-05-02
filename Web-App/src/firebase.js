import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyD7RAN0ziBpJ4uARikOc3bYR1Xbe_DuEhE",
    authDomain: "web-app-react-a6371.firebaseapp.com",
    databaseURL: "https://web-app-react-a6371-default-rtdb.firebaseio.com",
    projectId: "web-app-react-a6371",
    storageBucket: "web-app-react-a6371.firebasestorage.app",
    messagingSenderId: "765133964816",
    appId: "1:765133964816:web:b8b24aea8ef135619fac95"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);