import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  addDoc,
  collection,
  query,
  getDocs,
  where,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../../config/Firebase/Firebase";

export const addExpense = createAsyncThunk(
  "expense/addExpense",
  async (data, thunkAPI) => {
    try {

      const expenseData = {
        ...data,
        createdAt: serverTimestamp()
      };

      const docRef = await addDoc(collection(db, "expenses"), expenseData);

      return {
        id: docRef.id,
        ...expenseData
      };

    } catch (error) {
      console.error("Error adding expense:", error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);


export const fetchUserExpenses = createAsyncThunk(
  "expense/fetchUserExpenses",
  async (userId, thunkAPI) => {

    try {

      const q = query(
        collection(db, "expenses"),
        where("userId", "==", userId)
      );

      const snapshot = await getDocs(q);

      const expenses = snapshot.docs.map((doc) => {

        const data = doc.data();

        return {
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate()?.toLocaleString()
        };

      });

      return expenses;

    } catch (error) {

      console.error("Error fetching expenses:", error);
      return thunkAPI.rejectWithValue(error.message);

    }

  }
);


const expenseSlice = createSlice({

  name: "expense",

  initialState: {
    expenses: [],
    isloading: false,
    error: null
  },

  reducers: {},

  extraReducers: (builder) => {

    builder

      .addCase(addExpense.pending, (state) => {
        state.isloading = true;
      })

      .addCase(addExpense.fulfilled, (state, action) => {
        state.isloading = false;
        state.expenses.push(action.payload);
      })

      .addCase(addExpense.rejected, (state, action) => {
        state.isloading = false;
        state.error = action.payload;
      })

      .addCase(fetchUserExpenses.pending, (state) => {
        state.isloading = true;
      })

      .addCase(fetchUserExpenses.fulfilled, (state, action) => {
        state.isloading = false;
        state.expenses = action.payload;
      })

      .addCase(fetchUserExpenses.rejected, (state, action) => {
        state.isloading = false;
        state.error = action.payload;
      });

  }

});

export default expenseSlice.reducer;