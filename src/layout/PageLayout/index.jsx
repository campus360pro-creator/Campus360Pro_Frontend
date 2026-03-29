import { Outlet } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import "./styles.scss";
import { useState } from "react";

export default function PageLayout() {
  const [navTitle, setNavTitle] = useState("");
  return (
    <div className="layout">
      <Sidebar />

      <div className="layout__right">
        <Navbar navTitle={navTitle} />

        <main className="layout__content">
          <Outlet context={{ navTitle, setNavTitle }} />
        </main>
      </div>
    </div>
  );
}
