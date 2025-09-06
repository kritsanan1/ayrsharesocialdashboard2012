import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConnectedAccountCard = ({ account, onReconnect, onDisconnect, onViewProfile }) => {
  const getPlatformIcon = (platform) => {
    const icons = {
      facebook: 'Facebook',
      twitter: 'Twitter',
      instagram: 'Instagram',
      linkedin: 'Linkedin',
      youtube: 'Youtube',
      tiktok: 'Music',
      pinterest: 'Image',
      snapchat: 'Camera',
      reddit: 'MessageCircle',
      discord: 'MessageSquare',
      telegram: 'Send',
      whatsapp: 'MessageCircle',
      mastodon: 'Globe'
    };
    return icons?.[platform?.toLowerCase()] || 'Globe';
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
    if (count >= 1000000) return `${(count / 1000000)?.toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000)?.toFixed(1)}K`;
    return count?.toString();
  };

  const getLastSyncText = (timestamp) => {
    const now = new Date();
    const lastSync = new Date(timestamp);
    const diffInMinutes = (now - lastSync) / (1000 * 60);
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${Math.round(diffInMinutes)}m ago`;
    if (diffInMinutes < 1440) return `${Math.round(diffInMinutes / 60)}h ago`;
    return `${Math.round(diffInMinutes / 1440)}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 card-shadow hover:border-primary/20 transition-smooth">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 bg-muted/30 rounded-lg flex items-center justify-center">
              <Icon name={getPlatformIcon(account?.platform)} size={20} className="text-foreground" />
            </div>
            <div className="absolute -bottom-1 -right-1">
              <Icon 
                name={getStatusIcon(account?.status)} 
                size={12} 
                className={getStatusColor(account?.status)} 
              />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-foreground capitalize">
              {account?.platform}
            </h3>
            <p className="text-xs text-muted-foreground">
              @{account?.username}
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-sm font-medium text-foreground">
            {formatFollowerCount(account?.followers)}
          </div>
          <div className="text-xs text-muted-foreground">followers</div>
        </div>
      </div>
      {/* Account Stats */}
      <div className="grid grid-cols-3 gap-3 mb-3">
        <div className="text-center">
          <div className="text-sm font-medium text-foreground">
            {account?.posts || 0}
          </div>
          <div className="text-xs text-muted-foreground">Posts</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-medium text-foreground">
            {formatFollowerCount(account?.engagement || 0)}
          </div>
          <div className="text-xs text-muted-foreground">Engagement</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-medium text-foreground">
            {account?.reach ? formatFollowerCount(account?.reach) : '0'}
          </div>
          <div className="text-xs text-muted-foreground">Reach</div>
        </div>
      </div>
      {/* Last Sync */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-muted-foreground">Last sync:</span>
        <span className="text-xs text-muted-foreground">
          {getLastSyncText(account?.lastSync)}
        </span>
      </div>
      {/* Action Buttons */}
      <div className="flex items-center space-x-2">
        {account?.status === 'connected' ? (
          <>
            <Button
              variant="ghost"
              size="xs"
              iconName="User"
              iconPosition="left"
              onClick={() => onViewProfile(account?.id)}
              className="flex-1"
            >
              Profile
            </Button>
            <Button
              variant="ghost"
              size="xs"
              iconName="Unlink"
              iconPosition="left"
              onClick={() => onDisconnect(account?.id)}
              className="text-error hover:text-error"
            >
              Disconnect
            </Button>
          </>
        ) : (
          <Button
            variant="outline"
            size="xs"
            iconName="Link"
            iconPosition="left"
            onClick={() => onReconnect(account?.id)}
            className="w-full"
          >
            Reconnect
          </Button>
        )}
      </div>
    </div>
  );
};

export default ConnectedAccountCard;