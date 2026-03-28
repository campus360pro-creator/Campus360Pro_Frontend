import { Box, Typography, IconButton, Button, Avatar } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import "./styles.scss";

export default function Navbar() {
  return (
    <div className="navbar">
      <Typography className="navbar__title">Dashboard</Typography>

      <div className="navbar__actions">
        <IconButton className="navbar__icon">
          <DarkModeIcon />
        </IconButton>

        <Avatar className="navbar__avatar">JD</Avatar>
      </div>
    </div>
  );
}
