
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "examnotesai-58ff5.firebaseapp.com",
  projectId: "examnotesai-58ff5",
  storageBucket: "examnotesai-58ff5.firebasestorage.app",
  messagingSenderId: "408685804249",
  appId: "1:408685804249:web:83b98dc0876d6170b5dcc8"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()

export { auth, provider }