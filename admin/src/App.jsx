import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import Categories from "./pages/Categories";
import AddCategory from "./pages/AddCategory";
import EditCategory from "./pages/EditCategory";
import Orders from "./pages/Orders";
import Users from "./pages/Users";
import Reviews from "./pages/Reviews";
import Coupons from "./pages/Coupons";
import AddCoupon from "./pages/AddCoupon";
import Banners from "./pages/Banners";
import AddBanner from "./pages/AddBanner";
import EditBanner from "./pages/EditBanner";
import OrderDetails from "./pages/OrderDetails";

// Wraps the existing Sidebar/Topbar layout and guards it behind login —
// previously this rendered unconditionally with no auth check.
const AdminLayout = ({ children }) => (
    <ProtectedRoute>
        <div className="d-flex">
            <Sidebar />
            <div className="flex-grow-1 bg-light" style={{ minHeight: "100vh" }}>
                <Topbar />
                <div className="p-4">{children}</div>
            </div>
        </div>
    </ProtectedRoute>
);

function App() {

    return (
        <Routes>

            <Route path="/login" element={<Login />} />

            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route path="/dashboard" element={<AdminLayout><Dashboard /></AdminLayout>} />

            {/* Product Routes */}
            <Route path="/products" element={<AdminLayout><Products /></AdminLayout>} />
            <Route path="/add-product" element={<AdminLayout><AddProduct /></AdminLayout>} />
            <Route path="/edit-product/:id" element={<AdminLayout><EditProduct /></AdminLayout>} />

            {/* Category Routes */}
            <Route path="/categories" element={<AdminLayout><Categories /></AdminLayout>} />
            <Route path="/add-category" element={<AdminLayout><AddCategory /></AdminLayout>} />
            <Route path="/edit-category/:id" element={<AdminLayout><EditCategory /></AdminLayout>} />

            {/* Order */}
            <Route path="/orders" element={<AdminLayout><Orders /></AdminLayout>} />
            <Route path="/order/:id" element={<AdminLayout><OrderDetails /></AdminLayout>} />

            {/* Users */}
            <Route path="/users" element={<AdminLayout><Users /></AdminLayout>} />

            {/* Reviews */}
            <Route path="/reviews" element={<AdminLayout><Reviews /></AdminLayout>} />

            {/* Coupons */}
            <Route path="/coupons" element={<AdminLayout><Coupons /></AdminLayout>} />
            <Route path="/add-coupon" element={<AdminLayout><AddCoupon /></AdminLayout>} />

            {/* Banner */}
            <Route path="/banners" element={<AdminLayout><Banners /></AdminLayout>} />
            <Route path="/add-banner" element={<AdminLayout><AddBanner /></AdminLayout>} />
            <Route path="/edit-banner/:id" element={<AdminLayout><EditBanner /></AdminLayout>} />

        </Routes>
    );

}

export default App;
