import { Route, Routes, useNavigate } from "react-router-dom"
import Login from "./Pages/auth/Login"
import Protectedroutes from "./Components/Protectedroutes"
import { useDispatch } from "react-redux"
import { useEffect } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { Loading, setUser } from "./features/auth/authSlice"
import { auth } from "./config/Firebase/Firebase"
import Signup from "./Pages/auth/Signup"
import Dashboard from "./Pages/layout/Dashboard"
import ForgotPassword from "./Pages/auth/ForgotPassword"
import Categories from "./Pages/categories/Categories"
import AddCategory from "./Pages/categories/AddCategory"
import EditCategory from "./Pages/categories/EditCategory"
import Expense from "./Pages/Expense/Expense"
import Error from "./Pages/Error"
import AddExpense from "./Pages/Expense/AddExpense"

const App = () => {

  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (user) => {

      if (user) {

        const userData={
          uid: user.uid,
          email: user.email,
          name: user.displayName,
          profileUrl: user.photoURL || null
        }
        dispatch(setUser(userData))
      } else {
        dispatch(setUser(null))
      }

      dispatch(Loading(false))

    })

    return () => unsubscribe()

  }, [dispatch, navigate])


  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      
      <Route
        path="/"
        element={
          <Protectedroutes>
            <Dashboard/>
          </Protectedroutes>
        }
      />

      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword/>} />
      <Route path="/categories" element={
        <Protectedroutes>
        <Categories />
      </Protectedroutes>
      } />

      <Route path="/add-category" element={ 
        <Protectedroutes>
          <AddCategory/>
        </Protectedroutes>
      } />

      <Route path="/edit-category/:id" element={
        <Protectedroutes>
          <EditCategory/>
        </Protectedroutes>
      } />

      <Route path="*" element={<Error/>} /> 
      <Route path="/expenses" element={
        <Protectedroutes>
        <Expense/>
        </Protectedroutes>
      } />

      <Route path="/add-expense" element={
        <Protectedroutes>
          <AddExpense/>
        </Protectedroutes>
      } />
    </Routes>
  )
}

export default App