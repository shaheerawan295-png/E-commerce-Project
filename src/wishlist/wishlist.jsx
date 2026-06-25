import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  wishlistItems: [],
};
const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    togglewishList: (state, action) => {
      const product = action.payload;
      const isExist = state.wishlistItems.find(
        (item) => item.id === product.id,
      );
      if (isExist) {
        state.wishlistItems = state.wishlistItems.filter(
          (item) => item.id !== product.id,
        );
      } else {
        state.wishlistItems.push(product);
      }
    },
  },
});
export const { togglewishList } = wishlistSlice.actions;
export default wishlistSlice.reducer;
