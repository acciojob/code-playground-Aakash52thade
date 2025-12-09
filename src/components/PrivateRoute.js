import React from 'react' 
import {Navigate} from 'react-router-dom'

const PrivateRoute = ({isAuthenticated, children}) => {
  return (
    <div>
        {isAuthenticated ? children : <Navigate to='/login' />}
    </div>
  )
}

export default PrivateRoute