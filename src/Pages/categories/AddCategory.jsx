import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCategory, fetchCategories } from "../../features/category/categorySlice";
import { useNavigate } from "react-router-dom";

const AddCategory = () => {

  const [category, setCategory] = useState({
    name: "",
    description: ""
  });

  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCategory({
      ...category,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await dispatch(addCategory({
      name: category.name,
      description: category.description,
      userId: user.uid
    }));

    // Refetch categories to avoid duplicates
    dispatch(fetchCategories(user.uid));

    setCategory({
      name: "",
      description: ""
    });

    navigate("/categories");
  };

  return (
    <div className="min-h-screen bg-white font-[Poppins] flex items-center justify-center">

      <div className="w-[420px] p-8 rounded-xl shadow-xl border">

        <h2 className="text-3xl font-semibold text-gray-800 text-center">
          Add Category
        </h2>

        <p className="text-gray-500 text-center mb-6">
          Create a new expense category
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            placeholder="Category Name"
            name="name"
            value={category.name}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <textarea
            placeholder="Description"
            name="description"
            value={category.description}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows="3"
          ></textarea>

          <button
            type="submit"
            className="w-full py-2 rounded-lg text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105 transition shadow-md"
          >
            Add Category
          </button>

        </form>

      </div>

    </div>
  );
};

export default AddCategory;