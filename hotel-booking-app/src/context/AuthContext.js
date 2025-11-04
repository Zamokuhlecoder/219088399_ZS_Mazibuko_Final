// src/context/AuthContext.js
import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth, db } from '../services/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  updateProfile as firebaseUpdateProfile,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { doc, setDoc, updateDoc } from 'firebase/firestore';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      try {
        if (u) {
          await AsyncStorage.setItem('USER_UID', u.uid);
        } else {
          await AsyncStorage.removeItem('USER_UID');
        }
      } catch (e) {
        console.warn('AsyncStorage set error', e);
      }
      setInitializing(false);
    });

    return () => unsubscribe();
  }, []);

  const signUp = async (email, password, name) => {
    // Create user in Firebase Auth
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    // Optionally set display name in Auth profile
    if (name) {
      try {
        await firebaseUpdateProfile(cred.user, { displayName: name });
      } catch (e) {
        console.warn('updateProfile failed', e);
      }
    }

    // Create user document in Firestore under users/{uid}
    try {
      await setDoc(doc(db, 'users', cred.user.uid), {
        uid: cred.user.uid,
        email: cred.user.email,
        name: name || '',
        createdAt: new Date(),
        seenOnboarding: false,
      });
    } catch (e) {
      console.warn('Failed to create user doc', e);
    }

    return cred;
  };

  const signIn = async (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const resetPassword = async (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
      // AsyncStorage cleared in onAuthStateChanged listener
    } catch (e) {
      console.warn('Sign out error', e);
      throw e;
    }
  };

  const updateUserName = async (uid, newName) => {
    try {
      if (auth.currentUser) {
        await firebaseUpdateProfile(auth.currentUser, { displayName: newName });
      }
      await updateDoc(doc(db, 'users', uid), { name: newName });
    } catch (e) {
      console.warn('updateUserName failed', e);
      throw e;
    }
  };

  return (
    <AuthContext.Provider value={{ user, initializing, signUp, signIn, signOut, resetPassword, updateUserName }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
