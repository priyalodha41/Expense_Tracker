import { useState } from "react"
import { getAuth, sendPasswordResetEmail } from "firebase/auth"
import { toast } from "react-toastify"
import { app } from "../../config/Firebase/Firebase"

const ForgotPassword = () => {

  const [email,setEmail] = useState("")
  const auth = getAuth(app)

  const handleReset = async(e)=>{
    e.preventDefault()

    try{

      await sendPasswordResetEmail(auth, email, {
        url: "http://localhost:5173/login", 
        handleCodeInApp: false
      })

      toast.success("Password reset email sent! After resetting you will return to login.")

    }catch(error){

      toast.error(error.message)

    }
  }

  return(

    <div className="min-h-screen flex items-center justify-center bg-white font-[Poppins]">

      <div className="w-[380px] p-8 rounded-xl shadow-xl border">

        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Reset Password
        </h2>

        <p className="text-gray-500 text-center mb-6">
          Enter your email to reset password
        </p>

        <form onSubmit={handleReset} className="space-y-4">

          <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button className="w-full py-2 rounded-lg text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:scale-105 transition shadow-md">
            Send Reset Link
          </button>

        </form>

      </div>

    </div>

  )
}

export default ForgotPassword