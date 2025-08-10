import {
    Container,
    Typography,
    List,
    ListItem,
    ListItemText,
    ListItemButton,
    Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../../hooks";

const MyFormsPage = () => {
    const forms = useAppSelector((state) => state.forms.forms);
    const navigate = useNavigate();

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>
                My Saved Forms
            </Typography>
            <Paper elevation={2}>
                <List>
                    {forms.length > 0 ? (
                        forms.map((form) => (
                            <ListItem key={form.id} disablePadding>
                                <ListItemButton
                                    onClick={() =>
                                        navigate(`/preview/${form.id}`)
                                    }>
                                    <ListItemText
                                        primary={form.name}
                                        secondary={`Created on: ${new Date(
                                            form.createdAt
                                        ).toLocaleDateString()}`}
                                    />
                                </ListItemButton>
                            </ListItem>
                        ))
                    ) : (
                        <ListItem>
                            <ListItemText primary="No forms saved yet." />
                        </ListItem>
                    )}
                </List>
            </Paper>
        </Container>
    );
};

export default MyFormsPage;
