// src/App.js
import React from "react";
import { Routes, Route } from "react-router-dom";

// Public Pages
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import SellerLogin from "./pages/SellerLogin";
import Shops from "./pages/Shops";
import ShopDetails from "./component/ShopDetails";


// Admin Pages
import AdminLayout from "./admin/adminLayout";
import AdminDashboard from "./admin/pages/dashboard";
import ProductsCatalog from "./admin/pages/ProductsCatalog";
import SellerInvestors from "./admin/pages/SellerInvestors";
import Categories from "./admin/pages/categories";
import ProductOptions from "./admin/pages/productOptions";
import ProductTags from "./admin/pages/productTags";
import Shop from "./admin/pages/shop";
import Brands from "./admin/pages/brands";
import ProductFeedback from "./admin/pages/productFeedback";
import ProductInventoryThrestholds from "./admin/pages/productInventoryThrestholds";

// User Pages
import UserLayout from "./user/userLayout";
import UserDashboard from "./user/dasboard";
import ShopSetup from "./user/shopSetUp";
import ProductSetUp from "./user/productSetUp";
import UserProducts from "./user/products";

const App = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Shops />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/sellerlogin" element={<SellerLogin />} />
      <Route path="/products/:shopId" element={<ShopDetails />} />

      {/* Admin routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products-catalog" element={<ProductsCatalog />} />
        <Route path="seller-investors" element={<SellerInvestors />} />
        <Route path="categories" element={<Categories />} />
        <Route path="product-options" element={<ProductOptions />} />
        <Route path="product-tags" element={<ProductTags />} />
        <Route path="shop" element={<Shop />} />
        <Route path="brands" element={<Brands />} />
        <Route path="product-feedback" element={<ProductFeedback />} />
        <Route path="product-inventory-thresholds" element={<ProductInventoryThrestholds />} />
      </Route>

      {/* User routes */}
      <Route path="/user" element={<UserLayout />}>
        <Route path="dashboard" element={<UserDashboard />} />
        <Route path="shop-setup" element={<ShopSetup />} />
        <Route path="product-setup" element={<ProductSetUp />} />
        <Route path="products" element={<UserProducts />} />

      </Route>
    </Routes>
  );
};

export default App;
