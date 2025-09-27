// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-1734856386-9cdc4",
  "appId": "1:503789098521:web:f848ff7f24f3758d227c88",
  "apiKey": "AIzaSyD254LJGbi2E3-yFzKWtUVKTNsY8-6rJw4",
  "authDomain": "studio-1734856386-9cdc4.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "503789098521"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export { app };
