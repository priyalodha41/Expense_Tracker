import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where
} from "firebase/firestore";
import { db } from "../../config/Firebase/Firebase";
import { toast } from "react-toastify";


// ADD CATEGORY
export const addCategory = createAsyncThunk(
  "category/addCategory",
  async (obj) => {

    try {

      const docRef = await addDoc(collection(db, "categories"), {
        name: obj.name,
        description: obj.description,
        userId: obj.userId,
        createdAt: serverTimestamp()
      });

      return {
        id: docRef.id,
        name: obj.name,
        description: obj.description,
        userId: obj.userId
      };

    } catch (error) {

      console.error("Error adding category:", error);

    }

  }
);


// FETCH CATEGORIES
export const fetchCategories = createAsyncThunk(
  "category/fetchCategories",
  async (userId) => {

    try {

      const q = query(
        collection(db, "categories"),
        where("userId", "==", userId)
      );

      const snapshot = await getDocs(q);

      const categories = snapshot.docs.map((doc) => {

        const data = doc.data();

        return {
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate()?.toLocaleString()
        };

      });

      return categories;

    } catch (error) {

      console.error("Error fetching categories:", error);

    }

  }
);


// DELETE CATEGORY + RELATED EXPENSES
export const deleteCategory = createAsyncThunk(
  "category/deleteCategory",
  async (categoryId, thunkAPI) => {

    try {

      // Find expenses belonging to this category
      const q = query(
        collection(db, "expenses"),
        where("categoryId", "==", categoryId)
      );

      const snapshot = await getDocs(q);

      // Delete all related expenses
      const deletePromises = snapshot.docs.map((docSnap) =>
        deleteDoc(doc(db, "expenses", docSnap.id))
      );

      await Promise.all(deletePromises);

      // Delete the category
      await deleteDoc(doc(db, "categories", categoryId));

      toast.success("Category and related expenses deleted!");

      return categoryId;

    } catch (error) {

      console.error("Error deleting category:", error);
      return thunkAPI.rejectWithValue(error.message);

    }

  }
);


// UPDATE CATEGORY
export const updateCategory = createAsyncThunk(
  "category/updateCategory",
  async (obj) => {

    try {

      const categoryRef = doc(db, "categories", obj.id);

      await updateDoc(categoryRef, {
        name: obj.name,
        description: obj.description
      });

      toast.success("Category updated successfully!");

      return obj;

    } catch (error) {

      console.error("Error updating category:", error);

    }

  }
);


const categorySlice = createSlice({

  name: "category",

  initialState: {
    categories: [],
    isloading: false
  },

  reducers: {},

  extraReducers: (builder) => {

    builder

      .addCase(addCategory.pending, (state) => {
        state.isloading = true;
      })

      .addCase(addCategory.fulfilled, (state, action) => {
        state.categories.push(action.payload);
        state.isloading = false;
      })


      .addCase(fetchCategories.pending, (state) => {
        state.isloading = true;
      })

      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
        state.isloading = false;
      })


      .addCase(deleteCategory.pending, (state) => {
        state.isloading = true;
      })

      .addCase(deleteCategory.fulfilled, (state, action) => {

        state.categories = state.categories.filter(
          (cat) => cat.id !== action.payload
        );

        state.isloading = false;

      })


      .addCase(updateCategory.pending, (state) => {
        state.isloading = true;
      })

      .addCase(updateCategory.fulfilled, (state, action) => {

        const index = state.categories.findIndex(
          (cat) => cat.id === action.payload.id
        );

        if (index !== -1) {
          state.categories[index] = action.payload;
        }

        state.isloading = false;

      });

  }

});

export default categorySlice.reducer;