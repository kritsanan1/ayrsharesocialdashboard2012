import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PlatformSelector = ({ selectedPlatforms, setSelectedPlatforms, content, media }) => {
  const [showPreview, setShowPreview] = useState(null);

  const platforms = [
    {
      id: 'facebook',
      name: 'Facebook',
      icon: 'Facebook',
      color: '#1877F2',
      connected: true,
      followers: '2.4K',
      characterLimit: 63206
    },
    {
      id: 'twitter',
      name: 'Twitter',
      icon: 'Twitter',
      color: '#1DA1F2',
      connected: true,
      followers: '1.8K',
      characterLimit: 280
    },
    {
      id: 'instagram',
      name: 'Instagram',
      icon: 'Instagram',
      color: '#E4405F',
      connected: true,
      followers: '3.2K',
      characterLimit: 2200
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: 'Linkedin',
      color: '#0A66C2',
      connected: true,
      followers: '892',
      characterLimit: 3000
    },
    {
      id: 'youtube',
      name: 'YouTube',
      icon: 'Youtube',
      color: '#FF0000',
      connected: true,
      followers: '567',
      characterLimit: 5000
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      icon: 'Music',
      color: '#000000',
      connected: true,
      followers: '4.1K',
      characterLimit: 2200
    },
    {
      id: 'pinterest',
      name: 'Pinterest',
      icon: 'Image',
      color: '#BD081C',
      connected: false,
      followers: '234',
      characterLimit: 500
    },
    {
      id: 'snapchat',
      name: 'Snapchat',
      icon: 'Camera',
      color: '#FFFC00',
      connected: true,
      followers: '1.1K',
      characterLimit: 250
    },
    {
      id: 'reddit',
      name: 'Reddit',
      icon: 'MessageCircle',
      color: '#FF4500',
      connected: true,
      followers: '456',
      characterLimit: 40000
    },
    {
      id: 'discord',
      name: 'Discord',
      icon: 'MessageSquare',
      color: '#5865F2',
      connected: true,
      followers: '789',
      characterLimit: 2000
    },
    {
      id: 'telegram',
      name: 'Telegram',
      icon: 'Send',
      color: '#0088CC',
      connected: true,
      followers: '345',
      characterLimit: 4096
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      icon: 'MessageCircle',
      color: '#25D366',
      connected: false,
      followers: '123',
      characterLimit: 65536
    },
    {
      id: 'mastodon',
      name: 'Mastodon',
      icon: 'Globe',
      color: '#6364FF',
      connected: true,
      followers: '89',
      characterLimit: 500
    }
  ];

  const connectedPlatforms = platforms?.filter(p => p?.connected);

  const togglePlatform = (platformId) => {
    setSelectedPlatforms(prev => 
      prev?.includes(platformId)
        ? prev?.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const selectAll = () => {
    setSelectedPlatforms(connectedPlatforms?.map(p => p?.id));
  };

  const deselectAll = () => {
    setSelectedPlatforms([]);
  };

  const getPreviewContent = (platform) => {
    const maxLength = platform?.characterLimit;
    const truncatedContent = content?.length > maxLength 
      ? content?.substring(0, maxLength - 3) + '...'
      : content;
    
    return truncatedContent || "Your post content will appear here...";
  };

  const isOverLimit = (platform) => {
    return content?.length > platform?.characterLimit;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Select Platforms</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={selectAll}
          >
            Select All
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={deselectAll}
          >
            Clear
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {connectedPlatforms?.map((platform) => {
          const isSelected = selectedPlatforms?.includes(platform?.id);
          const overLimit = isOverLimit(platform);
          
          return (
            <div
              key={platform?.id}
              className={`relative p-4 rounded-lg border cursor-pointer transition-smooth ${
                isSelected
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
              }`}
              onClick={() => togglePlatform(platform?.id)}
            >
              <div className="flex items-center space-x-3 mb-3">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: platform?.color + '20' }}
                >
                  <Icon 
                    name={platform?.icon} 
                    size={16} 
                    style={{ color: platform?.color }}
                  />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-foreground">{platform?.name}</h4>
                  <p className="text-xs text-muted-foreground">{platform?.followers} followers</p>
                </div>
                <div className="flex items-center space-x-2">
                  {overLimit && (
                    <Icon name="AlertTriangle" size={16} className="text-error" />
                  )}
                  <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                    isSelected 
                      ? 'border-primary bg-primary' :'border-border'
                  }`}>
                    {isSelected && (
                      <Icon name="Check" size={12} className="text-primary-foreground" />
                    )}
                  </div>
                </div>
              </div>
              {/* Character Limit Indicator */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Character limit</span>
                  <span className={overLimit ? 'text-error' : 'text-muted-foreground'}>
                    {content?.length}/{platform?.characterLimit}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-1">
                  <div
                    className={`h-1 rounded-full transition-smooth ${
                      overLimit ? 'bg-error' : 'bg-primary'
                    }`}
                    style={{
                      width: `${Math.min((content?.length / platform?.characterLimit) * 100, 100)}%`
                    }}
                  />
                </div>
              </div>
              {/* Preview Button */}
              <Button
                variant="ghost"
                size="sm"
                className="w-full"
                onClick={(e) => {
                  e?.stopPropagation();
                  setShowPreview(showPreview === platform?.id ? null : platform?.id);
                }}
                iconName="Eye"
                iconPosition="left"
              >
                Preview
              </Button>
              {/* Preview Modal */}
              {showPreview === platform?.id && (
                <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-popover border border-border rounded-lg card-shadow z-50 animate-slide-down">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="text-sm font-medium text-foreground">
                      {platform?.name} Preview
                    </h5>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-6 h-6"
                      onClick={(e) => {
                        e?.stopPropagation();
                        setShowPreview(null);
                      }}
                    >
                      <Icon name="X" size={14} />
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <p className="text-sm text-foreground whitespace-pre-wrap">
                        {getPreviewContent(platform)}
                      </p>
                    </div>
                    
                    {media?.length > 0 && (
                      <div className="flex space-x-2">
                        {media?.slice(0, 4)?.map((item, index) => (
                          <div key={index} className="w-12 h-12 rounded bg-muted flex items-center justify-center">
                            <Icon 
                              name={item?.type === 'image' ? 'Image' : 'Play'} 
                              size={16} 
                              className="text-muted-foreground" 
                            />
                          </div>
                        ))}
                        {media?.length > 4 && (
                          <div className="w-12 h-12 rounded bg-muted flex items-center justify-center">
                            <span className="text-xs text-muted-foreground">+{media?.length - 4}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* Disconnected Platforms */}
      {platforms?.filter(p => !p?.connected)?.length > 0 && (
        <div className="mt-6 pt-6 border-t border-border">
          <h4 className="text-sm font-medium text-muted-foreground mb-3">
            Disconnected Platforms
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {platforms?.filter(p => !p?.connected)?.map((platform) => (
              <div
                key={platform?.id}
                className="p-3 rounded-lg border border-border opacity-50 cursor-not-allowed"
              >
                <div className="flex items-center space-x-2">
                  <div 
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: platform?.color + '20' }}
                  >
                    <Icon 
                      name={platform?.icon} 
                      size={12} 
                      style={{ color: platform?.color }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{platform?.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Selection Summary */}
      {selectedPlatforms?.length > 0 && (
        <div className="mt-4 p-3 bg-primary/10 rounded-lg">
          <p className="text-sm text-primary">
            {selectedPlatforms?.length} platform{selectedPlatforms?.length !== 1 ? 's' : ''} selected
          </p>
        </div>
      )}
    </div>
  );
};

export default PlatformSelector;