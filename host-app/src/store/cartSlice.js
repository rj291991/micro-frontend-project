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
    resetCart: (state) => {
      state.count = 0;
    },
  },
});

export const { addToCart, removeToCart, resetCart } = cartSlice.actions;
export default cartSlice.reducer;
