import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const AuthenticationForm = ({ onAuthenticate, isLoading }) => {
  const [formData, setFormData] = useState({
    apiKey: '',
    profileKey: '',
    rememberCredentials: false
  });
  const [errors, setErrors] = useState({});
  const [showProfileKey, setShowProfileKey] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.apiKey?.trim()) {
      newErrors.apiKey = 'API Key is required';
    } else if (formData?.apiKey?.length < 20) {
      newErrors.apiKey = 'API Key must be at least 20 characters';
    }
    
    if (showProfileKey && !formData?.profileKey?.trim()) {
      newErrors.profileKey = 'Profile Key is required for Business/Enterprise plans';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;
    
    try {
      const result = await onAuthenticate(formData);
      if (result?.success) {
        navigate('/dashboard');
      } else {
        setErrors({ 
          apiKey: result?.error || 'Authentication failed. Please check your credentials.' 
        });
      }
    } catch (error) {
      setErrors({ 
        apiKey: 'Network error. Please try again.' 
      });
    }
  };

  const mockCredentials = {
    apiKey: 'demo_api_key_ayrshare_2025',
    profileKey: 'demo_profile_key_business'
  };

  const fillDemoCredentials = () => {
    setFormData({
      ...formData,
      apiKey: mockCredentials?.apiKey,
      profileKey: showProfileKey ? mockCredentials?.profileKey : ''
    });
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
            <Icon name="Share2" size={24} color="var(--color-primary-foreground)" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Welcome to Ayrshare</h1>
        <p className="text-muted-foreground">
          Enter your API credentials to access your social media dashboard
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Input
            label="API Key"
            type="password"
            placeholder="Enter your Ayrshare API key"
            value={formData?.apiKey}
            onChange={(e) => handleInputChange('apiKey', e?.target?.value)}
            error={errors?.apiKey}
            required
            description="Your unique API key from Ayrshare dashboard"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showProfileKey}
              onChange={(e) => setShowProfileKey(e?.target?.checked)}
              className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary focus:ring-2"
            />
            <span className="text-sm text-foreground">Business/Enterprise Plan</span>
          </label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={fillDemoCredentials}
            className="text-xs"
          >
            Use Demo
          </Button>
        </div>

        {showProfileKey && (
          <div>
            <Input
              label="Profile Key"
              type="password"
              placeholder="Enter your Profile key"
              value={formData?.profileKey}
              onChange={(e) => handleInputChange('profileKey', e?.target?.value)}
              error={errors?.profileKey}
              description="Required for Business and Enterprise plans"
            />
          </div>
        )}

        <div className="flex items-center justify-between">
          <Checkbox
            label="Remember credentials"
            checked={formData?.rememberCredentials}
            onChange={(e) => handleInputChange('rememberCredentials', e?.target?.checked)}
          />
          
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={16} className="text-success" />
            <span className="text-xs text-muted-foreground">SSL Secured</span>
          </div>
        </div>

        <Button
          type="submit"
          variant="default"
          size="lg"
          fullWidth
          loading={isLoading}
          iconName="LogIn"
          iconPosition="left"
        >
          {isLoading ? 'Authenticating...' : 'Sign In'}
        </Button>

        <div className="text-center space-y-2">
          <p className="text-xs text-muted-foreground">
            Need help? Check our{' '}
            <a href="#" className="text-primary hover:underline">
              API Documentation
            </a>
          </p>
          <p className="text-xs text-muted-foreground">
            Don't have an account?{' '}
            <a href="#" className="text-primary hover:underline">
              Upgrade to Business Plan
            </a>
          </p>
        </div>
      </form>
    </div>
  );
};

export default AuthenticationForm;