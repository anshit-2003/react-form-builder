export interface FormField {
    id: string;
    type:
        | "text"
        | "number"
        | "textarea"
        | "select"
        | "radio"
        | "checkbox"
        | "date";
    label: string;
    required: boolean;
    defaultValue?: any;
    validations: {
        minLength?: number;
        maxLength?: number;
        isEmail?: boolean;
        customPassword?: boolean;
    };
    options?: string[];
    isDerived?: boolean;
    parentField?: string;
}

export interface FormSchema {
    id: string;
    name: string;
    createdAt: string;
    fields: FormField[];
}

export interface FormsState {
    forms: FormSchema[];
    currentBuilderSchema: FormSchema;
}
