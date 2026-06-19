import { createSlice } from "@reduxjs/toolkit";

interface AuthState {
  user: any | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
  //   extraReducers: (builder) => {
  //     builder
  //       .addCase(loginUser.pending, (state) => {
  //         state.loading = true;
  //         state.error = null;
  //       })
  //       .addCase(loginUser.fulfilled, (state, action) => {
  //         state.loading = false;
  //         state.user = action.payload.user;
  //         state.accessToken = action.payload.token;
  //         state.isAuthenticated = true;
  //       })
  //       .addCase(loginUser.rejected, (state, action) => {
  //         state.loading = false;
  //         state.error = action.payload as string;
  //       });
  //   }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;

//
// #######################################################
//
// export const loginUser = createAsyncThunk(
//   "auth/loginUser",
//   async (credentials: { email: string; password: string }, thunkAPI) => {
//     try {
//       const res = await fetch("/api/login", {
//         method: "POST",
//         body: JSON.stringify(credentials),
//         headers: { "Content-Type": "application/json" }
//       });

//       if (!res.ok) throw new Error("Login failed");

//       return await res.json();
//     } catch (err: any) {
//       return thunkAPI.rejectWithValue(err.message);
//     }
//   }
// );
