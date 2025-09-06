import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PlatformCard = ({ platform, onToggleConnection, onReconnect, onSettings }) => {
  const [isToggling, setIsToggling] = useState(false);

  const handleToggleConnection = async () => {
    setIsToggling(true);
    await onToggleConnection(platform?.id);
    setIsToggling(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'text-success';
      case 'error': return 'text-error';
      case 'warning': return 'text-warning';
      case 'disconnected': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'connected': return 'bg-success/10';
      case 'error': return 'bg-error/10';
      case 'warning': return 'bg-warning/10';
      case 'disconnected': return 'bg-muted/10';
      default: return 'bg-muted/10';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected': return 'CheckCircle';
      case 'error': return 'XCircle';
      case 'warning': return 'AlertTriangle';
      case 'disconnected': return 'Circle';
      default: return 'Circle';
    }
  };

  const formatFollowerCount = (count) => {
    if (count >= 1000000) {
      return `${(count / 1000000)?.toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000)?.toFixed(1)}K`;
    }
    return count?.toLocaleString();
  };

  const formatLastSync = (timestamp) => {
    const now = new Date();
    const syncTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - syncTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 card-shadow hover:shadow-lg transition-smooth">
      {/* Platform Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name={platform?.icon} size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{platform?.name}</h3>
            <p className="text-sm text-muted-foreground">@{platform?.username}</p>
          </div>
        </div>
        
        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStatusBg(platform?.status)}`}>
          <Icon name={getStatusIcon(platform?.status)} size={14} className={getStatusColor(platform?.status)} />
          <span className={`text-xs font-medium capitalize ${getStatusColor(platform?.status)}`}>
            {platform?.status}
          </span>
        </div>
      </div>
      {/* Platform Stats */}
      {platform?.status === 'connected' && (
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">{formatFollowerCount(platform?.followers)}</p>
            <p className="text-xs text-muted-foreground">Followers</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">{platform?.posts}</p>
            <p className="text-xs text-muted-foreground">Posts</p>
          </div>
        </div>
      )}
      {/* Connection Info */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Last Sync:</span>
          <span className="text-sm text-foreground">{formatLastSync(platform?.lastSync)}</span>
        </div>
        
        {platform?.status === 'connected' && (
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Permissions:</span>
            <div className="flex space-x-1">
              {platform?.permissions?.map((permission, index) => (
                <span key={index} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                  {permission}
                </span>
              ))}
            </div>
          </div>
        )}

        {platform?.status === 'error' && (
          <div className="bg-error/10 border border-error/20 rounded-md p-3">
            <p className="text-sm text-error">{platform?.errorMessage}</p>
          </div>
        )}
      </div>
      {/* Action Buttons */}
      <div className="flex space-x-2">
        {platform?.status === 'connected' ? (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={handleToggleConnection}
              loading={isToggling}
              iconName="Unlink"
              iconPosition="left"
              className="flex-1"
            >
              Disconnect
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSettings(platform?.id)}
              iconName="Settings"
              iconPosition="left"
            >
              Settings
            </Button>
          </>
        ) : platform?.status === 'error' ? (
          <>
            <Button
              variant="default"
              size="sm"
              onClick={() => onReconnect(platform?.id)}
              iconName="RefreshCw"
              iconPosition="left"
              className="flex-1"
            >
              Reconnect
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSettings(platform?.id)}
              iconName="Settings"
              iconPosition="left"
            >
              Fix
            </Button>
          </>
        ) : (
          <Button
            variant="default"
            size="sm"
            onClick={handleToggleConnection}
            loading={isToggling}
            iconName="Link"
            iconPosition="left"
            className="w-full"
          >
            Connect Account
          </Button>
        )}
      </div>
    </div>
  );
};

export default PlatformCard;