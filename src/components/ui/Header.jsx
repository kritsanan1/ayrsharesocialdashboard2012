import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    { label: 'Dashboard', path: '/dashboard', icon: 'BarChart3' },
    { label: 'Create', path: '/post-creation', icon: 'PenTool' },
    { label: 'Schedule', path: '/content-scheduler', icon: 'Calendar' },
    { label: 'Media', path: '/media-library', icon: 'Image' },
    { label: 'Accounts', path: '/account-management', icon: 'Settings' }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => location?.pathname === path;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-1000 bg-background border-b border-border nav-shadow">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Share2" size={20} color="var(--color-primary-foreground)" />
              </div>
              <span className="text-xl font-semibold text-foreground">Ayrshare</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth focus-ring ${
                  isActive(item?.path)
                    ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </button>
            ))}
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {/* Connection Status Indicator */}
            <div className="hidden sm:flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse-ring"></div>
              <span className="text-xs text-muted-foreground">Connected</span>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={20} />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 top-16 z-1200 bg-background/95 backdrop-blur-sm md:hidden">
            <nav className="flex flex-col p-6 space-y-4">
              {navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-smooth focus-ring ${
                    isActive(item?.path)
                      ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <span className="text-base font-medium">{item?.label}</span>
                </button>
              ))}
              
              {/* Mobile Connection Status */}
              <div className="flex items-center space-x-3 px-4 py-3 mt-6 border-t border-border">
                <div className="w-3 h-3 bg-success rounded-full animate-pulse-ring"></div>
                <span className="text-sm text-muted-foreground">All platforms connected</span>
              </div>
            </nav>
          </div>
        )}
      </header>
      {/* Content Spacer */}
      <div className="h-16"></div>
    </>
  );
};

export default Header;