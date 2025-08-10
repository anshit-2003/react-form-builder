import { useState, useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";
import { useAppSelector } from "../../../hooks";
import { Container, Typography, Box, Button, Paper } from "@mui/material";
import FormFieldComponent from "../../../components/FormField";
import type { FormField } from "../types";

const PreviewPage = () => {
    const { formId } = useParams<{ formId: string }>();
    const formSchema = useAppSelector((state) =>
        state.forms.forms.find((form) => form.id === formId)
    );

    const [formState, setFormState] = useState<Record<string, any>>({});
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        // Initialize form state with default values
        const initialState: Record<string, any> = {};
        formSchema?.fields.forEach((field) => {
            initialState[field.id] = field.defaultValue ?? "";
        });
        setFormState(initialState);
    }, [formSchema]);

    const validateField = (field: FormField, value: any) => {
        if (field.required && !value) return `${field.label} is required.`;
        if (
            field.validations.minLength &&
            value.length < field.validations.minLength
        )
            return `Minimum length is ${field.validations.minLength}.`;
        if (
            field.validations.maxLength &&
            value.length > field.validations.maxLength
        )
            return `Maximum length is ${field.validations.maxLength}.`;
        if (field.validations.isEmail && !/\S+@\S+\.\S+/.test(value))
            return "Invalid email format.";
        return "";
    };

    const handleValueChange = (fieldId: string, value: any) => {
        // Handle Derived Fields
        const newFormState = { ...formState, [fieldId]: value };

        formSchema?.fields.forEach((field) => {
            if (field.isDerived && field.parentField === fieldId) {
                const dob = new Date(value);
                if (!isNaN(dob.getTime())) {
                    const age = new Date().getFullYear() - dob.getFullYear();
                    newFormState[field.id] = age.toString();
                } else {
                    newFormState[field.id] = "";
                }
            }
        });

        setFormState(newFormState);

        // Validate on change
        const fieldSchema = formSchema?.fields.find((f) => f.id === fieldId);
        if (fieldSchema) {
            const error = validateField(fieldSchema, value);
            setErrors((prev) => ({ ...prev, [fieldId]: error }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form Submitted:", formState);
        alert("Form submitted! Check the console for the data.");
    };

    if (!formSchema) {
        return <Navigate to="/my-forms" />;
    }

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h4" gutterBottom>
                    {formSchema.name}
                </Typography>
                <Box component="form" onSubmit={handleSubmit} noValidate>
                    {formSchema.fields.map((field) => (
                        <FormFieldComponent
                            key={field.id}
                            field={field}
                            value={formState[field.id]}
                            error={errors[field.id]}
                            onChange={handleValueChange}
                            isDerived={field.isDerived}
                        />
                    ))}
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        sx={{ mt: 3 }}>
                        Submit
                    </Button>
                </Box>
            </Paper>
        </Container>
    );
};

export default PreviewPage;
