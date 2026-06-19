import { createSlice } from "@reduxjs/toolkit";


const paymentSlice = createSlice({
    name: "payment",
    initialState: {
        paymentMethod: "",
    },
    reducers: {
        setPaymentMethod: (state, action) => {
            state.paymentMethod = action.payload;
        },
    },
});

export const { setPaymentMethod } = paymentSlice.actions;

export default paymentSlice.reducer;