import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useDispatch, useSelector } from 'react-redux'
import { login, logout, siginwithgoogle } from '../../features/auth/authSlice'

const Login = () => {

  const [input, setInput] = useState({
    email: "",
    password: ""
  })

  const dispatch = useDispatch()

  const { isLoading } = useSelector((state) => state.auth)

  const handleChange = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value
    })
  }

  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  useEffect(() => {

    if (user) {
      navigate("/")
    } else {
      navigate("/login")
    }

  }, [user, navigate])

  const handleLogin = (e) => {
    e.preventDefault()

    dispatch(login(input))
      .unwrap()
      .then(() => {
        toast.success("Login successful!")
      })
      .catch((error) => {
        toast.error(error)
      })
  }

  const handlelogout = (e) => {
    e.preventDefault()

    dispatch(logout())
      .unwrap()
      .then(() => {
        toast.success("Logout successful!")
      })
      .catch((error) => {
        toast.error(error)
      })
  }

  const handleGoogleLogin = () => {
    dispatch(siginwithgoogle())
  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-white font-[Poppins]">

      <div className="w-[380px] p-8 rounded-xl shadow-xl border">

        <h2 className="text-3xl font-semibold text-gray-800 text-center">
          Welcome Back
        </h2>

        <p className="text-gray-500 text-center mb-6">
          Login to your account
        </p>

        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="email"
            placeholder="Email"
            name="email"
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="password"
            placeholder="Password"
            name="password"
            onChange={handleChange}
            autoComplete='on'
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <p className="text-right text-sm">
            <Link to="/forgot-password" className="text-blue-600 hover:underline">
              Forgot Password?
            </Link>
          </p>

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            className="w-full py-2 rounded-lg text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105 transition shadow-md"
          >
            Login
          </button>

        </form>

        <div className="flex items-center my-5">

          <div className="flex-1 h-px bg-gray-300"></div>

          <span className="px-3 text-gray-500 text-sm">
            or
          </span>

          <div className="flex-1 h-px bg-gray-300"></div>

        </div>

        {/* GOOGLE LOGIN */}
        <button
          onClick={handleGoogleLogin}
          className="w-full border py-2 rounded-lg hover:bg-gray-100 transition font-medium"
        >
          Continue with Google
        </button>

        <p className="text-center text-gray-600 mt-6">
          Don't have an account?
          <Link to="/signup" className="text-green-600 font-medium ml-1">
            Signup
          </Link>
        </p>

      </div>

    </div>

  )
}

export default Login