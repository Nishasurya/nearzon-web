import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import SideNav from "./pages/sideNav";
import TopNavSuperAdmin from "./pages/topNav";
import "../css/adminLayout.css";

// Import Tabler Icons
import {
  IconLayoutDashboard,
  IconPackage,
  IconTags,
  IconCategory,
  IconBuildingStore,
  IconBrandRedhat,
  IconAdjustmentsHorizontal,
  IconMessageCircle,
  IconAlertTriangle,
  IconUsers,
} from '@tabler/icons-react';

const AdminLayout = () => {
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSideNav = () => setIsSideNavOpen(!isSideNavOpen);
  const closeSideNav = () => setIsSideNavOpen(true);

  const adminItems = [
    {
      label: (
        <span className="menu-dashboard">
          <IconLayoutDashboard size={18} style={{ marginRight: 8 }} />
          Dashboard
        </span>
      ),
      key: "admin-dashboard",
      path: "/admin/dashboard",
    },
    {
      label: (
        <span className="menu-dashboard">
          <IconPackage size={18} style={{ marginRight: 8 }} />
          Product Management
        </span>
      ),
      key: "manage-admin-products",
      children: [
        {
          label: (
            <span className="menu-products-catalog">
              <IconAdjustmentsHorizontal size={18} style={{ marginRight: 8 }} />
              Products Catalog
            </span>
          ),
          key: "products-catalog",
          path: "/admin/products-catalog",
        },
        {
          label: (
            <span className="menu-seller-investors">
              <IconUsers size={18} style={{ marginRight: 8 }} />
              Seller Investors
            </span>
          ),
          key: "seller-investors",
          path: "/admin/seller-investors",
        },
        {
          label: (
            <span className="menu-shop">
              <IconBuildingStore size={18} style={{ marginRight: 8 }} />
              Shop
            </span>
          ),
          key: "shop",
          path: "/admin/shop",
        },
        {
          label: (
            <span className="menu-categories">
              <IconCategory size={18} style={{ marginRight: 8 }} />
              Categories
            </span>
          ),
          key: "categories",
          path: "/admin/categories",
        },
        {
          label: (
            <span className="menu-brands">
              <IconBrandRedhat size={18} style={{ marginRight: 8 }} />
              Brands
            </span>
          ),
          key: "brands",
          path: "/admin/brands",
        },
        {
          label: (
            <span className="menu-product-options">
              <IconAdjustmentsHorizontal size={18} style={{ marginRight: 8 }} />
              Product Options
            </span>
          ),
          key: "product-options",
          path: "/admin/product-options",
        },
        {
          label: (
            <span className="menu-product-tags">
              <IconTags size={18} style={{ marginRight: 8 }} />
              Product Tags
            </span>
          ),
          key: "products-tags",
          path: "/admin/product-tags",
        },
        {
          label: (
            <span className="product-feedback">
              <IconMessageCircle size={18} style={{ marginRight: 8 }} />
              Product Feedback
            </span>
          ),
          key: "product-feedback",
          path: "/admin/product-feedback",
        },
        {
          label: (
            <span className="product-inventory-thresholds">
              <IconAlertTriangle size={18} style={{ marginRight: 8 }} />
              Product Inventory Thresholds
            </span>
          ),
          key: "product-inventory-thresholds",
          path: "/admin/product-inventory-thresholds",
        },
      ],
    },
  ];

  // Handle menu click navigation
  const handleMenuClick = (e) => {
    const findPath = (items, key) => {
      for (let item of items) {
        if (item.key === key && item.path) return item.path;
        if (item.children) {
          const childPath = findPath(item.children, key);
          if (childPath) return childPath;
        }
      }
      return null;
    };

    const path = findPath(adminItems, e.key);
    if (path) navigate(path);
  };

  return (
    <div className={`layout ${isSideNavOpen ? "no-scroll" : ""}`}>
      <TopNavSuperAdmin onToggle={toggleSideNav} />
      <div className="main-content">
        <SideNav
          isOpen={!isSideNavOpen}
          onClose={closeSideNav}
          items={adminItems}
          onMenuClick={handleMenuClick}
        />
        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
