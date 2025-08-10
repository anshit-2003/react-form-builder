import { Routes, Route, Navigate } from "react-router-dom";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import Header from "./components/Header";
import FormBuilderPage from "./features/forms/pages/FormBuilderPage";
import MyFormsPage from "./features/forms/pages/MyFormsPage";
import PreviewPage from "./features/forms/pages/PreviewPage";

const theme = createTheme({
    palette: {
        primary: {
            main: "#673ab7",
        },
        secondary: {
            main: "#f50057",
        },
    },
});

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Header />
            <main>
                <Routes>
                    <Route path="/" element={<Navigate to="/create" />} />
                    <Route path="/create" element={<FormBuilderPage />} />
                    <Route path="/my-forms" element={<MyFormsPage />} />
                    <Route path="/preview/:formId" element={<PreviewPage />} />
                </Routes>
            </main>
        </ThemeProvider>
    );
}

export default App;
