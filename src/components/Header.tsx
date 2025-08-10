import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { NavLink } from "react-router-dom";

const Header = () => {
    return (
        <AppBar position="static" color="primary">
            <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    upliance.ai Form Builder
                </Typography>
                <Box>
                    <Button color="inherit" component={NavLink} to="/create">
                        Create Form
                    </Button>
                    <Button color="inherit" component={NavLink} to="/my-forms">
                        My Forms
                    </Button>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export default Header;
