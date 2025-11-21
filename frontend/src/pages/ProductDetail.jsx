import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { FiMapPin, FiPackage, FiUser, FiPhone } from 'react-icons/fi';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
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
          <Link to="/buyer/browse" className="text-primary-600 hover:underline">
            Back to Browse
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/buyer/browse')}
          className="mb-4 text-primary-600 hover:underline"
        >
          ← Back to Browse
        </button>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {product.imageUrl && (
            <img
              src={product.imageUrl}
              alt={product.cerealType}
              className="w-full h-96 object-cover"
            />
          )}
          <div className="p-8">
            <h1 className="text-3xl font-bold mb-6 capitalize">{product.cerealType}</h1>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="space-y-4">
                <div className="flex items-center text-gray-700">
                  <FiMapPin className="mr-3 text-primary-600" size={20} />
                  <span className="font-medium">Location:</span>
                  <span className="ml-2">{product.location}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <FiPackage className="mr-3 text-primary-600" size={20} />
                  <span className="font-medium">Available Quantity:</span>
                  <span className="ml-2">{product.quantity} kg</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <FiUser className="mr-3 text-primary-600" size={20} />
                  <span className="font-medium">Farmer:</span>
                  <span className="ml-2">{product.farmerName || 'Anonymous'}</span>
                </div>
                {product.farmerPhone && (
                  <div className="flex items-center text-gray-700">
                    <FiPhone className="mr-3 text-primary-600" size={20} />
                    <span className="font-medium">Contact:</span>
                    <span className="ml-2">{product.farmerPhone}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t pt-6">
              <Link
                to={`/buyer/request/${product._id}`}
                className="block w-full text-center bg-primary-600 text-white py-3 rounded-lg hover:bg-primary-700 transition text-lg font-semibold"
              >
                Submit Purchase Request
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

