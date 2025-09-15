// src/components/UserCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const UserCard = ({ user }) => {
  if (!user) return null;

  return (
    <div className="bg-white p-5 rounded-lg shadow-md transition-transform duration-300 hover:-translate-y-1 border border-gray-200">
      <h3 className="text-xl font-semibold text-indigo-600 mb-3">{user.name}</h3>
      
      <div className="space-y-2 mb-4">
        <p className="text-gray-600">
          <span className="font-medium text-gray-800">Email:</span> {user.email || '—'}
        </p>
        <p className="text-gray-600">
          <span className="font-medium text-gray-800">Phone:</span> {user.phone || '—'}
        </p>
        <p className="text-gray-600">
          <span className="font-medium text-gray-800">Website:</span> {user.website || '—'}
        </p>
        {user.company_name && (
          <p className="text-gray-600">
            <span className="font-medium text-gray-800">Company:</span> {user.company_name}
          </p>
        )}
      </div>

      <div className="flex justify-between items-center pt-3 border-t border-gray-100">
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Active
        </span>
        <Link 
          to={`/users/${user.id}`}
          className="text-indigo-600 hover:text-indigo-800 text-sm font-medium hover:underline transition-colors duration-200"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default UserCard;
