import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: JSON.parse(localStorage.getItem("user") || "null"),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      const expiry = Date.now() + 60 * 60 * 1000; 

      const userWithExpiry = {
        ...action.payload,
        expiry,
      };

      state.user = userWithExpiry;
      localStorage.setItem("user", JSON.stringify(userWithExpiry));
    },
    logout: (state) => {
      state.user = null;
      localStorage.removeItem("user");
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
