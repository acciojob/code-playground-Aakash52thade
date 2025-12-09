import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Login from './Login'; // Adjust path if needed: './components/Login'
import Playground from './Playground'; // Adjust path if needed: './components/Playground'
import PrivateRoute from './PrivateRoute'; // Adjust path if needed: './components/PrivateRoute'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => {
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
   
      <div className="main-container">
        <h1>Code Playground</h1>
        
        {/* Authentication Status Message */}
        <p>
          {isAuthenticated 
            ? "Logged in, Now you can enter Playground" 
            : "You are not authenticated, Please login first"}
        </p>

        {/* Navigation Links */}
        <nav>
         <li> <Link to="/playground">Playground</Link> </li>
          <li> <Link to="/login">Login</Link></li>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<p>page not found</p>} />
          
          <Route 
            path="/login" 
            element={<Login isAuthenticated={isAuthenticated} login={login} logout={logout} />} 
          />
          
          <Route 
            path="/playground" 
            element={
              <PrivateRoute isAuthenticated={isAuthenticated}>
                <Playground />
              </PrivateRoute>
            } 
          />
        </Routes>
      </div>
  
  );
}

export default App;