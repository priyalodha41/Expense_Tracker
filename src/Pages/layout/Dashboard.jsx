import Navbar from "../../Components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchUserExpenses } from "../../features/Expenses/expenseSlice";
import { fetchCategories } from "../../features/category/categorySlice";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const Dashboard = () => {

  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const expenses = useSelector((state) => state.expense.expenses);
  const categories = useSelector((state) => state.category.categories);

  useEffect(() => {

    if (user) {
      dispatch(fetchUserExpenses(user.uid));
      dispatch(fetchCategories(user.uid));
    }

  }, [user, dispatch]);


  // total expenses
  const totalExpenses = expenses.reduce(
    (sum, exp) => sum + Number(exp.amount || 0),
    0
  );

  // total transactions
  const transactions = expenses.length;

  // number of categories
  const categoryCount = categories.length;

  // category chart data
  const categoryTotals = {};

  expenses.forEach((exp) => {

    if (!categoryTotals[exp.category]) {
      categoryTotals[exp.category] = 0;
    }

    categoryTotals[exp.category] += Number(exp.amount);

  });

  const chartData = Object.keys(categoryTotals).map((cat) => ({
    name: cat,
    value: categoryTotals[cat]
  }));


  const COLORS = [
    "#3B82F6",
    "#6366F1",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6"
  ];


  const recentTransactions = [...expenses].slice(0, 5);


  return (
    <div>

      <Navbar />

      <div className="min-h-screen bg-white font-[Poppins] p-10">

        {/* Heading */}
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
          Welcome to your Dashboard
        </h1>

        <p className="text-gray-600 mt-4">
          Here you can manage your expenses and categories.
        </p>


        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

          <div className="p-6 border rounded-xl shadow-sm">
            <p className="text-gray-500">Total Expenses</p>
            <h2 className="text-3xl font-bold text-blue-600 mt-2">
              ₹ {totalExpenses}
            </h2>
          </div>

          <div className="p-6 border rounded-xl shadow-sm">
            <p className="text-gray-500">Transactions</p>
            <h2 className="text-3xl font-bold text-indigo-600 mt-2">
              {transactions}
            </h2>
          </div>

          <div className="p-6 border rounded-xl shadow-sm">
            <p className="text-gray-500">Categories</p>
            <h2 className="text-3xl font-bold text-purple-600 mt-2">
              {categoryCount}
            </h2>
          </div>

        </div>


        {/* Chart */}
        <div className="mt-12 border rounded-xl shadow-sm p-6">

          <h2 className="text-xl font-semibold text-gray-700 mb-6">
            Expense Distribution
          </h2>

          {chartData.length === 0 ? (
            <p className="text-gray-500">No expenses available.</p>
          ) : (

            <ResponsiveContainer width="100%" height={350}>

              <PieChart>

                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={120}
                  label
                >

                  {chartData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          )}

        </div>


        {/* Recent Transactions */}
        <div className="mt-12 border rounded-xl shadow-sm p-6">

          <h2 className="text-xl font-semibold text-gray-700 mb-6">
            Recent Transactions
          </h2>

          {recentTransactions.length === 0 ? (
            <p className="text-gray-500">No transactions yet.</p>
          ) : (

            <table className="w-full text-left">

              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Amount</th>
                </tr>
              </thead>

              <tbody>

                {recentTransactions.map((exp) => (

                  <tr key={exp.id} className="border-t">

                    <td className="px-4 py-3">{exp.name}</td>

                    <td className="px-4 py-3">{exp.category}</td>

                    <td className="px-4 py-3 text-blue-600 font-semibold">
                      ₹ {exp.amount}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          )}

        </div>

      </div>

    </div>
  );
};

export default Dashboard;