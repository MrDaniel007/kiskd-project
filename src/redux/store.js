import { configureStore } from "@reduxjs/toolkit";
import sneakersReducer from "./sneakers/sneakersSlice"
import kicksReducer from "./kicks/kicks"
import cartReducer from "./carts-1/cartSlice"
import likeReducer from "./likes/likeSlice"

export const myStore = configureStore({
    reducer: {
        sneakers: sneakersReducer,
        like: likeReducer,
        kicks: kicksReducer,
        cart: cartReducer,
    }
})