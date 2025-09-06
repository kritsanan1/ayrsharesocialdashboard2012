import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthenticationGuard');
  }
  return context;
};

const AuthenticationGuard = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    checkAuthStatus();
  }, []);

  useEffect(() => {
    // Redirect logic
    if (!isLoading) {
      if (!isAuthenticated && location?.pathname !== '/authentication') {
        navigate('/authentication', { replace: true });
      } else if (isAuthenticated && location?.pathname === '/authentication') {
        navigate('/dashboard', { replace: true });
      }
    }
  }, [isAuthenticated, isLoading, location?.pathname, navigate]);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      const userData = localStorage.getItem('user_data');
      
      if (token && userData) {
        // Validate token with API
        const response = await validateToken(token);
        if (response?.valid) {
          setIsAuthenticated(true);
          setUser(JSON.parse(userData));
        } else {
          // Token invalid, clear storage
          localStorage.removeItem('auth_token');
          localStorage.removeItem('user_data');
          setIsAuthenticated(false);
          setUser(null);
        }
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const validateToken = async (token) => {
    // Simulate API call to validate token
    return new Promise((resolve) => {
      setTimeout(() => {
        // For demo purposes, consider token valid if it exists
        resolve({ valid: !!token });
      }, 500);
    });
  };

  const login = async (credentials) => {
    try {
      setIsLoading(true);
      
      // Simulate API login call
      const response = await authenticateUser(credentials);
      
      if (response?.success) {
        localStorage.setItem('auth_token', response?.token);
        localStorage.setItem('user_data', JSON.stringify(response?.user));
        setIsAuthenticated(true);
        setUser(response?.user);
        navigate('/dashboard', { replace: true });
        return { success: true };
      } else {
        return { success: false, error: response?.error };
      }
    } catch (error) {
      console.error('Login failed:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    setIsAuthenticated(false);
    setUser(null);
    navigate('/authentication', { replace: true });
  };

  const refreshToken = async () => {
    try {
      const currentToken = localStorage.getItem('auth_token');
      if (!currentToken) return false;

      // Simulate token refresh API call
      const response = await refreshAuthToken(currentToken);
      
      if (response?.success) {
        localStorage.setItem('auth_token', response?.token);
        return true;
      } else {
        logout();
        return false;
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
      logout();
      return false;
    }
  };

  const authenticateUser = async (credentials) => {
    // Simulate API authentication
    return new Promise((resolve) => {
      setTimeout(() => {
        if (credentials.email && credentials.password) {
          resolve({
            success: true,
            token: 'mock_jwt_token_' + Date.now(),
            user: {
              id: 1,
              email: credentials.email,
              name: 'Demo User',
              avatar: null,
              plan: 'Pro',
              connectedPlatforms: 11
            }
          });
        } else {
          resolve({
            success: false,
            error: 'Invalid credentials'
          });
        }
      }, 1000);
    });
  };

  const refreshAuthToken = async (token) => {
    // Simulate token refresh API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          token: 'refreshed_jwt_token_' + Date.now()
        });
      }, 500);
    });
  };

  // Set up token refresh interval
  useEffect(() => {
    if (isAuthenticated) {
      const interval = setInterval(() => {
        refreshToken();
      }, 15 * 60 * 1000); // Refresh every 15 minutes

      return () => clearInterval(interval);
    }
  }, [isAuthenticated]);

  const contextValue = {
    isAuthenticated,
    isLoading,
    user,
    login,
    logout,
    refreshToken,
    checkAuthStatus
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthenticationGuard;