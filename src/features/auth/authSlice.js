import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut
} from "firebase/auth";
import { auth, db, provider } from "../../config/Firebase/Firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { toast } from "react-toastify";


export const signup = createAsyncThunk(
  "auth/signup",
  async ({ email, password, name }, { rejectWithValue }) => {
    try {

      const userCredentials = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const { uid } = userCredentials.user;

      const ref = doc(db, "users", uid);
      const userEmail = userCredentials.user.email;

      const snap = await getDoc(ref);

      if (!snap.exists()) {
        await setDoc(ref, {
          name: name,
          email: userEmail,
          createdAt: new Date()
        });
      }

      return {
        uid: uid,
        email: userEmail,
        name: name,
        profileUrl:userCredentials.user.photoURL || null
      };

    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {

      const userCredentials = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredentials.user;

      return {
        uid: user.uid,
        email: user.email,
        name: user.displayName
      };

    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


export const siginwithgoogle = createAsyncThunk(
  "auth/signinwithgoogle",
  async (_, { rejectWithValue }) => {
    try {

      const userCredentials = await signInWithPopup(auth, provider);

      toast.success("Google login successful!");

      const { uid } = userCredentials.user;
      const userEmail = userCredentials.user.email;

      const ref = doc(db, "users", uid);

      const snap = await getDoc(ref);

      if (!snap.exists()) {
        await setDoc(ref, {
          name: userCredentials.user.displayName,
          email: userEmail,
          createdAt: new Date()
        });
      }

      return {
        uid: uid,
        email: userEmail,
        name: userCredentials.user.displayName
      };

    } catch (error) {

      toast.error(error.message);
      return rejectWithValue(error.message);

    }
  }
);


export const logout = createAsyncThunk(
  "auth/logout",
  async () => {
    try {
      await signOut(auth);
    } catch (error) {
      toast.error(error.message);
    }
  }
);


const authSlice = createSlice({

  name: "auth",

  initialState: {
    user: null,
    isLoading: true,
    error: null
  },

  reducers: {

    setUser: (state, action) => {

      const user = action.payload;

      if (user) {
        state.user = {
          uid: user.uid,
          email: user.email,
          name: user.displayName
        };
      } else {
        state.user = null;
      }

    },

    Loading: (state, action) => {
      state.isLoading = action.payload;
    }

  },

  extraReducers: (builder) => {

    builder.addCase(signup.pending, (state) => {
      state.isLoading = true;
    });

    builder.addCase(signup.fulfilled, (state, action) => {
      state.user = action.payload;
      state.isLoading = false;
    });

    builder.addCase(signup.rejected, (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    });

    builder.addCase(login.pending, (state) => {
      state.isLoading = true;
    });

    builder.addCase(login.fulfilled, (state, action) => {
      state.user = action.payload;
      state.isLoading = false;
    });

    builder.addCase(login.rejected, (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    });

    builder.addCase(siginwithgoogle.pending, (state) => {
      state.isLoading = true;
    });

    builder.addCase(siginwithgoogle.fulfilled, (state, action) => {
      state.user = action.payload;
      state.isLoading = false;
    });

    builder.addCase(siginwithgoogle.rejected, (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    });

    builder.addCase(logout.fulfilled, (state) => {
      state.user = null;
    });

  }

});

export const { setUser, Loading } = authSlice.actions;

export default authSlice.reducer;