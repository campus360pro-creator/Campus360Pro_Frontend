import { Typography, IconButton, Avatar } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useColorMode } from "../../theme";
import "./styles.scss";

export default function Navbar({navTitle}) {
  const { mode, toggleColorMode } = useColorMode();

  return (
    <div className="navbar">
      <Typography className="navbar__title">{navTitle}</Typography>

      <div className="navbar__actions">
        <IconButton
          type="button"
          className="navbar__icon"
          onClick={toggleColorMode}
          aria-label={
            mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
        >
          {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>

        <Avatar className="navbar__avatar">JD</Avatar>
      </div>
    </div>
  );
}
