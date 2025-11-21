import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import About from './pages/About';
import FarmerLogin from './pages/FarmerLogin';
import FarmerRegister from './pages/FarmerRegister';
import BuyerLogin from './pages/BuyerLogin';
import BuyerRegister from './pages/BuyerRegister';
import FarmerDashboard from './pages/FarmerDashboard';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import BuyerBrowse from './pages/BuyerBrowse';
import ProductDetail from './pages/ProductDetail';
import SubmitRequest from './pages/SubmitRequest';
import MyRequests from './pages/MyRequests';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/about" element={<About />} />
            
            {/* Auth Routes */}
            <Route path="/farmer/login" element={<FarmerLogin />} />
            <Route path="/farmer/register" element={<FarmerRegister />} />
            <Route path="/buyer/login" element={<BuyerLogin />} />
            <Route path="/buyer/register" element={<BuyerRegister />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            
            {/* Farmer Routes */}
            <Route 
              path="/farmer/dashboard" 
              element={
                <ProtectedRoute role="farmer">
                  <FarmerDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/farmer/add-product" 
              element={
                <ProtectedRoute role="farmer">
                  <AddProduct />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/farmer/edit-product/:id" 
              element={
                <ProtectedRoute role="farmer">
                  <EditProduct />
                </ProtectedRoute>
              } 
            />
            
            {/* Buyer Routes */}
            <Route 
              path="/buyer/browse" 
              element={
                <ProtectedRoute role="buyer">
                  <BuyerBrowse />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/buyer/product/:id" 
              element={
                <ProtectedRoute role="buyer">
                  <ProductDetail />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/buyer/request/:productId" 
              element={
                <ProtectedRoute role="buyer">
                  <SubmitRequest />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/buyer/my-requests" 
              element={
                <ProtectedRoute role="buyer">
                  <MyRequests />
                </ProtectedRoute>
              } 
            />
            
            {/* Admin Routes */}
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute role="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            
            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

