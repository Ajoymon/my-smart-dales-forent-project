import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { GoogleAuthProvider } from 'firebase/auth';

const provider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const creatUser = (email,passwod) => {
    setLoading(true)
  return createUserWithEmailAndPassword(auth,email,passwod)
  }
  const signInuser = (email, passwod) => {
    setLoading(true)
    return signInWithEmailAndPassword(auth,email,passwod)
  }
  const signinWithGoogle = () => {
    setLoading(true)
    return signInWithPopup(auth,provider)
  }


const signOutUser = () => {
  setLoading(true);
  return signOut(auth);
}

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth,(currentuser)=> {
      setUser(currentuser);
      setLoading(false);
    })
    return () => {
      unsubscribe();
    }
  },[])

  const authInfo = {
    creatUser,
    signInuser,
    signinWithGoogle,
    signOutUser,
    user,
    loading
  }
  return (
    
    <AuthContext value={authInfo}>
      {children}
    </AuthContext>
  );
};

export default AuthProvider;