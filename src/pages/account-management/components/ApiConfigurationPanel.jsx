import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ApiConfigurationPanel = ({ apiConfig, onUpdateConfig }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedConfig, setEditedConfig] = useState(apiConfig);
  const [showApiKey, setShowApiKey] = useState(false);

  const handleSave = () => {
    onUpdateConfig(editedConfig);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedConfig(apiConfig);
    setIsEditing(false);
  };

  const getUsagePercentage = (used, limit) => {
    return Math.min((used / limit) * 100, 100);
  };

  const getUsageColor = (percentage) => {
    if (percentage >= 90) return 'bg-error';
    if (percentage >= 75) return 'bg-warning';
    return 'bg-success';
  };

  const maskApiKey = (key) => {
    if (!key) return '';
    return key?.substring(0, 8) + '•'?.repeat(key?.length - 12) + key?.substring(key?.length - 4);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 card-shadow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Key" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">API Configuration</h3>
            <p className="text-sm text-muted-foreground">Manage your API keys and settings</p>
          </div>
        </div>
        
        <Button
          variant={isEditing ? "outline" : "ghost"}
          size="sm"
          onClick={() => setIsEditing(!isEditing)}
          iconName={isEditing ? "X" : "Edit"}
          iconPosition="left"
        >
          {isEditing ? 'Cancel' : 'Edit'}
        </Button>
      </div>
      <div className="space-y-6">
        {/* API Key Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-md font-medium text-foreground">API Key</h4>
            <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${
              apiConfig?.apiKeyStatus === 'active' ? 'bg-success/10' : 'bg-error/10'
            }`}>
              <Icon 
                name={apiConfig?.apiKeyStatus === 'active' ? 'CheckCircle' : 'XCircle'} 
                size={14} 
                className={apiConfig?.apiKeyStatus === 'active' ? 'text-success' : 'text-error'} 
              />
              <span className={`text-xs font-medium capitalize ${
                apiConfig?.apiKeyStatus === 'active' ? 'text-success' : 'text-error'
              }`}>
                {apiConfig?.apiKeyStatus}
              </span>
            </div>
          </div>

          {isEditing ? (
            <div className="space-y-2">
              <Input
                type={showApiKey ? "text" : "password"}
                value={editedConfig?.apiKey}
                onChange={(e) => setEditedConfig({...editedConfig, apiKey: e?.target?.value})}
                placeholder="Enter your API key"
              />
              <Button
                variant="ghost"
                size="xs"
                onClick={() => setShowApiKey(!showApiKey)}
                iconName={showApiKey ? "EyeOff" : "Eye"}
                iconPosition="left"
              >
                {showApiKey ? 'Hide' : 'Show'} API Key
              </Button>
            </div>
          ) : (
            <div className="bg-muted/30 rounded-md p-3 font-mono text-sm">
              {maskApiKey(apiConfig?.apiKey)}
            </div>
          )}
        </div>

        {/* Profile Key Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-md font-medium text-foreground">Profile Key</h4>
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
              Business/Enterprise
            </span>
          </div>

          {isEditing ? (
            <Input
              type="text"
              value={editedConfig?.profileKey}
              onChange={(e) => setEditedConfig({...editedConfig, profileKey: e?.target?.value})}
              placeholder="Enter your profile key (optional)"
            />
          ) : (
            <div className="bg-muted/30 rounded-md p-3 font-mono text-sm">
              {apiConfig?.profileKey ? maskApiKey(apiConfig?.profileKey) : 'Not configured'}
            </div>
          )}
        </div>

        {/* Rate Limiting */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-foreground">Rate Limiting</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Hourly Requests</span>
                <span className="text-sm text-foreground">
                  {apiConfig?.rateLimits?.hourly?.used}/{apiConfig?.rateLimits?.hourly?.limit}
                </span>
              </div>
              <div className="w-full bg-muted/30 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-smooth ${getUsageColor(getUsagePercentage(apiConfig?.rateLimits?.hourly?.used, apiConfig?.rateLimits?.hourly?.limit))}`}
                  style={{ width: `${getUsagePercentage(apiConfig?.rateLimits?.hourly?.used, apiConfig?.rateLimits?.hourly?.limit)}%` }}
                ></div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Daily Requests</span>
                <span className="text-sm text-foreground">
                  {apiConfig?.rateLimits?.daily?.used}/{apiConfig?.rateLimits?.daily?.limit}
                </span>
              </div>
              <div className="w-full bg-muted/30 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-smooth ${getUsageColor(getUsagePercentage(apiConfig?.rateLimits?.daily?.used, apiConfig?.rateLimits?.daily?.limit))}`}
                  style={{ width: `${getUsagePercentage(apiConfig?.rateLimits?.daily?.used, apiConfig?.rateLimits?.daily?.limit)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Webhook Configuration */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-foreground">Webhook Configuration</h4>
          
          {isEditing ? (
            <div className="space-y-3">
              <Input
                type="url"
                label="Webhook URL"
                value={editedConfig?.webhookUrl}
                onChange={(e) => setEditedConfig({...editedConfig, webhookUrl: e?.target?.value})}
                placeholder="https://your-domain.com/webhook"
              />
              <Input
                type="text"
                label="Secret Key"
                value={editedConfig?.webhookSecret}
                onChange={(e) => setEditedConfig({...editedConfig, webhookSecret: e?.target?.value})}
                placeholder="Enter webhook secret"
              />
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Endpoint URL:</span>
                <span className="text-sm text-foreground font-mono">
                  {apiConfig?.webhookUrl || 'Not configured'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Status:</span>
                <div className={`flex items-center space-x-2 px-2 py-1 rounded ${
                  apiConfig?.webhookStatus === 'active' ? 'bg-success/10' : 'bg-muted/10'
                }`}>
                  <Icon 
                    name={apiConfig?.webhookStatus === 'active' ? 'CheckCircle' : 'Circle'} 
                    size={12} 
                    className={apiConfig?.webhookStatus === 'active' ? 'text-success' : 'text-muted-foreground'} 
                  />
                  <span className={`text-xs capitalize ${
                    apiConfig?.webhookStatus === 'active' ? 'text-success' : 'text-muted-foreground'
                  }`}>
                    {apiConfig?.webhookStatus}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Save/Cancel Buttons */}
        {isEditing && (
          <div className="flex space-x-3 pt-4 border-t border-border">
            <Button
              variant="default"
              onClick={handleSave}
              iconName="Save"
              iconPosition="left"
            >
              Save Changes
            </Button>
            <Button
              variant="outline"
              onClick={handleCancel}
            >
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApiConfigurationPanel;