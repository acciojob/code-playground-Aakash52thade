import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'; // Added BrowserRouter
import Login from './Login';
import Playground from './Playground';
import PrivateRoute from './PrivateRoute';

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

        {/* Navigation Links - FIXED: Added <ul> wrapper */}
        <nav>
          <ul> {/* Added this */}
            <li><Link to="/playground">Playground</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul> {/* Added this */}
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