import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { CartDrawerProvider } from './context/CartDrawerContext';
import { WishlistProvider } from './context/WishlistContext';

import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import CartDrawer from './components/common/CartDrawer';
import ScrollToTop from './components/common/ScrollToTop';

import HomePage from './pages/user/HomePage';
import ProductsPage from './pages/user/ProductsPage';
import ProductDetailPage from './pages/user/ProductDetailPage';
import CartPage from './pages/user/CartPage';
import CheckoutPage from './pages/user/CheckoutPage';
import OrderConfirmationPage from './pages/user/OrderConfirmationPage';
import OrdersPage from './pages/user/OrdersPage';
import WishlistPage from './pages/user/WishlistPage';
import LoginPage from './pages/user/LoginPage';
import RegisterPage from './pages/user/RegisterPage';
import ProfilePage from './pages/user/ProfilePage';
import NotFoundPage from './pages/user/NotFoundPage';

import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import AdminProductForm from './pages/admin/AdminProductForm';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
  const { user, isAdmin } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;
  return children;
};

const UserLayout = ({ children }) => (
  <>
    <Navbar />
    <CartDrawer />
    <main className="min-h-screen">{children}</main>
    <Footer />
  </>
);

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* User routes */}
        <Route path="/" element={<UserLayout><HomePage /></UserLayout>} />
        <Route path="/products" element={<UserLayout><ProductsPage /></UserLayout>} />
        <Route path="/products/:id" element={<UserLayout><ProductDetailPage /></UserLayout>} />
        <Route path="/cart" element={<UserLayout><CartPage /></UserLayout>} />
        <Route path="/wishlist" element={<UserLayout><WishlistPage /></UserLayout>} />
        <Route path="/login" element={<UserLayout><LoginPage /></UserLayout>} />
        <Route path="/register" element={<UserLayout><RegisterPage /></UserLayout>} />
        <Route
          path="/checkout"
          element={<ProtectedRoute><UserLayout><CheckoutPage /></UserLayout></ProtectedRoute>}
        />
        <Route
          path="/order-confirmation/:id"
          element={<ProtectedRoute><UserLayout><OrderConfirmationPage /></UserLayout></ProtectedRoute>}
        />
        <Route
          path="/orders"
          element={<ProtectedRoute><UserLayout><OrdersPage /></UserLayout></ProtectedRoute>}
        />
        <Route
          path="/profile"
          element={<ProtectedRoute><UserLayout><ProfilePage /></UserLayout></ProtectedRoute>}
        />

        {/* Admin routes */}
        <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="products/new" element={<AdminProductForm />} />
          <Route path="products/:id/edit" element={<AdminProductForm />} />
          <Route path="orders" element={<AdminOrders />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<UserLayout><NotFoundPage /></UserLayout>} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <CartDrawerProvider>
              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    fontFamily: "'Jost', system-ui, sans-serif",
                    fontSize: '13px',
                    letterSpacing: '0.05em',
                    borderRadius: '0px',
                  },
                  success: { iconTheme: { primary: '#1a1a1a', secondary: '#fff' } },
                }}
              />
              <AppRoutes />
            </CartDrawerProvider>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
