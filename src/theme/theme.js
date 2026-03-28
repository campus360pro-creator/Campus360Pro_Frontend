import { createTheme } from "@mui/material/styles";

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: "#4F46E5",
      },
      background: {
        default: mode === "light" ? "#F8FAFC" : "#0F172A",
        paper: mode === "light" ? "#FFFFFF" : "#1E293B",
      },
      text: {
        primary: mode === "light" ? "#0F172A" : "#E2E8F0",
        secondary: mode === "light" ? "#64748B" : "#94A3B8",
      },
      success: {
        main: "#22C55E",
      },
      error: {
        main: "#EF4444",
      },
    },
    shape: {
      borderRadius: 10,
    },
  });