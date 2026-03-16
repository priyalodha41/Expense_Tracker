import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deleteCategory, fetchCategories } from "../../features/category/categorySlice";
import Navbar from "../../Components/Navbar";

const Categories = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const cat = useSelector((state) => state.category.categories);

  useEffect(() => {

    if (!user) {
      navigate("/login");
    } else {
      dispatch(fetchCategories(user.uid));
    }

  }, [user, navigate, dispatch]);


  // DELETE CONFIRMATION
  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "⚠️ Are you sure you want to delete this category?\n\nAll related expenses will also be deleted."
    );

    if (confirmDelete) {
      dispatch(deleteCategory(id));
    }

  };


  return (
    <div>

      <Navbar />

      <div className="min-h-screen bg-white font-[Poppins] p-10">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">

          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
            Categories
          </h1>

          <Link
            to="/add-category"
            className="px-5 py-2 rounded-lg text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105 transition shadow-md"
          >
            + Add Category
          </Link>

        </div>


        {/* Table */}
        <div className="overflow-x-auto rounded-xl border shadow-sm">

          <table className="w-full text-left">

            <thead className="bg-gray-50">

              <tr className="text-gray-700">

                <th className="px-6 py-4 font-semibold">ID</th>
                <th className="px-6 py-4 font-semibold">Category Name</th>
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold">Actions</th>

              </tr>

            </thead>


            <tbody className="text-gray-600">

              {cat.length > 0 ? (
                cat.map((category, index) => {

                  return (
                    <tr key={category.id} className="border-t hover:bg-gray-50">

                      <td className="px-6 py-4">{index + 1}</td>

                      <td className="px-6 py-4">{category.name}</td>

                      <td className="px-6 py-4">{category.description}</td>

                      <td className="px-6 py-4">

                        <button
                          className="text-blue-500 hover:underline mr-4"
                          onClick={() => navigate(`/edit-category/${category.id}`)}
                        >
                          Edit
                        </button>

                        <button
                          className="text-red-500 hover:underline"
                          onClick={() => handleDelete(category.id)}
                        >
                          Delete
                        </button>

                      </td>

                    </tr>
                  );

                })
              ) : (
                <tr>
                  <td className="px-6 py-4 text-center" colSpan={4}>
                    No categories found.
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Categories;