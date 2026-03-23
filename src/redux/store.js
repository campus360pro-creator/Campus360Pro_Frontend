import { configureStore } from "@reduxjs/toolkit";
import * as service from "../services";

const store = configureStore({
    reducer: {
        [service.sampleApi.reducerPath]: service.sampleApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat([service.sampleApi.middleware,]),
})
export default store;