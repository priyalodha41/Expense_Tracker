import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { signup } from '../../features/auth/authSlice'
import { toast } from 'react-toastify'

const Signup = () => {

  const dispatch = useDispatch()

  const [input,setInput] = useState({
    name:"",
    email:"",
    password:""
  })

  const handleChange = (e)=>{
    setInput({
      ...input,
      [e.target.name]: e.target.value
    })
  }

  const handleSignup = (e)=>{
    e.preventDefault()
    try{
      dispatch(signup(input))
      toast.success("Signup successful!")
    }
    catch(error){
      toast.error(error.message)
    }
  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-white font-[Poppins]">

      <div className="w-[380px] p-8 rounded-xl shadow-xl border">

        <h2 className="text-3xl font-semibold text-gray-800 text-center">
          Create Account
        </h2>

        <p className="text-gray-500 text-center mt-1 mb-6">
          Start your journey with us
        </p>

        <form onSubmit={handleSignup} className="space-y-4">

          <input
          type="text"
          placeholder="Full Name"
          name="name"
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <input
          type="email"
          placeholder="Email"
          name="email"
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <input
          type="password"
          placeholder="Password"
          name="password"
          onChange={handleChange}
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <button className="w-full py-2 rounded-lg text-white font-medium bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 transition duration-300 shadow-md">
            Signup
          </button>

        </form>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?
          <Link to="/login" className="text-blue-600 font-medium ml-1">
            Login
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Signup