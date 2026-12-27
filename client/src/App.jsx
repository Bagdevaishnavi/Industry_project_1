import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ChangePassword from "./pages/ChangePassword";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";
import Address from "./pages/Address";
import AddAddress from "./pages/AddAddress";
import EditAddress from "./pages/EditAddress";
import MyOrders from "./pages/MyOrders";
import OrderSuccess from "./pages/OrderSuccess";
import OrderDetails from "./pages/OrderDetails";
import Checkout from "./pages/Checkout";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPasswordConfirm from "./pages/ResetPasswordConfirm";
import VerifyEmail from "./pages/VerifyEmail";

const App = () => {

    const location = useLocation();

    const hideLayout =
        location.pathname === "/login" ||
        location.pathname === "/register" ||
        location.pathname === "/forgot-password" ||
        location.pathname.startsWith("/reset-password/") ||
        location.pathname.startsWith("/verify-email/");

    return (

        <>

            {!hideLayout && <Header />}

            {!hideLayout && <Navbar />}

            <Routes>

                {/* Home */}
                <Route path="/" element={<Home />} />

                {/* Category Routes */}
                <Route path="/products/all" element={<Home />} />

                <Route path="/products/:category" element={<Home />} />

                {/* Authentication */}
                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/change-password" element={<ChangePassword />} />

                {/* Product */}
                <Route path="/product/:id" element={<ProductDetails />} />

                {/* Cart */}
                <Route path="/cart" element={<Cart />} />

                {/* Wishlist */}
                <Route path="/wishlist" element={<Wishlist />} />

                {/* Profile */}
                <Route path="/profile" element={<Profile />} />

                {/* Address */}
                <Route path="/address" element={<Address />} />

                <Route path="/add-address" element={<AddAddress />} />

                <Route path="/edit-address/:id" element={<EditAddress />} />

                {/* Orders */}
                <Route path="/my-orders" element={<MyOrders />} />

                <Route path="/order-success" element={<OrderSuccess />} />

                <Route path="/order-details/:id" element={<OrderDetails />} />

                {/* Checkout */}
                <Route path="/checkout" element={<Checkout />} />

            </Routes>

            {!hideLayout && <Footer />}

        </>

    );

};

export default App;