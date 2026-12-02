import { createTheme } from "@mui/material/styles";

//* Zentrale Design-Werte (Farben, Schrift, Rundungen) fuer die ganze App.
//* Stil: flach und ruhig, Schiefergrau + Smaragdgruen als Akzent.
export const colors = {
  sidebar: "#0F172A", //* Schiefer 900
  sidebarText: "#CBD5E1", //* Schiefer 300
  border: "#E2E8F0", //* Schiefer 200
  muted: "#F1F5F9", //* Schiefer 100
  background: "#F8FAFC", //* Schiefer 50
  sales: "#047857", //* Smaragd 700
  purchases: "#4338CA", //* Indigo 700
  profit: "#B45309", //* Bernstein 700
};

const fontFamily = [
  "system-ui",
  "-apple-system",
  '"Segoe UI"',
  "Roboto",
  '"Helvetica Neue"',
  "Arial",
  "sans-serif",
].join(",");

const theme = createTheme({
  palette: {
    primary: {
      main: "#047857", //* weisse Schrift darauf: Kontrast > 4.5:1
      dark: "#065F46",
      light: "#D1FAE5",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#334155",
      contrastText: "#FFFFFF",
    },
    //* Status-Farben dunkel genug fuer Text auf Weiss (>= 4.5:1):
    error: { main: "#DC2626" },
    warning: { main: "#B45309" },
    success: { main: "#047857" },
    background: {
      default: colors.background,
      paper: "#FFFFFF",
    },
    text: {
      primary: "#0F172A",
      secondary: "#475569",
    },
    divider: colors.border,
  },

  shape: { borderRadius: 10 },

  typography: {
    fontFamily,
    h3: { fontWeight: 700, letterSpacing: "-0.02em" },
    h4: { fontWeight: 700, letterSpacing: "-0.01em" },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },

  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 8, paddingInline: 16, minHeight: 40 },
      },
    },
    MuiPaper: {
      styleOverrides: {
        //* Flach: feiner Rand statt Schatten
        outlined: { borderColor: colors.border },
      },
    },
    MuiCard: {
      defaultProps: { variant: "outlined" },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
    },
    MuiTextField: {
      defaultProps: { fullWidth: true },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { transition: "background-color 150ms ease, color 150ms ease" },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: colors.background },
        //* Weniger Bewegung, wenn im Betriebssystem eingestellt:
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            transitionDuration: "0.01ms !important",
            animationDuration: "0.01ms !important",
          },
        },
      },
    },
  },
});

export default theme;
