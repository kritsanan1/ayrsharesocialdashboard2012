import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const MediaPreview = ({ media, onClose, onSave, onDelete, isOpen }) => {
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({
    name: media?.name || '',
    altText: media?.altText || '',
    tags: media?.tags?.join(', ') || '',
    folder: media?.folder || 'default'
  });

  const [usageHistory] = useState([
    {
      id: 1,
      postTitle: "Summer Campaign Launch",
      platform: "Facebook",
      publishDate: "2025-01-05",
      engagement: { likes: 245, shares: 32, comments: 18 }
    },
    {
      id: 2,
      postTitle: "Product Showcase",
      platform: "Instagram",
      publishDate: "2025-01-03",
      engagement: { likes: 892, shares: 156, comments: 67 }
    },
    {
      id: 3,
      postTitle: "Weekly Newsletter",
      platform: "Twitter",
      publishDate: "2025-01-01",
      engagement: { likes: 124, shares: 45, comments: 12 }
    }
  ]);

  if (!isOpen || !media) return null;

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const handleSave = () => {
    const updatedMedia = {
      ...media,
      name: editData?.name,
      altText: editData?.altText,
      tags: editData?.tags?.split(',')?.map(tag => tag?.trim())?.filter(tag => tag),
      folder: editData?.folder
    };
    onSave(updatedMedia);
    setEditMode(false);
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = media?.url;
    link.download = media?.name;
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
  };

  const getPlatformIcon = (platform) => {
    switch (platform?.toLowerCase()) {
      case 'facebook': return 'Facebook';
      case 'instagram': return 'Instagram';
      case 'twitter': return 'Twitter';
      case 'linkedin': return 'Linkedin';
      default: return 'Share2';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-1200 p-4">
      <div className="bg-card rounded-lg border border-border w-full max-w-6xl max-h-[90vh] overflow-hidden flex">
        {/* Media Preview Section */}
        <div className="flex-1 bg-muted flex items-center justify-center relative">
          {media?.type?.startsWith('image/') ? (
            <Image
              src={media?.url}
              alt={media?.name}
              className="max-w-full max-h-full object-contain"
            />
          ) : media?.type?.startsWith('video/') ? (
            <video
              src={media?.url}
              controls
              className="max-w-full max-h-full"
            >
              Your browser does not support the video tag.
            </video>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-4 text-muted-foreground">
              <Icon name="File" size={64} />
              <p className="text-lg">{media?.name}</p>
              <p className="text-sm">Preview not available</p>
            </div>
          )}

          {/* Close Button */}
          <Button
            variant="secondary"
            size="icon"
            className="absolute top-4 right-4 bg-background/80 hover:bg-background"
            onClick={onClose}
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Details Panel */}
        <div className="w-96 border-l border-border flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">Media Details</h2>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setEditMode(!editMode)}
                  className={editMode ? 'text-primary' : ''}
                >
                  <Icon name="Edit" size={16} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleDownload}
                >
                  <Icon name="Download" size={16} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(media)}
                  className="text-error hover:text-error"
                >
                  <Icon name="Trash2" size={16} />
                </Button>
              </div>
            </div>

            {/* File Info */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type:</span>
                <span className="text-foreground capitalize">
                  {media?.type?.split('/')?.[0]}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Size:</span>
                <span className="text-foreground">{formatFileSize(media?.size)}</span>
              </div>
              {media?.dimensions && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dimensions:</span>
                  <span className="text-foreground">{media?.dimensions}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">Uploaded:</span>
                <span className="text-foreground">
                  {new Date(media.uploadDate)?.toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Usage:</span>
                <span className="text-foreground">{media?.usageCount} posts</span>
              </div>
            </div>
          </div>

          {/* Editable Details */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {editMode ? (
              <div className="space-y-4">
                <Input
                  label="File Name"
                  value={editData?.name}
                  onChange={(e) => setEditData(prev => ({ ...prev, name: e?.target?.value }))}
                />
                <Input
                  label="Alt Text"
                  value={editData?.altText}
                  onChange={(e) => setEditData(prev => ({ ...prev, altText: e?.target?.value }))}
                  description="Describe the image for accessibility"
                />
                <Input
                  label="Tags"
                  value={editData?.tags}
                  onChange={(e) => setEditData(prev => ({ ...prev, tags: e?.target?.value }))}
                  description="Comma-separated tags"
                />
                <div className="flex space-x-2">
                  <Button variant="default" onClick={handleSave} size="sm">
                    Save Changes
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setEditMode(false)} 
                    size="sm"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-foreground mb-2">File Name</h3>
                  <p className="text-sm text-muted-foreground">{media?.name}</p>
                </div>
                
                {media?.altText && (
                  <div>
                    <h3 className="text-sm font-medium text-foreground mb-2">Alt Text</h3>
                    <p className="text-sm text-muted-foreground">{media?.altText}</p>
                  </div>
                )}
                
                {media?.tags && media?.tags?.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-foreground mb-2">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {media?.tags?.map((tag, index) => (
                        <span
                          key={index}
                          className="text-xs bg-primary/10 text-primary px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {media?.source && (
                  <div>
                    <h3 className="text-sm font-medium text-foreground mb-2">Source</h3>
                    <p className="text-sm text-muted-foreground">{media?.source}</p>
                  </div>
                )}
              </div>
            )}

            {/* Usage History */}
            {usageHistory?.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-foreground mb-3">Usage History</h3>
                <div className="space-y-3">
                  {usageHistory?.map((usage) => (
                    <div
                      key={usage?.id}
                      className="p-3 bg-muted/30 rounded-lg border border-border"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-medium text-foreground">
                          {usage?.postTitle}
                        </h4>
                        <Icon
                          name={getPlatformIcon(usage?.platform)}
                          size={16}
                          className="text-muted-foreground"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        {new Date(usage.publishDate)?.toLocaleDateString()} • {usage?.platform}
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span className="flex items-center space-x-1">
                          <Icon name="Heart" size={12} />
                          <span>{usage?.engagement?.likes}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Icon name="Share2" size={12} />
                          <span>{usage?.engagement?.shares}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Icon name="MessageCircle" size={12} />
                          <span>{usage?.engagement?.comments}</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaPreview;