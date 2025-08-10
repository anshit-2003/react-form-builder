import {
    TextField,
    FormControl,
    FormLabel,
    RadioGroup,
    FormControlLabel,
    Radio,
    Checkbox,
    Select,
    MenuItem,
    InputLabel,
    FormHelperText,
} from "@mui/material";
import type { FormField } from "../features/forms/types";

interface FormFieldProps {
    field: FormField;
    value: any;
    error: string;
    onChange: (fieldId: string, value: any) => void;
    isDerived?: boolean;
}

const FormFieldComponent = ({
    field,
    value,
    error,
    onChange,
    isDerived,
}: FormFieldProps) => {
    const commonProps = {
        label: field.label,
        fullWidth: true,
        margin: "normal" as const,
        required: field.required,
        error: !!error,
        helperText: error,
        disabled: isDerived,
    };

    switch (field.type) {
        case "text":
        case "number":
        case "textarea":
            return (
                <TextField
                    {...commonProps}
                    type={field.type}
                    multiline={field.type === "textarea"}
                    rows={field.type === "textarea" ? 3 : 1}
                    value={value}
                    onChange={(e) => onChange(field.id, e.target.value)}
                />
            );
        case "date":
            return (
                <TextField
                    {...commonProps}
                    type="date"
                    value={value}
                    onChange={(e) => onChange(field.id, e.target.value)}
                    InputLabelProps={{ shrink: true }}
                />
            );
        case "select":
            return (
                <FormControl fullWidth margin="normal" error={!!error}>
                    <InputLabel>{field.label}</InputLabel>
                    <Select
                        label={field.label}
                        value={value}
                        onChange={(e) => onChange(field.id, e.target.value)}>
                        {field.options?.map((opt) => (
                            <MenuItem key={opt} value={opt}>
                                {opt}
                            </MenuItem>
                        ))}
                    </Select>
                    <FormHelperText>{error}</FormHelperText>
                </FormControl>
            );
        case "radio":
            return (
                <FormControl
                    component="fieldset"
                    margin="normal"
                    error={!!error}>
                    <FormLabel component="legend">{field.label}</FormLabel>
                    <RadioGroup
                        value={value}
                        onChange={(e) => onChange(field.id, e.target.value)}>
                        {field.options?.map((opt) => (
                            <FormControlLabel
                                key={opt}
                                value={opt}
                                control={<Radio />}
                                label={opt}
                            />
                        ))}
                    </RadioGroup>
                    <FormHelperText>{error}</FormHelperText>
                </FormControl>
            );
        case "checkbox":
            return (
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={!!value}
                            onChange={(e) =>
                                onChange(field.id, e.target.checked)
                            }
                        />
                    }
                    label={field.label}
                />
            );
        default:
            return null;
    }
};

export default FormFieldComponent;
