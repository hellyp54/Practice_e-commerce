import React from "react";

import { Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ShopPage from "./pages/ShopPage";
import CategoryLandingPage from "./pages/CategoryLandingPage";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";

import AdminProtectedRoute from "./components/admin/AdminProtectedRoute";
import AdminLayout from "./components/admin/AdminLayout";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ManageProducts from "./pages/admin/ManageProducts";
import AddProduct from "./pages/admin/AddProduct";
import EditProduct from "./pages/admin/EditProduct";
import ManageCategories from "./pages/admin/ManageCategories";
import AddCategory from "./pages/admin/AddCategory";
import EditCategory from "./pages/admin/EditCategory";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import MyOrders from "./pages/MyOrders";


function App() {

    const location = useLocation();

    const isAdminPage = location.pathname.startsWith("/admin");

    return (

        <>

            {!isAdminPage && <Navbar />}

            <Routes>

                {/* CUSTOMER ROUTES */}

                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/my-account"
                    element={<div style={{ padding: "60px", textAlign: "center" }}>
                        <h2 className="heading_box">MY ACCOUNT</h2>
                        <p className="detail_box">Account settings will appear here.</p>
                    </div>}
                />

                {/* Shopping Cart */}
                <Route path="/cart" element={<Cart />} />

                <Route path="/:gender" element={<CategoryLandingPage />} />

                <Route path="/:gender/:category" element={<ShopPage />} />

                <Route path="/:gender/:category/:subcategory" element={<ShopPage />} />

                <Route path="/product/:id" element={<ProductDetails />} />

                <Route path="/wishlist" element={<Wishlist />} />

                <Route path="/checkout" element={<Checkout />} />

                <Route path="/order-success/:id" element={<OrderSuccess />} />

                <Route path="/my-orders" element={<MyOrders />} />

                {/* ADMIN LOGIN */}

                <Route
                    path="/admin/login"
                    element={<AdminLogin />}
                />


                {/* PROTECTED ADMIN ROUTES */}

                <Route element={<AdminProtectedRoute />}>

                    <Route path="/admin" element={<AdminLayout />}>

                        <Route
                            path="dashboard"
                            element={<AdminDashboard />}
                        />
                        <Route
                            path="products"
                            element={<ManageProducts />}
                        />

                        <Route
                            path="products/add"
                            element={<AddProduct />}
                        />

                        <Route path="products/edit/:id" element={<EditProduct />} />
                        <Route path="categories" element={<ManageCategories />} />
                        <Route path="categories/add" element={<AddCategory />} />
                        <Route path="categories/edit/:id" element={<EditCategory />} />
                    </Route>

                </Route>

            </Routes>

            {!isAdminPage && <Footer />}

        </>

    );

}

export default App;