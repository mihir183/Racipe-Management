import { configureStore } from "@reduxjs/toolkit";
import reducer from "./racipeSlice";

const store = configureStore({
    reducer : {
        racipe : reducer
    }
})

export default store