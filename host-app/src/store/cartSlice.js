import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
  name: "cart",
  initialState: {
    count: 0,
  },
  reducers: {
    addToCart: (state) => {
      state.count += 1;
    },
    removeToCart: (state) => {
      if (state.count > 0) {
        state.count -= 1;
      }
    },
  },
});

export const { addToCart, removeToCart } = cartSlice.actions;
export default cartSlice.reducer;
