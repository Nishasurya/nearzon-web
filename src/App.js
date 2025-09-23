import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login"
import SignUp from "./pages/SignUp";
import SellerLogin from  "./pages/SellerLogin"
// import Deals from "./pages/Deals";
// import Recipes from "./pages/Recipes";
// import List from "./pages/List";
// import Account from "./pages/Account";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp/>}/>
      <Route path="/sellerlogin" element={<SellerLogin/>}/>
      {/* <Route path="/deals" element={<Deals />} />
      <Route path="/recipes" element={<Recipes />} />
      <Route path="/list" element={<List />} />
      <Route path="/account" element={<Account />} /> */}
    </Routes>
  );
};

export default App;
