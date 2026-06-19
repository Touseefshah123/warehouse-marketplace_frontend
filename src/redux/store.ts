import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./features/appSlice";
import authReducer from "./features/auth/authSlice";
import registrationReducer from "./features/auth/registrationSlice";
import bookingReducer from "./features/customer(buyer)/bookingSlice";
import paymentReducer from "./features/customer(buyer)/paymentSlice";
import newListingReducer from "./features/warehouse(seller)/newListingSlice";

import { persistReducer, persistStore } from "redux-persist";
import { combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["app"], // only persist the app slice
};

const rootReducer = combineReducers({
  app: appReducer,
  auth: authReducer,
  registration: registrationReducer,
  booking: bookingReducer,
  payment: paymentReducer,
  newListing: newListingReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const appStore = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ["registration/updateStepData", FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        // Ignore these paths in the state
        ignoredPaths: ["registration.formData"],
      },
    }),
});

export const persistor = persistStore(appStore);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof appStore.dispatch;

