import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import "./styles.scss";

export default function PageLayout() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="layout__right">
        <Navbar />

        <div className="layout__content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
