import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const NavigationStatusIndicator = () => {
  const [connectionStatus, setConnectionStatus] = useState({
    connected: 11,
    total: 13,
    platforms: [
      { name: 'Facebook', status: 'connected', icon: 'Facebook' },
      { name: 'Twitter', status: 'connected', icon: 'Twitter' },
      { name: 'Instagram', status: 'connected', icon: 'Instagram' },
      { name: 'LinkedIn', status: 'connected', icon: 'Linkedin' },
      { name: 'YouTube', status: 'connected', icon: 'Youtube' },
      { name: 'TikTok', status: 'connected', icon: 'Music' },
      { name: 'Pinterest', status: 'error', icon: 'Image' },
      { name: 'Snapchat', status: 'connected', icon: 'Camera' },
      { name: 'Reddit', status: 'connected', icon: 'MessageCircle' },
      { name: 'Discord', status: 'connected', icon: 'MessageSquare' },
      { name: 'Telegram', status: 'connected', icon: 'Send' },
      { name: 'WhatsApp', status: 'warning', icon: 'MessageCircle' },
      { name: 'Mastodon', status: 'connected', icon: 'Globe' }
    ]
  });
  
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    // Simulate real-time status updates
    const interval = setInterval(() => {
      setConnectionStatus(prev => ({
        ...prev,
        connected: prev?.platforms?.filter(p => p?.status === 'connected')?.length
      }));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      default: return 'Circle';
    }
  };

  return (
    <div className="relative">
      <button
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-muted/50 transition-smooth focus-ring"
      >
        <div className={`w-2 h-2 rounded-full ${
          connectionStatus?.connected === connectionStatus?.total 
            ? 'bg-success animate-pulse-ring' 
            : connectionStatus?.connected > connectionStatus?.total * 0.8 
            ? 'bg-warning' :'bg-error'
        }`}></div>
        <span className="text-xs text-muted-foreground hidden sm:inline">
          {connectionStatus?.connected}/{connectionStatus?.total}
        </span>
      </button>
      {/* Expanded Status Panel */}
      {isExpanded && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-popover border border-border rounded-lg card-shadow z-1100 animate-slide-down">
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground">Platform Status</h3>
              <span className="text-xs text-muted-foreground">
                {connectionStatus?.connected} of {connectionStatus?.total} connected
              </span>
            </div>
            
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {connectionStatus?.platforms?.map((platform, index) => (
                <div key={index} className="flex items-center justify-between py-2 px-3 rounded-md hover:bg-muted/30">
                  <div className="flex items-center space-x-3">
                    <Icon name={platform?.icon} size={16} className="text-muted-foreground" />
                    <span className="text-sm text-foreground">{platform?.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon 
                      name={getStatusIcon(platform?.status)} 
                      size={14} 
                      className={getStatusColor(platform?.status)} 
                    />
                    <span className={`text-xs capitalize ${getStatusColor(platform?.status)}`}>
                      {platform?.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-3 pt-3 border-t border-border">
              <button className="w-full text-xs text-primary hover:text-primary/80 transition-smooth">
                Manage Connections
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavigationStatusIndicator;