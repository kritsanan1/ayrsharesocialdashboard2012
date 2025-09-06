import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ScheduledPostCard = ({ post, onEdit, onCancel, onReschedule }) => {
  const getPlatformIcon = (platform) => {
    const icons = {
      facebook: 'Facebook',
      twitter: 'Twitter',
      instagram: 'Instagram',
      linkedin: 'Linkedin',
      youtube: 'Youtube',
      tiktok: 'Music',
      pinterest: 'Image'
    };
    return icons?.[platform?.toLowerCase()] || 'Globe';
  };

  const formatScheduledTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (date - now) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return `${Math.round(diffInHours)}h`;
    } else if (diffInHours < 168) {
      return `${Math.round(diffInHours / 24)}d`;
    } else {
      return date?.toLocaleDateString();
    }
  };

  const getTimeUntilPost = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = (date - now) / (1000 * 60);
    
    if (diffInMinutes < 60) {
      return `${Math.round(diffInMinutes)}m`;
    } else if (diffInMinutes < 1440) {
      return `${Math.round(diffInMinutes / 60)}h`;
    } else {
      return `${Math.round(diffInMinutes / 1440)}d`;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 card-shadow hover:border-primary/20 transition-smooth">
      <div className="flex items-start space-x-3">
        {/* Scheduled Time Indicator */}
        <div className="flex flex-col items-center space-y-1 flex-shrink-0">
          <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
            <Icon name="Clock" size={16} className="text-warning" />
          </div>
          <span className="text-xs text-warning font-medium">
            {getTimeUntilPost(post?.scheduledAt)}
          </span>
        </div>
        
        {/* Post Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              {post?.platforms?.map((platform, index) => (
                <div key={index} className="flex items-center space-x-1">
                  <Icon name={getPlatformIcon(platform)} size={14} className="text-muted-foreground" />
                  <span className="text-xs text-muted-foreground capitalize">{platform}</span>
                </div>
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              {new Date(post.scheduledAt)?.toLocaleString()}
            </span>
          </div>
          
          <p className="text-sm text-foreground mb-3 line-clamp-2">
            {post?.content}
          </p>
          
          {/* Media Preview */}
          {post?.media && post?.media?.length > 0 && (
            <div className="flex space-x-2 mb-3">
              {post?.media?.slice(0, 3)?.map((media, index) => (
                <div key={index} className="w-12 h-12 rounded overflow-hidden">
                  <Image 
                    src={media?.thumbnail || media?.url} 
                    alt={`Media ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              {post?.media?.length > 3 && (
                <div className="w-12 h-12 bg-muted/30 rounded flex items-center justify-center">
                  <span className="text-xs text-muted-foreground">
                    +{post?.media?.length - 3}
                  </span>
                </div>
              )}
            </div>
          )}
          
          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="xs"
              iconName="Edit"
              iconPosition="left"
              onClick={() => onEdit(post?.id)}
            >
              Edit
            </Button>
            <Button
              variant="ghost"
              size="xs"
              iconName="Calendar"
              iconPosition="left"
              onClick={() => onReschedule(post?.id)}
            >
              Reschedule
            </Button>
            <Button
              variant="ghost"
              size="xs"
              iconName="X"
              iconPosition="left"
              onClick={() => onCancel(post?.id)}
              className="text-error hover:text-error"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduledPostCard;