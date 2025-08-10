import {
    Box,
    Button,
    Container,
    Paper,
    Typography,
    TextField,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
} from "@mui/material";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../../hooks";
import { addField, saveForm } from "../formSlice";
import FieldConfig from "../../../components/FieldConfig";
import type { FormField } from "../types";

const FormBuilderPage = () => {
    console.log("Rendering FormBuilderPage");
    const dispatch = useAppDispatch();
    const fields = useAppSelector(
        (state) => state.forms.currentBuilderSchema.fields
    );
    const [open, setOpen] = useState(false);
    const [formName, setFormName] = useState("");

    const handleSaveClick = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const handleConfirmSave = () => {
        if (formName.trim()) {
            dispatch(saveForm(formName.trim()));
            setFormName("");
            handleClose();
        }
    };

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>
                Form Builder
            </Typography>
            <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
                <Typography variant="h6">Add New Field</Typography>
                <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 2 }}>
                    {(
                        [
                            "text",
                            "number",
                            "textarea",
                            "select",
                            "radio",
                            "checkbox",
                            "date",
                        ] as FormField["type"][]
                    ).map((type) => (
                        <Button
                            key={type}
                            variant="outlined"
                            onClick={() => dispatch(addField(type))}>
                            {type}
                        </Button>
                    ))}
                </Box>
            </Paper>

            {fields.map((field) => (
                <FieldConfig key={field.id} field={field} />
            ))}

            <Box sx={{ mt: 4, display: "flex", justifyContent: "flex-end" }}>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleSaveClick}
                    disabled={fields.length === 0}>
                    Save Form
                </Button>
            </Box>

            {/* Save Form Dialog */}
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Save Form</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Form Name"
                        type="text"
                        fullWidth
                        variant="standard"
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button
                        onClick={handleConfirmSave}
                        disabled={!formName.trim()}>
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default FormBuilderPage;
