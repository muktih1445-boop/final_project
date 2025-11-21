import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FiPlus, FiEdit, FiTrash2, FiPackage, FiCheckCircle, FiXCircle } from 'react-icons/fi';

const FarmerDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/products/farmer/my-products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      await axios.delete(`/api/products/${id}`);
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Failed to delete product');
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">My Products</h1>
          <Link
            to="/farmer/add-product"
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition flex items-center"
          >
            <FiPlus className="mr-2" /> Add New Product
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <FiPackage className="text-6xl text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg mb-4">You haven't listed any products yet</p>
            <Link
              to="/farmer/add-product"
              className="inline-block bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition"
            >
              Add Your First Product
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                {product.imageUrl && (
                  <img
                    src={product.imageUrl}
                    alt={product.cerealType}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold capitalize">{product.cerealType}</h3>
                    <div className="flex items-center">
                      {product.isApproved ? (
                        <FiCheckCircle className="text-green-500" title="Approved" />
                      ) : (
                        <FiXCircle className="text-yellow-500" title="Pending Approval" />
                      )}
                    </div>
                  </div>
                  <div className="space-y-2 text-gray-600 mb-4">
                    <p>Location: {product.location}</p>
                    <p>Quantity: {product.quantity} kg</p>
                    <p className="text-sm">
                      Status: <span className="capitalize">{product.status}</span>
                    </p>
                    <p className="text-sm">
                      Approval: {product.isApproved ? 'Approved' : 'Pending'}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/farmer/edit-product/${product._id}`}
                      className="flex-1 bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition text-center flex items-center justify-center"
                    >
                      <FiEdit className="mr-1" /> Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition flex items-center justify-center"
                    >
                      <FiTrash2 className="mr-1" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmerDashboard;

