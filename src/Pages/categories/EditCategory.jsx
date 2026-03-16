import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateCategory } from "../../features/category/categorySlice";
import { useNavigate, useParams } from "react-router-dom";

const EditCategory = () => {

  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const categories = useSelector((state) => state.category.categories);

  const [category, setCategory] = useState({
    name: "",
    description: ""
  });

  useEffect(() => {

    const existingCategory = categories.find((cat) => cat.id === id);

    if (existingCategory) {
      setCategory({
        name: existingCategory.name,
        description: existingCategory.description
      });
    }

  }, [id, categories]);

  const handleChange = (e) => {

    setCategory({
      ...category,
      [e.target.name]: e.target.value
    });

  };

  const handleUpdate = async (e) => {

    e.preventDefault();

    await dispatch(updateCategory({
      id: id,
      name: category.name,
      description: category.description
    }));

    navigate("/categories");

  };

  return (

    <div className="min-h-screen bg-white font-[Poppins] flex items-center justify-center">

      <div className="w-[420px] p-8 rounded-xl shadow-xl border">

        <h2 className="text-3xl font-semibold text-gray-800 text-center">
          Edit Category
        </h2>

        <p className="text-gray-500 text-center mb-6">
          Update your category details
        </p>

        <form onSubmit={handleUpdate} className="space-y-5">

          <input
            type="text"
            name="name"
            value={category.name}
            onChange={handleChange}
            placeholder="Category Name"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <textarea
            name="description"
            value={category.description}
            onChange={handleChange}
            placeholder="Description"
            rows="3"
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            className="w-full py-2 rounded-lg text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105 transition shadow-md"
          >
            Update Category
          </button>

        </form>

      </div>

    </div>

  );

};

export default EditCategory;