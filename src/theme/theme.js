import { createTheme } from "@mui/material/styles";

/**
 * MUI theme aligned with CSS variables in src/index.scss (:root / .dark).
 * @param {"light" | "dark"} mode
 */
export function getTheme(mode) {
  const isLight = mode === "light";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: "#4F46E5",
        light: "#625af9",
      },
      background: {
        default: isLight ? "#F8FAFC" : "#0F172A",
        paper: isLight ? "#FFFFFF" : "#1E293B",
      },
      text: {
        primary: isLight ? "#0F172A" : "#E2E8F0",
        secondary: isLight ? "#64748B" : "#94A3B8",
      },
      divider: isLight ? "#E2E8F0" : "#334155",
      success: {
        main: "#22C55E",
      },
      error: {
        main: "#EF4444",
      },
    },
    typography: {
      fontFamily: '"Poppins", sans-serif',
    },
    shape: {
      borderRadius: 8,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
            fontWeight: 500,
          },
        },
      },
    },
  });
}
