import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { toast } from "react-toastify";

const Navbar = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoading } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout())
      .unwrap()
      .then(() => {
        toast.success("Logout successful");
        navigate("/login");
      })
      .catch((err) => {
        toast.error(err);
      });
  };

  return (
    <nav className="w-full bg-white shadow-md font-[Poppins] border-b">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent hover:scale-105 transition">
            ExpenseTracker
          </h1>
        </Link>

        {/* Menu */}
        <div className="flex items-center gap-8 text-gray-700 font-medium">

          <Link
            to="/expenses"
            className="relative group"
          >
           Expenses
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all group-hover:w-full"></span>
          </Link>

          <Link
            to="/categories"
            className="relative group"
          >
            Categories
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all group-hover:w-full"></span>
          </Link>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            disabled={isLoading}
            className="px-4 py-2 rounded-lg text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105 transition shadow-md"
          >
            {isLoading ? "Logging out..." : "Logout"}
          </button>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;