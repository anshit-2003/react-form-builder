import { createSlice, type PayloadAction, nanoid } from "@reduxjs/toolkit";
import type { FormSchema, FormField, FormsState } from "./types";

const loadFormsFromLocalStorage = (): FormSchema[] => {
    try {
        const serializedState = localStorage.getItem("forms");
        if (serializedState === null) return [];
        return JSON.parse(serializedState);
    } catch (error) {
        console.warn("Could not load forms from local storage", error);
        return [];
    }
};

const initialState: FormsState = {
    forms: loadFormsFromLocalStorage(),
    currentBuilderSchema: {
        id: nanoid(),
        name: "",
        createdAt: new Date().toISOString(),
        fields: [],
    },
};

const formSlice = createSlice({
    name: "forms",
    initialState,
    reducers: {
        addField: (state, action: PayloadAction<FormField["type"]>) => {
            const newField: FormField = {
                id: nanoid(),
                type: action.payload,
                label: `New ${action.payload} field`,
                required: false,
                validations: {},
                options:
                    action.payload === "select" || action.payload === "radio"
                        ? ["Option 1"]
                        : undefined,
            };
            state.currentBuilderSchema.fields.push(newField);
        },
        updateField: (
            state,
            action: PayloadAction<{ id: string; updates: Partial<FormField> }>
        ) => {
            const field = state.currentBuilderSchema.fields.find(
                (f) => f.id === action.payload.id
            );
            if (field) {
                Object.assign(field, action.payload.updates);
            }
        },
        removeField: (state, action: PayloadAction<string>) => {
            state.currentBuilderSchema.fields =
                state.currentBuilderSchema.fields.filter(
                    (f) => f.id !== action.payload
                );
        },
        saveForm: (state, action: PayloadAction<string>) => {
            state.currentBuilderSchema.name = action.payload;
            state.currentBuilderSchema.createdAt = new Date().toISOString();
            state.forms.push(state.currentBuilderSchema);
            // Reset for the next form
            state.currentBuilderSchema = {
                id: nanoid(),
                name: "",
                createdAt: new Date().toISOString(),
                fields: [],
            };
        },
    },
});

export const { addField, updateField, removeField, saveForm } =
    formSlice.actions;
export default formSlice.reducer;
