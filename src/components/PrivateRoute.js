import React from 'react' 
import {Navigate} from 'react-router-dom'

const PrivateRoute = ({isAuthenticated, children}) => {
  return (
    // Remove the wrapping <div> - it should return directly
    isAuthenticated ? children : <Navigate to='/login' />
  )
}

export default PrivateRoute