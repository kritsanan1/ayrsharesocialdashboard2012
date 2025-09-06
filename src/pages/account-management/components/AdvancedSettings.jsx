import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';

const AdvancedSettings = ({ settings, onUpdateSettings }) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [hasChanges, setHasChanges] = useState(false);

  const timezoneOptions = [
    { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'Europe/London', label: 'Greenwich Mean Time (GMT)' },
    { value: 'Europe/Paris', label: 'Central European Time (CET)' },
    { value: 'Asia/Tokyo', label: 'Japan Standard Time (JST)' },
    { value: 'Asia/Shanghai', label: 'China Standard Time (CST)' },
    { value: 'Australia/Sydney', label: 'Australian Eastern Time (AET)' }
  ];

  const compressionOptions = [
    { value: 'none', label: 'None', description: 'No compression (fastest)' },
    { value: 'gzip', label: 'GZIP', description: 'Good compression ratio' },
    { value: 'deflate', label: 'Deflate', description: 'Standard compression' },
    { value: 'br', label: 'Brotli', description: 'Best compression (slower)' }
  ];

  const handleSettingChange = (key, value) => {
    setLocalSettings(prev => ({
      ...prev,
      [key]: value
    }));
    setHasChanges(true);
  };

  const handleNestedSettingChange = (parent, key, value) => {
    setLocalSettings(prev => ({
      ...prev,
      [parent]: {
        ...prev?.[parent],
        [key]: value
      }
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onUpdateSettings(localSettings);
    setHasChanges(false);
  };

  const handleReset = () => {
    setLocalSettings(settings);
    setHasChanges(false);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 card-shadow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Settings" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Advanced Settings</h3>
            <p className="text-sm text-muted-foreground">Configure system preferences and optimizations</p>
          </div>
        </div>
        
        {hasChanges && (
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleReset}
            >
              Reset
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleSave}
              iconName="Save"
              iconPosition="left"
            >
              Save
            </Button>
          </div>
        )}
      </div>
      <div className="space-y-8">
        {/* Timezone Configuration */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-foreground flex items-center space-x-2">
            <Icon name="Clock" size={16} />
            <span>Timezone Settings</span>
          </h4>
          
          <Select
            label="Default Timezone"
            description="Used for post scheduling and analytics display"
            options={timezoneOptions}
            value={localSettings?.timezone}
            onChange={(value) => handleSettingChange('timezone', value)}
            searchable
          />

          <Checkbox
            label="Auto-detect timezone"
            description="Automatically use browser timezone for new posts"
            checked={localSettings?.autoDetectTimezone}
            onChange={(e) => handleSettingChange('autoDetectTimezone', e?.target?.checked)}
          />
        </div>

        {/* Compression Settings */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-foreground flex items-center space-x-2">
            <Icon name="Archive" size={16} />
            <span>API Response Compression</span>
          </h4>
          
          <Select
            label="Compression Method"
            description="Choose compression for API responses to reduce bandwidth"
            options={compressionOptions}
            value={localSettings?.compression}
            onChange={(value) => handleSettingChange('compression', value)}
          />

          <div className="bg-muted/30 rounded-md p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Info" size={16} className="text-primary" />
              <span className="text-sm font-medium text-foreground">Compression Impact</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Current method:</span>
                <span className="text-foreground ml-2 font-medium">{localSettings?.compression?.toUpperCase()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Estimated savings:</span>
                <span className="text-success ml-2 font-medium">
                  {localSettings?.compression === 'none' ? '0%' : 
                   localSettings?.compression === 'gzip' ? '65%' :
                   localSettings?.compression === 'deflate' ? '60%' : '70%'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-foreground flex items-center space-x-2">
            <Icon name="Bell" size={16} />
            <span>Notification Preferences</span>
          </h4>
          
          <div className="space-y-3">
            <Checkbox
              label="Real-time webhook notifications"
              description="Receive instant notifications for post status changes"
              checked={localSettings?.notifications?.webhooks}
              onChange={(e) => handleNestedSettingChange('notifications', 'webhooks', e?.target?.checked)}
            />

            <Checkbox
              label="API rate limit warnings"
              description="Get notified when approaching rate limits"
              checked={localSettings?.notifications?.rateLimits}
              onChange={(e) => handleNestedSettingChange('notifications', 'rateLimits', e?.target?.checked)}
            />

            <Checkbox
              label="Connection status alerts"
              description="Receive alerts for platform connection issues"
              checked={localSettings?.notifications?.connectionStatus}
              onChange={(e) => handleNestedSettingChange('notifications', 'connectionStatus', e?.target?.checked)}
            />

            <Checkbox
              label="Scheduled post reminders"
              description="Get reminders before scheduled posts go live"
              checked={localSettings?.notifications?.scheduledPosts}
              onChange={(e) => handleNestedSettingChange('notifications', 'scheduledPosts', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Performance Settings */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-foreground flex items-center space-x-2">
            <Icon name="Zap" size={16} />
            <span>Performance Optimization</span>
          </h4>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-foreground">API Request Timeout</label>
                <p className="text-xs text-muted-foreground">Maximum time to wait for API responses (seconds)</p>
              </div>
              <div className="w-24">
                <Input
                  type="number"
                  value={localSettings?.performance?.timeout}
                  onChange={(e) => handleNestedSettingChange('performance', 'timeout', parseInt(e?.target?.value))}
                  min="5"
                  max="60"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-foreground">Retry Attempts</label>
                <p className="text-xs text-muted-foreground">Number of retry attempts for failed requests</p>
              </div>
              <div className="w-24">
                <Input
                  type="number"
                  value={localSettings?.performance?.retryAttempts}
                  onChange={(e) => handleNestedSettingChange('performance', 'retryAttempts', parseInt(e?.target?.value))}
                  min="0"
                  max="5"
                />
              </div>
            </div>

            <Checkbox
              label="Enable request caching"
              description="Cache API responses to improve performance"
              checked={localSettings?.performance?.enableCaching}
              onChange={(e) => handleNestedSettingChange('performance', 'enableCaching', e?.target?.checked)}
            />

            <Checkbox
              label="Batch API requests"
              description="Combine multiple requests when possible"
              checked={localSettings?.performance?.batchRequests}
              onChange={(e) => handleNestedSettingChange('performance', 'batchRequests', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Data Management */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-foreground flex items-center space-x-2">
            <Icon name="Database" size={16} />
            <span>Data Management</span>
          </h4>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-foreground">Log Retention Period</label>
                <p className="text-xs text-muted-foreground">How long to keep API request logs (days)</p>
              </div>
              <div className="w-24">
                <Input
                  type="number"
                  value={localSettings?.dataManagement?.logRetention}
                  onChange={(e) => handleNestedSettingChange('dataManagement', 'logRetention', parseInt(e?.target?.value))}
                  min="1"
                  max="365"
                />
              </div>
            </div>

            <Checkbox
              label="Export settings backup"
              description="Automatically backup configuration settings"
              checked={localSettings?.dataManagement?.autoBackup}
              onChange={(e) => handleNestedSettingChange('dataManagement', 'autoBackup', e?.target?.checked)}
            />

            <div className="flex space-x-3 pt-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Download"
                iconPosition="left"
              >
                Export Settings
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Upload"
                iconPosition="left"
              >
                Import Settings
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedSettings;