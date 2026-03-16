import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"
import Loader from "./Loader"

const Protectedroutes = ({ children }) => {

  const { user, isLoading } = useSelector((store) => store.auth)

  if (isLoading) {
    return <Loader />
  }

  if (!user) {
    return <Navigate to="/login" />
  }

  return children
}

export default Protectedroutes