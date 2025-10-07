import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const SideNav = ({ isOpen, items }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeKey, setActiveKey] = useState("");
  const [openKeys, setOpenKeys] = useState({});

  useEffect(() => {
    // ✅ Auto-highlight based on URL path
    const findKeyByPath = (items, path) => {
      for (let item of items) {
        if (item.path === path) return item.key;
        if (item.children) {
          const child = findKeyByPath(item.children, path);
          if (child) return child;
        }
      }
      return null;
    };
    const currentKey = findKeyByPath(items, location.pathname);
    if (currentKey) setActiveKey(currentKey);
  }, [location.pathname, items]);

  const handleNavigation = (key, path) => {
    setActiveKey(key);
    if (path) navigate(path);
  };

  const toggleParent = (key) => {
    setOpenKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className={`sidenav ${isOpen ? "open" : ""}`}>
      <nav>
        {items.map((item) => (
          <div key={item.key}>
            <div
              className={`nav-item parent-item ${
                activeKey === item.key ? "active" : ""
              }`}
              onClick={() =>
                item.children ? toggleParent(item.key) : handleNavigation(item.key, item.path)
              }
            >
              {item.label}
              {item.children && (
                <span style={{ float: "right" }}>
                  {openKeys[item.key] ? "▲" : "▼"}
                </span>
              )}
            </div>

            {item.children && openKeys[item.key] && (
              <div className="submenu">
                {item.children.map((child) => (
                  <div
                    key={child.key}
                    className={`nav-item submenu-item ${
                      activeKey === child.key ? "active" : ""
                    }`}
                    onClick={() => handleNavigation(child.key, child.path)}
                  >
                    {child.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default SideNav;
