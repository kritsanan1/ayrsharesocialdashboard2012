import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SocialPlatformStatus = () => {
  const [platforms, setPlatforms] = useState([
    { 
      id: 'facebook', 
      name: 'Facebook', 
      icon: 'Facebook', 
      status: 'connected',
      lastSync: '2 hours ago',
      followers: '12.5K'
    },
    { 
      id: 'instagram', 
      name: 'Instagram', 
      icon: 'Instagram', 
      status: 'connected',
      lastSync: '1 hour ago',
      followers: '8.2K'
    },
    { 
      id: 'twitter', 
      name: 'X (Twitter)', 
      icon: 'Twitter', 
      status: 'error',
      lastSync: '3 days ago',
      followers: '5.1K'
    },
    { 
      id: 'linkedin', 
      name: 'LinkedIn', 
      icon: 'Linkedin', 
      status: 'connected',
      lastSync: '30 minutes ago',
      followers: '3.8K'
    },
    { 
      id: 'youtube', 
      name: 'YouTube', 
      icon: 'Youtube', 
      status: 'connected',
      lastSync: '1 hour ago',
      followers: '15.2K'
    },
    { 
      id: 'tiktok', 
      name: 'TikTok', 
      icon: 'Music', 
      status: 'warning',
      lastSync: '12 hours ago',
      followers: '22.1K'
    },
    { 
      id: 'pinterest', 
      name: 'Pinterest', 
      icon: 'Image', 
      status: 'disconnected',
      lastSync: 'Never',
      followers: '0'
    },
    { 
      id: 'snapchat', 
      name: 'Snapchat', 
      icon: 'Camera', 
      status: 'connected',
      lastSync: '45 minutes ago',
      followers: '4.3K'
    },
    { 
      id: 'reddit', 
      name: 'Reddit', 
      icon: 'MessageCircle', 
      status: 'connected',
      lastSync: '2 hours ago',
      followers: '1.2K'
    },
    { 
      id: 'discord', 
      name: 'Discord', 
      icon: 'MessageSquare', 
      status: 'connected',
      lastSync: '15 minutes ago',
      followers: '892'
    },
    { 
      id: 'telegram', 
      name: 'Telegram', 
      icon: 'Send', 
      status: 'connected',
      lastSync: '1 hour ago',
      followers: '2.1K'
    },
    { 
      id: 'whatsapp', 
      name: 'WhatsApp', 
      icon: 'MessageCircle', 
      status: 'connected',
      lastSync: '30 minutes ago',
      followers: '567'
    },
    { 
      id: 'mastodon', 
      name: 'Mastodon', 
      icon: 'Globe', 
      status: 'disconnected',
      lastSync: 'Never',
      followers: '0'
    }
  ]);

  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      case 'disconnected': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      case 'disconnected': return 'Circle';
      default: return 'Circle';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'connected': return 'bg-success/10 border-success/20';
      case 'warning': return 'bg-warning/10 border-warning/20';
      case 'error': return 'bg-error/10 border-error/20';
      case 'disconnected': return 'bg-muted/10 border-border';
      default: return 'bg-muted/10 border-border';
    }
  };

  const handleConnect = (platformId) => {
    setPlatforms(prev => prev?.map(platform => 
      platform?.id === platformId 
        ? { ...platform, status: 'connected', lastSync: 'Just now' }
        : platform
    ));
  };

  const handleReconnect = (platformId) => {
    setPlatforms(prev => prev?.map(platform => 
      platform?.id === platformId 
        ? { ...platform, status: 'connected', lastSync: 'Just now' }
        : platform
    ));
  };

  const connectedCount = platforms?.filter(p => p?.status === 'connected')?.length;
  const totalCount = platforms?.length;

  const visiblePlatforms = isExpanded ? platforms : platforms?.slice(0, 6);

  return (
    <div className="w-full max-w-md mx-auto mt-8">
      <div className="bg-card border border-border rounded-lg p-6 card-shadow">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Social Accounts</h3>
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              connectedCount === totalCount ? 'bg-success' : 
              connectedCount > totalCount * 0.7 ? 'bg-warning' : 'bg-error'
            }`}></div>
            <span className="text-sm text-muted-foreground">
              {connectedCount}/{totalCount}
            </span>
          </div>
        </div>

        <div className="space-y-3 max-h-64 overflow-y-auto">
          {visiblePlatforms?.map((platform) => (
            <div 
              key={platform?.id} 
              className={`flex items-center justify-between p-3 rounded-md border transition-smooth ${getStatusBg(platform?.status)}`}
            >
              <div className="flex items-center space-x-3">
                <Icon name={platform?.icon} size={20} className="text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">{platform?.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {platform?.status === 'connected' ? `${platform?.followers} followers` : 'Not connected'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="text-right">
                  <div className="flex items-center space-x-1">
                    <Icon 
                      name={getStatusIcon(platform?.status)} 
                      size={14} 
                      className={getStatusColor(platform?.status)} 
                    />
                    <span className={`text-xs capitalize ${getStatusColor(platform?.status)}`}>
                      {platform?.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{platform?.lastSync}</p>
                </div>
                
                {platform?.status !== 'connected' && (
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => platform?.status === 'disconnected' ? handleConnect(platform?.id) : handleReconnect(platform?.id)}
                  >
                    {platform?.status === 'disconnected' ? 'Connect' : 'Fix'}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {platforms?.length > 6 && (
          <div className="mt-4 pt-4 border-t border-border">
            <Button
              variant="ghost"
              size="sm"
              fullWidth
              onClick={() => setIsExpanded(!isExpanded)}
              iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
              iconPosition="right"
            >
              {isExpanded ? 'Show Less' : `Show ${platforms?.length - 6} More`}
            </Button>
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            iconName="Plus"
            iconPosition="left"
          >
            Add New Platform
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SocialPlatformStatus;