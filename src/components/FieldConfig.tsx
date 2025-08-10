import {
    Box,
    TextField,
    FormControlLabel,
    Switch,
    IconButton,
    Typography,
    Paper,
    Select,
    MenuItem,
    InputLabel,
    FormControl,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useAppDispatch, useAppSelector } from "../hooks";
import { updateField, removeField } from "../features/forms/formSlice";
import type { FormField } from "../features/forms/types";

interface FieldConfigProps {
    field: FormField;
}

const FieldConfig = ({ field }: FieldConfigProps) => {
    const dispatch = useAppDispatch();
    const allFields = useAppSelector(
        (state) => state.forms.currentBuilderSchema.fields
    );
    const dateFields = allFields.filter(
        (f) => f.type === "date" && f.id !== field.id
    );

    const handleUpdate = (updates: Partial<FormField>) => {
        dispatch(updateField({ id: field.id, updates }));
    };

    const handleValidationChange = (
        key: keyof FormField["validations"],
        value: any
    ) => {
        handleUpdate({ validations: { ...field.validations, [key]: value } });
    };

    return (
        <Paper
            elevation={3}
            sx={{
                p: 2,
                mb: 3,
                borderLeft: "4px solid",
                borderColor: "primary.main",
            }}>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}>
                <Typography
                    variant="h6"
                    component="div"
                    sx={{ textTransform: "capitalize" }}>
                    {field.type} Field
                </Typography>
                <IconButton
                    onClick={() => dispatch(removeField(field.id))}
                    color="error">
                    <DeleteIcon />
                </IconButton>
            </Box>

            <TextField
                label="Label"
                value={field.label}
                onChange={(e) => handleUpdate({ label: e.target.value })}
                fullWidth
                margin="normal"
                variant="outlined"
            />

            <FormControlLabel
                control={
                    <Switch
                        checked={field.required}
                        onChange={(e) =>
                            handleUpdate({ required: e.target.checked })
                        }
                    />
                }
                label="Required"
            />

            {/* Validation Rules */}
            <Box
                sx={{
                    mt: 2,
                    p: 2,
                    border: "1px dashed grey",
                    borderRadius: 1,
                }}>
                <Typography variant="subtitle1">Validation Rules</Typography>
                {field.type === "text" && (
                    <FormControlLabel
                        control={
                            <Switch
                                checked={field.validations.isEmail}
                                onChange={(e) =>
                                    handleValidationChange(
                                        "isEmail",
                                        e.target.checked
                                    )
                                }
                            />
                        }
                        label="Email Format"
                    />
                )}
                {(field.type === "text" ||
                    field.type === "textarea" ||
                    field.type === "number") && (
                    <Box sx={{ display: "flex", gap: 2 }}>
                        <TextField
                            type="number"
                            label="Min Length"
                            value={field.validations.minLength || ""}
                            onChange={(e) =>
                                handleValidationChange(
                                    "minLength",
                                    e.target.value
                                        ? Number(e.target.value)
                                        : undefined
                                )
                            }
                            margin="normal"
                        />
                        <TextField
                            type="number"
                            label="Max Length"
                            value={field.validations.maxLength || ""}
                            onChange={(e) =>
                                handleValidationChange(
                                    "maxLength",
                                    e.target.value
                                        ? Number(e.target.value)
                                        : undefined
                                )
                            }
                            margin="normal"
                        />
                    </Box>
                )}
            </Box>

            {/* Derived Field Logic */}
            {(field.type === "number" || field.type === "text") && (
                <Box
                    sx={{
                        mt: 2,
                        p: 2,
                        border: "1px dashed grey",
                        borderRadius: 1,
                    }}>
                    <Typography variant="subtitle1">Derived Field</Typography>
                    <FormControlLabel
                        control={
                            <Switch
                                checked={field.isDerived}
                                onChange={(e) =>
                                    handleUpdate({
                                        isDerived: e.target.checked,
                                    })
                                }
                            />
                        }
                        label="Is Derived?"
                    />
                    {field.isDerived && (
                        <FormControl fullWidth margin="normal">
                            <InputLabel>
                                Parent (Date of Birth Field)
                            </InputLabel>
                            <Select
                                value={field.parentField || ""}
                                label="Parent (Date of Birth Field)"
                                onChange={(e) =>
                                    handleUpdate({
                                        parentField: e.target.value,
                                    })
                                }>
                                {dateFields.map((df) => (
                                    <MenuItem key={df.id} value={df.id}>
                                        {df.label}
                                    </MenuItem>
                                ))}
                            </Select>
                            <Typography variant="caption" color="textSecondary">
                                Select a date field to calculate age from.
                            </Typography>
                        </FormControl>
                    )}
                </Box>
            )}
        </Paper>
    );
};

export default FieldConfig;
