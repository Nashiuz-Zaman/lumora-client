import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  type UserCredential,
} from "firebase/auth";
import app from "@/shared/config/firebase-config";

export const auth = getAuth(app);
export const googleAuthProvider = new GoogleAuthProvider();

export const loginGoogle = (): Promise<UserCredential> =>
  signInWithPopup(auth, googleAuthProvider);
