import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RecentPostCard = ({ post, onEdit, onDelete, onViewAnalytics }) => {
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

  const formatEngagement = (count) => {
    if (count >= 1000000) return `${(count / 1000000)?.toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000)?.toFixed(1)}K`;
    return count?.toString();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'published': return 'text-success';
      case 'failed': return 'text-error';
      case 'pending': return 'text-warning';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 card-shadow hover:border-primary/20 transition-smooth">
      <div className="flex items-start space-x-4">
        {/* Post Thumbnail */}
        {post?.thumbnail && (
          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
            <Image 
              src={post?.thumbnail} 
              alt="Post thumbnail"
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {/* Post Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              {post?.platforms?.map((platform, index) => (
                <div key={index} className="flex items-center space-x-1">
                  <Icon name={getPlatformIcon(platform)} size={16} className="text-muted-foreground" />
                  <span className="text-xs text-muted-foreground capitalize">{platform}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center space-x-2">
              <span className={`text-xs font-medium ${getStatusColor(post?.status)}`}>
                {post?.status}
              </span>
              <span className="text-xs text-muted-foreground">
                {new Date(post.publishedAt)?.toLocaleDateString()}
              </span>
            </div>
          </div>
          
          <p className="text-sm text-foreground mb-3 line-clamp-2">
            {post?.content}
          </p>
          
          {/* Engagement Stats */}
          <div className="flex items-center space-x-4 mb-3">
            <div className="flex items-center space-x-1">
              <Icon name="Heart" size={14} className="text-error" />
              <span className="text-xs text-muted-foreground">
                {formatEngagement(post?.likes)}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="MessageCircle" size={14} className="text-primary" />
              <span className="text-xs text-muted-foreground">
                {formatEngagement(post?.comments)}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Share2" size={14} className="text-accent" />
              <span className="text-xs text-muted-foreground">
                {formatEngagement(post?.shares)}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Eye" size={14} className="text-warning" />
              <span className="text-xs text-muted-foreground">
                {formatEngagement(post?.views)}
              </span>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="xs"
              iconName="BarChart3"
              iconPosition="left"
              onClick={() => onViewAnalytics(post?.id)}
            >
              Analytics
            </Button>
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
              iconName="Trash2"
              iconPosition="left"
              onClick={() => onDelete(post?.id)}
              className="text-error hover:text-error"
            >
              Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentPostCard;