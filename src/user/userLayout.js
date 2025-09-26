import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import SideNav from "./sidNav";
import TopNav from "./topNav";
// import "../Css/adminLayout.css";


const UserLayout = () => {
    const [isSideNavOpen, setIsSideNavOpen] = useState(false);

    const toggleSideNav = () => setIsSideNavOpen(!isSideNavOpen);
    const closeSideNav = () => setIsSideNavOpen(true);

    const UserItems = [
        { label: "Dashboard", key: "admin-dashboard", path: "/user/dashboard" },
        { label: "Products", key: "manage-users", path: "/user/products" },
    ];

    return (
        <div className={`layout ${isSideNavOpen ? "no-scroll" : ""}`}>
            <TopNav onToggle={toggleSideNav} />
            <div className="main-content">
                <SideNav isOpen={!isSideNavOpen} onClose={closeSideNav} items={UserItems} />
                <div className="page-content">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default UserLayout;
