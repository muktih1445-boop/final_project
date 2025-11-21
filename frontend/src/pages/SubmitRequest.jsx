import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const SubmitRequest = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [formData, setFormData] = useState({
    quantityNeeded: '',
  });
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`/api/products/${productId}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      setError('Failed to load product');
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (parseFloat(formData.quantityNeeded) > product.quantity) {
      setError(`Requested quantity cannot exceed available quantity (${product.quantity} kg)`);
      return;
    }

    if (parseFloat(formData.quantityNeeded) <= 0) {
      setError('Quantity must be greater than 0');
      return;
    }

    setLoading(true);

    try {
      await axios.post('/api/requests', {
        productId,
        quantityNeeded: parseFloat(formData.quantityNeeded),
      });

      navigate('/buyer/my-requests');
    } catch (error) {
      console.error('Error submitting request:', error);
      setError(error.response?.data?.message || 'Failed to submit request');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-4">Product not found</p>
          <button
            onClick={() => navigate('/buyer/browse')}
            className="text-primary-600 hover:underline"
          >
            Back to Browse
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">Submit Purchase Request</h1>

        <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
          {/* Product Info */}
          <div className="border-b pb-6">
            <h2 className="text-xl font-semibold mb-4">Product Details</h2>
            <div className="space-y-2 text-gray-700">
              <p><span className="font-medium">Cereal Type:</span> <span className="capitalize">{product.cerealType}</span></p>
              <p><span className="font-medium">Location:</span> {product.location}</p>
              <p><span className="font-medium">Available Quantity:</span> {product.quantity} kg</p>
              <p><span className="font-medium">Farmer:</span> {product.farmerName || 'Anonymous'}</p>
            </div>
          </div>

          {/* Buyer Info */}
          <div className="border-b pb-6">
            <h2 className="text-xl font-semibold mb-4">Your Information</h2>
            <div className="space-y-2 text-gray-700">
              <p><span className="font-medium">Name:</span> {user.name}</p>
              <p><span className="font-medium">Phone:</span> {user.phone}</p>
              <p><span className="font-medium">Email:</span> {user.email}</p>
            </div>
          </div>

          {/* Request Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="quantityNeeded" className="block text-sm font-medium text-gray-700 mb-2">
                Quantity Needed (kg) *
              </label>
              <input
                type="number"
                id="quantityNeeded"
                required
                min="0"
                step="0.01"
                max={product.quantity}
                value={formData.quantityNeeded}
                onChange={(e) => setFormData({ ...formData, quantityNeeded: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder={`Enter quantity (max: ${product.quantity} kg)`}
              />
              <p className="mt-1 text-sm text-gray-500">
                Maximum available: {product.quantity} kg
              </p>
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg hover:bg-primary-700 transition disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Request'}
              </button>
              <button
                type="button"
                onClick={() => navigate(`/buyer/product/${productId}`)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmitRequest;

