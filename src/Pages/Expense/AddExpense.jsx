import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchCategories } from "../../features/category/categorySlice";
import { addExpense } from "../../features/Expenses/expenseSlice";

const AddExpense = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const categories = useSelector((state) => state.category.categories);

  const [expense, setExpense] = useState({
    name: "",
    category: "",
    categoryId: "",
    amount: "",
    date: ""
  });

  useEffect(() => {
    if (user) {
      dispatch(fetchCategories(user.uid));
    }
  }, [user]);

  const handleChange = (e) => {

    setExpense({
      ...expense,
      [e.target.name]: e.target.value
    });

  };


  const handleCategoryChange = (e) => {

    const selectedCategory = categories.find(
      (cat) => cat.id === e.target.value
    );

    setExpense({
      ...expense,
      categoryId: selectedCategory.id,
      category: selectedCategory.name
    });

  };


  const handleSubmit = (e) => {

    e.preventDefault();

    const expenseData = {
      ...expense,
      amount: Number(expense.amount),
      userId: user.uid
    };

    dispatch(addExpense(expenseData));

    navigate("/expenses");

  };


  return (

    <div className="min-h-screen bg-white font-[Poppins] flex items-center justify-center">

      <div className="w-[420px] p-8 rounded-xl shadow-xl border">

        <h2 className="text-3xl font-semibold text-gray-800 text-center">
          Add Expense
        </h2>

        <p className="text-gray-500 text-center mb-6">
          Track a new expense
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="name"
            placeholder="Expense Name"
            value={expense.name}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-2"
          />

          <select
            value={expense.categoryId}
            onChange={handleCategoryChange}
            required
            className="w-full border rounded-lg px-4 py-2"
          >

            <option value="">Select Category</option>

            {categories?.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}

          </select>

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={expense.amount}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-2"
          />

          <input
            type="date"
            name="date"
            value={expense.date}
            onChange={handleChange}
            required
            className="w-full border rounded-lg px-4 py-2"
          />

          <button
            type="submit"
            className="w-full py-2 rounded-lg text-white bg-gradient-to-r from-blue-500 to-indigo-600"
          >
            Add Expense
          </button>

        </form>

      </div>

    </div>

  );

};

export default AddExpense;