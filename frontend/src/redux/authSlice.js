
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { USER_API_END_POINT } from "../utils/constant";

// UPDATE PROFILE
export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await axios.post(
        `${USER_API_END_POINT}/profile/update`,
        formData,
        {
          withCredentials: true,
        }
      );

      return res.data;

    } catch (error) {
      console.error(
        "Profile update error:",
        error.response?.data || error
      );

      return rejectWithValue(
        error.response?.data?.message ||
        error.message ||
        "Profile update failed."
      );
    }
  }
);

// AUTH SLICE
const authSlice = createSlice({
  name: "auth",

  initialState: {
    loading: false,
    user: null,

    profileUpdateLoading: false,
    profileUpdateError: null,
  },

  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    setAuthUser: (state, action) => {
      state.user = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      // PROFILE UPDATE PENDING
      .addCase(updateProfile.pending, (state) => {
        state.profileUpdateLoading = true;
        state.profileUpdateError = null;
      })

      // PROFILE UPDATE SUCCESS
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.profileUpdateLoading = false;
        state.profileUpdateError = null;

        // Update Redux user with latest backend data
        state.user = action.payload.user;
      })

      // PROFILE UPDATE FAILED
      .addCase(updateProfile.rejected, (state, action) => {
        state.profileUpdateLoading = false;

        state.profileUpdateError =
          action.payload || "Profile update failed.";
      });
  },
});

export const {
  setLoading,
  setAuthUser,
} = authSlice.actions;

export default authSlice.reducer;
