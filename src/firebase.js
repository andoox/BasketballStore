import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, getDoc, deleteDoc, addDoc, updateDoc } from 'firebase/firestore';
import { getStorage, ref, getDownloadURL, deleteObject } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDsyXaHrRvoTuRaABzT5qNQ4nxXVD_Cd_8",
  authDomain: "store-404b2.firebaseapp.com",
  projectId: "store-404b2",
  storageBucket: "store-404b2.appspot.com",
  messagingSenderId: "758264686588",
  appId: "1:758264686588:web:e65864beefbf0e75293479",
  measurementId: "G-RKYPW9DM8X"
};

const app = initializeApp(firebaseConfig);
const firestore = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);
export const db = getFirestore(app);

export { deleteDoc, deleteObject, firestore, auth, storage, collection, getDocs, ref, getDownloadURL, getDoc, doc, addDoc, updateDoc };
