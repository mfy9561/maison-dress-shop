import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center animate-fade-in">
      <p className="text-8xl font-sans font-light text-gray-100 select-none">404</p>
      <h1 className="text-3xl font-sans font-light mt-4 mb-3">Page Not Found</h1>
      <p className="text-gray-400 text-sm max-w-sm mb-10 leading-relaxed">
        The page you're looking for doesn't exist or has been moved. Let's get you back on track.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => navigate(-1)}
          className="border border-dark text-dark px-10 py-4 text-xs tracking-widest uppercase hover:bg-dark hover:text-white transition-all duration-300"
        >
          Go Back
        </button>
        <Link
          to="/"
          className="bg-dark text-white px-10 py-4 text-xs tracking-widest uppercase hover:bg-gray-800 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
