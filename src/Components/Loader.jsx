const Loader = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 font-[Poppins]">

      <div className="flex flex-col items-center gap-6 p-10 bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl">
        <div className="relative w-16 h-16">

          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 border-r-indigo-500 animate-spin"></div>

          <div className="absolute inset-2 rounded-full bg-white"></div>

        </div>
        <p className="text-gray-700 text-lg font-medium animate-pulse">
          Loading your dashboard...
        </p>

      </div>

    </div>
  )
}

export default Loader