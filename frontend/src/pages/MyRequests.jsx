import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiPackage, FiClock, FiCheckCircle, FiXCircle } from 'react-icons/fi';

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await axios.get('/api/requests/buyer/my-requests');
      setRequests(response.data);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted':
        return 'text-green-600 bg-green-50';
      case 'rejected':
        return 'text-red-600 bg-red-50';
      case 'completed':
        return 'text-blue-600 bg-blue-50';
      default:
        return 'text-yellow-600 bg-yellow-50';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted':
      case 'completed':
        return <FiCheckCircle className="text-green-600" />;
      case 'rejected':
        return <FiXCircle className="text-red-600" />;
      default:
        return <FiClock className="text-yellow-600" />;
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">My Requests</h1>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : requests.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <FiPackage className="text-6xl text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">You haven't submitted any requests yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map((request) => (
              <div key={request._id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      {request.product?.imageUrl && (
                        <img
                          src={request.product.imageUrl}
                          alt={request.cerealType}
                          className="w-16 h-16 object-cover rounded-lg mr-4"
                        />
                      )}
                      <div>
                        <h3 className="text-xl font-semibold capitalize">{request.cerealType}</h3>
                        <p className="text-gray-600">
                          Quantity Requested: {request.quantityNeeded} kg
                        </p>
                        {request.product && (
                          <p className="text-sm text-gray-500">
                            Location: {request.product.location} | Available: {request.product.quantity} kg
                          </p>
                        )}
                        <p className="text-sm text-gray-500">
                          Farmer: {request.product?.farmerName || 'N/A'}
                        </p>
                      </div>
                    </div>
                    {request.farmerResponse && (
                      <div className="mt-2 p-3 bg-gray-50 rounded">
                        <p className="text-sm font-medium text-gray-700">Farmer Response:</p>
                        <p className="text-sm text-gray-600">{request.farmerResponse}</p>
                      </div>
                    )}
                  </div>
                  <div className="mt-4 md:mt-0 md:ml-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        request.status
                      )}`}
                    >
                      {getStatusIcon(request.status)}
                      <span className="ml-2 capitalize">{request.status}</span>
                    </span>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(request.createdAt).toLocaleDateString()}
                    </p>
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

export default MyRequests;

