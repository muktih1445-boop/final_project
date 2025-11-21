import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX, FiUser, FiLogOut, FiHome, FiShoppingBag, FiInfo } from 'react-icons/fi';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl">🌾</span>
              <span className="text-xl font-bold text-primary-600">FarmMarket</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600">
              <FiHome className="inline mr-1" /> Home
            </Link>
            <Link to="/marketplace" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600">
              <FiShoppingBag className="inline mr-1" /> Marketplace
            </Link>
            <Link to="/about" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600">
              <FiInfo className="inline mr-1" /> About
            </Link>

            {isAuthenticated ? (
              <>
                {user.role === 'farmer' && (
                  <Link to="/farmer/dashboard" className="px-3 py-2 rounded-md text-sm font-medium text-primary-600">
                    Dashboard
                  </Link>
                )}
                {user.role === 'buyer' && (
                  <>
                    <Link to="/buyer/browse" className="px-3 py-2 rounded-md text-sm font-medium text-primary-600">
                      Browse
                    </Link>
                    <Link to="/buyer/my-requests" className="px-3 py-2 rounded-md text-sm font-medium text-primary-600">
                      My Requests
                    </Link>
                  </>
                )}
                {user.role === 'admin' && (
                  <Link to="/admin/dashboard" className="px-3 py-2 rounded-md text-sm font-medium text-primary-600">
                    Admin
                  </Link>
                )}
                <div className="flex items-center space-x-2 px-3 py-2">
                  <FiUser className="text-gray-600" />
                  <span className="text-sm text-gray-700">{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-red-600"
                >
                  <FiLogOut className="inline mr-1" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/farmer/login" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600">
                  Farmer Login
                </Link>
                <Link to="/buyer/login" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600">
                  Buyer Login
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-primary-600"
            >
              {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
            <Link
              to="/"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/marketplace"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              Marketplace
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>

            {isAuthenticated ? (
              <>
                {user.role === 'farmer' && (
                  <Link
                    to="/farmer/dashboard"
                    className="block px-3 py-2 rounded-md text-base font-medium text-primary-600"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                )}
                {user.role === 'buyer' && (
                  <>
                    <Link
                      to="/buyer/browse"
                      className="block px-3 py-2 rounded-md text-base font-medium text-primary-600"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Browse
                    </Link>
                    <Link
                      to="/buyer/my-requests"
                      className="block px-3 py-2 rounded-md text-base font-medium text-primary-600"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      My Requests
                    </Link>
                  </>
                )}
                {user.role === 'admin' && (
                  <Link
                    to="/admin/dashboard"
                    className="block px-3 py-2 rounded-md text-base font-medium text-primary-600"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Admin Dashboard
                  </Link>
                )}
                <div className="block px-3 py-2 text-base font-medium text-gray-700">
                  {user.name} ({user.role})
                </div>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/farmer/login"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Farmer Login
                </Link>
                <Link
                  to="/buyer/login"
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Buyer Login
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

