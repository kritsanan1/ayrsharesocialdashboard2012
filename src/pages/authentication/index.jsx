import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthenticationForm from './components/AuthenticationForm';
import SocialPlatformStatus from './components/SocialPlatformStatus';
import SecurityBadges from './components/SecurityBadges';

const Authentication = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuthenticate = async (credentials) => {
    setIsLoading(true);
    
    try {
      // Simulate API authentication
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock validation - check against demo credentials
      const validApiKey = 'demo_api_key_ayrshare_2025';
      const validProfileKey = 'demo_profile_key_business';
      
      if (credentials?.apiKey === validApiKey) {
        // Store authentication data
        localStorage.setItem('auth_token', 'mock_jwt_token_' + Date.now());
        localStorage.setItem('user_data', JSON.stringify({
          id: 1,
          email: 'demo@ayrshare.com',
          name: 'Demo User',
          plan: credentials?.profileKey === validProfileKey ? 'Business' : 'Free',
          connectedPlatforms: 11,
          apiKey: credentials?.apiKey,
          profileKey: credentials?.profileKey
        }));
        
        if (credentials?.rememberCredentials) {
          localStorage.setItem('remember_credentials', 'true');
          localStorage.setItem('saved_api_key', credentials?.apiKey);
          if (credentials?.profileKey) {
            localStorage.setItem('saved_profile_key', credentials?.profileKey);
          }
        }
        
        return { success: true };
      } else {
        return { 
          success: false, 
          error: 'Invalid API key. Use demo credentials: demo_api_key_ayrshare_2025' 
        };
      }
    } catch (error) {
      return { 
        success: false, 
        error: 'Authentication failed. Please try again.' 
      };
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
      <div className="relative min-h-screen flex flex-col">
        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="w-full max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left Column - Authentication Form */}
              <div className="flex flex-col justify-center">
                <AuthenticationForm 
                  onAuthenticate={handleAuthenticate}
                  isLoading={isLoading}
                />
                
                {/* Security Badges - Mobile */}
                <div className="lg:hidden mt-8">
                  <SecurityBadges />
                </div>
              </div>
              
              {/* Right Column - Platform Status & Security */}
              <div className="space-y-8">
                <SocialPlatformStatus />
                
                {/* Security Badges - Desktop */}
                <div className="hidden lg:block">
                  <SecurityBadges />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <footer className="relative border-t border-border bg-card/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <p className="text-sm text-muted-foreground">
                  © {new Date()?.getFullYear()} Ayrshare. All rights reserved.
                </p>
              </div>
              
              <div className="flex items-center space-x-6">
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                  Privacy Policy
                </a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                  Terms of Service
                </a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                  Support
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Authentication;