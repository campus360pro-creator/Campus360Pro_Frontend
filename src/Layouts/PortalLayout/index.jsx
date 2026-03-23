import { Outlet } from "react-router-dom";
import { useMediaQuery } from "@mui/material";
import SideBar from "../../components/Sidebar";
import MobileSidebar from "../../components/MobileSidebar";
import NavBar from "../../components/NavBar";
import "./style.scss";
import { useState } from "react";

export default function PortalLayout() {
  const [navTitle, setNavTitle] = useState("Campus360Pro");

  const isMobile = useMediaQuery("(max-width: 767px)"); // < 768px

  return (
    <div style={{ height: "100vh", width: "100vw", overflow: "hidden" }}>
      <div style={{ display: "flex", height: "100%", width: "100%" }}>
        {/* Desktop Sidebar - shows on tablet and larger (≥ 768px) */}
        {!isMobile && <SideBar />}

        {/* Mobile Sidebar - shows only on mobile devices (< 768px) */}
        {isMobile && <MobileSidebar />}

        <main
          className="portal-layout__main"
          style={{
            flex: 1,
            overflowY: "auto",
            padding: isMobile ? "1rem" : "20px",
            paddingTop: isMobile ? "calc(4rem + 64px)" : "calc(20px + 64px)", // Navbar height (64px) + existing padding
            // backgroundColor: '#f5f5f5'
            backgroundColor: "#f4f3f3",
          }}
        >
          <NavBar navTitle={navTitle} />

          <Outlet context={{ setNavTitle }} />
        </main>
      </div>
    </div>
  );
}
