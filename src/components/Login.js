import React from 'react'

const Login = ({isAuthenticated,logout,login}) => {
    
  return (
    <div>
        <h2>Login</h2>
        {isAuthenticated ? (
          <button onClick={logout}>Logout</button>
        )
        :(
          <button onClick={login}>Login</button>
        )}
    </div>
  )
}

export default Login