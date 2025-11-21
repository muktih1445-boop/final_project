import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 text-gray-800">About FarmMarket</h1>
        
        <div className="bg-white rounded-lg shadow-md p-8 space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-primary-600">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              FarmMarket is a digital platform designed to bridge the gap between farmers and buyers. 
              We aim to create a seamless marketplace where farmers can showcase their cereal products 
              and buyers can easily discover and connect with them.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-primary-600">How It Works</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">For Farmers:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Create an account and verify your identity</li>
                  <li>List your cereal products with photos and details</li>
                  <li>Receive requests from interested buyers</li>
                  <li>Manage your product listings from your dashboard</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">For Buyers:</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Browse available cereal products from various farmers</li>
                  <li>Search and filter by type, location, and quantity</li>
                  <li>Submit purchase requests with your requirements</li>
                  <li>Track your requests and communicate with farmers</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-primary-600">Features</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Easy product listing with photo uploads</li>
              <li>Advanced search and filtering capabilities</li>
              <li>Direct communication between farmers and buyers</li>
              <li>Secure authentication and user management</li>
              <li>Admin oversight for quality control</li>
              <li>Mobile-responsive design for access anywhere</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4 text-primary-600">Contact Us</h2>
            <p className="text-gray-700">
              If you have any questions or need support, please reach out to us through the platform 
              or contact our admin team.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;

