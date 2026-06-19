import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface InitialState {
    theme: "light" | "dark";
    role: "BUYER" | "SELLER" | "ADMIN" | null;
}

const initialState: InitialState = {
    theme: "light",
    role: null,
}

const appSlice = createSlice({
    name: "app",
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.theme = state.theme === "light" ? "dark" : "light";
        },
        setRole: (state, action: PayloadAction<"BUYER" | "SELLER" | "ADMIN" | null>) => {
            state.role = action.payload;
        }
    }
})

export const { toggleTheme, setRole } = appSlice.actions;
export default appSlice.reducer;