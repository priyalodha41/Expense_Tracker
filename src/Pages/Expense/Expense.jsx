import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../../Components/Navbar";
import { fetchUserExpenses } from "../../features/Expenses/expenseSlice";

const Expense = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);
  const expenses = useSelector((state) => state.expense.expenses);
  const isloading = useSelector((state) => state.expense.isloading);

  useEffect(() => {

    if (!user) {
      navigate("/login");
    }

  }, [user]);


  useEffect(() => {

    if (user) {
      dispatch(fetchUserExpenses(user.uid));
    }

  }, [user]);


  if (isloading) {

    return (
      <div>
        <Navbar />
        <div className="p-10 text-gray-500">
          Loading expenses...
        </div>
      </div>
    );

  }


  return (

    <div>

      <Navbar />

      <div className="min-h-screen bg-white font-[Poppins] p-10">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
            Expenses
          </h1>

          <Link
            to="/add-expense"
            className="px-5 py-2 rounded-lg text-white bg-gradient-to-r from-blue-500 to-indigo-600"
          >
            + Add Expense
          </Link>

        </div>


        <div className="overflow-x-auto rounded-xl border shadow-sm">

          <table className="w-full text-left">

            <thead className="bg-gray-50">

              <tr>

                <th className="px-6 py-4">No.</th>
                <th className="px-6 py-4">Expense</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Date</th>

              </tr>

            </thead>

            <tbody>

              {expenses.length > 0 ? (

                expenses.map((exp, i) => (

                  <tr key={exp.id} className="border-t">

                    <td className="px-6 py-4">{i + 1}</td>
                    <td className="px-6 py-4">{exp.name}</td>
                    <td className="px-6 py-4">{exp.category}</td>
                    <td className="px-6 py-4 text-green-600">₹ {exp.amount}</td>
                    <td className="px-6 py-4">{exp.date}</td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="5" className="text-center py-6 text-gray-400">
                    No expenses added yet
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

export default Expense;