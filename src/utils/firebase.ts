import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";




const firebaseConfig = {
  apiKey: "AIzaSyDo4DfGDxWspmC2T5rovQEWktcWSy56CGE",
  authDomain: "arq-ninja-batch-sandbox.firebaseapp.com",
  // apiKey: process.env.NEXT_PUBLIC_API_KEY,
  // authDomain: process.env.NEXT_PUBLIC_AUTH_DOMAIN,
  databaseURL: process.env.NEXT_PUBLIC_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_MESSAGING_SENDER_ID,
  PUBLICId: process.env.NEXT_PUBLIC_ID,
  measurementId: process.env.NEXT_PUBLIC_MEASUREMENT_ID,
};



if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
  // console.log(firebaseConfig)
}

export default firebase;