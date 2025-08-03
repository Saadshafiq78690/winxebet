import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { apiSlice } from "./features/apiSlice";
import { gamexaApiSlice } from "./features/gamexaApiSlice";

export const makeStore = () => {
  return configureStore({
    reducer: { 
      [apiSlice.reducerPath]: apiSlice.reducer,
      [gamexaApiSlice.reducerPath]: gamexaApiSlice.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware()
        .concat(apiSlice.middleware)
        .concat(gamexaApiSlice.middleware),
  });
};
setupListeners(makeStore().dispatch);

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
