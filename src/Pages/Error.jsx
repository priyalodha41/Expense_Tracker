import { useNavigate } from "react-router-dom";

const Error = () => {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-[Poppins] flex items-center justify-center">

      <div className="text-center px-6">

        {/* 404 Number */}
        <h1 className="text-8xl font-extrabold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
          404
        </h1>

        {/* Message */}
        <h2 className="text-3xl font-semibold text-gray-800 mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-500 mt-2 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist or may have been moved.
          Don't worry, you can head back to your dashboard.
        </p>

        {/* Button */}
        <button
          onClick={() => navigate("/")}
          className="mt-8 px-6 py-3 rounded-lg text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105 transition shadow-md"
        >
          Go Back to Dashboard
        </button>

      </div>

    </div>
  );
};

export default Error;