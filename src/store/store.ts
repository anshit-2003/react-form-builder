import { configureStore } from "@reduxjs/toolkit";
import formReducer from "../features/forms/formSlice";

const localStorageMiddleware = (store: any) => (next: any) => (action: any) => {
    const result = next(action);
    if (action.type?.startsWith("forms/")) {
        const formState = store.getState().forms;
        localStorage.setItem("forms", JSON.stringify(formState.forms));
    }
    return result;
};

export const store = configureStore({
    reducer: {
        forms: formReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(localStorageMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
