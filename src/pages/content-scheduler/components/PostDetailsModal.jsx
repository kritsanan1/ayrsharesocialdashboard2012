import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Image from '../../../components/AppImage';

const PostDetailsModal = ({ post, isOpen, onClose, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    content: post?.content || '',
    platforms: post?.platforms || [],
    scheduledTime: post?.scheduledTime || '',
    timezone: post?.timezone || 'America/New_York'
  });

  const platformOptions = [
    { value: 'facebook', label: 'Facebook' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'instagram', label: 'Instagram' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'youtube', label: 'YouTube' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'pinterest', label: 'Pinterest' }
  ];

  const timezoneOptions = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'UTC', label: 'UTC' }
  ];

  if (!isOpen || !post) return null;

  const handleSave = () => {
    onUpdate(post?.id, editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm({
      content: post?.content,
      platforms: post?.platforms,
      scheduledTime: post?.scheduledTime,
      timezone: post?.timezone
    });
    setIsEditing(false);
  };

  const formatDateTime = (dateTime) => {
    return new Date(dateTime)?.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getPlatformIcon = (platform) => {
    const platformIcons = {
      facebook: 'Facebook',
      twitter: 'Twitter',
      instagram: 'Instagram',
      linkedin: 'Linkedin',
      youtube: 'Youtube',
      tiktok: 'Music',
      pinterest: 'Image'
    };
    return platformIcons?.[platform] || 'Globe';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return 'text-primary bg-primary/10';
      case 'published': return 'text-success bg-success/10';
      case 'failed': return 'text-error bg-error/10';
      case 'draft': return 'text-warning bg-warning/10';
      default: return 'text-muted-foreground bg-muted/10';
    }
  };

  return (
    <div className="fixed inset-0 z-1200 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      {/* Modal */}
      <div className="relative bg-card border border-border rounded-lg shadow-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <Icon name="Calendar" size={20} className="text-primary" />
            <h2 className="text-lg font-semibold text-foreground">
              {isEditing ? 'Edit Scheduled Post' : 'Post Details'}
            </h2>
          </div>
          <div className="flex items-center space-x-2">
            {!isEditing && (
              <>
                <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} iconName="Edit" iconPosition="left">
                  Edit
                </Button>
                <Button variant="destructive" size="sm" onClick={() => onDelete(post?.id)} iconName="Trash2" iconPosition="left">
                  Delete
                </Button>
              </>
            )}
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {isEditing ? (
            <div className="space-y-4">
              <Input
                label="Post Content"
                type="text"
                value={editForm?.content}
                onChange={(e) => setEditForm(prev => ({ ...prev, content: e?.target?.value }))}
                placeholder="What's on your mind?"
                required
              />

              <Select
                label="Platforms"
                multiple
                options={platformOptions}
                value={editForm?.platforms}
                onChange={(value) => setEditForm(prev => ({ ...prev, platforms: value }))}
                placeholder="Select platforms"
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Schedule Time"
                  type="datetime-local"
                  value={editForm?.scheduledTime}
                  onChange={(e) => setEditForm(prev => ({ ...prev, scheduledTime: e?.target?.value }))}
                  required
                />

                <Select
                  label="Timezone"
                  options={timezoneOptions}
                  value={editForm?.timezone}
                  onChange={(value) => setEditForm(prev => ({ ...prev, timezone: value }))}
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <Button onClick={handleSave} iconName="Save" iconPosition="left">
                  Save Changes
                </Button>
                <Button variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Status and Platforms */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(post?.status)}`}>
                    {post?.status?.charAt(0)?.toUpperCase() + post?.status?.slice(1)}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  {post?.platforms?.map((platform) => (
                    <div key={platform} className="flex items-center space-x-1 px-2 py-1 bg-muted/30 rounded">
                      <Icon name={getPlatformIcon(platform)} size={14} />
                      <span className="text-xs text-foreground capitalize">{platform}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-2">Content</h3>
                <div className="bg-background border border-border rounded-lg p-4">
                  <p className="text-foreground whitespace-pre-wrap">{post?.content}</p>
                </div>
              </div>

              {/* Media */}
              {post?.media && post?.media?.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-2">Media ({post?.media?.length})</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {post?.media?.map((media, index) => (
                      <div key={index} className="relative aspect-square bg-muted/30 rounded-lg overflow-hidden">
                        <Image
                          src={media?.url}
                          alt={media?.alt || `Media ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2">
                          <span className="px-2 py-1 bg-background/80 rounded text-xs text-foreground">
                            {media?.type}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Schedule Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-2">Scheduled Time</h3>
                  <div className="bg-background border border-border rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="Clock" size={16} className="text-primary" />
                      <span className="text-foreground">{formatDateTime(post?.scheduledTime)}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Timezone: {post?.timezone || 'America/New_York'}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-2">Post Statistics</h3>
                  <div className="bg-background border border-border rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-sm">Created:</span>
                      <span className="text-foreground text-sm">
                        {new Date(post.createdAt)?.toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-sm">Modified:</span>
                      <span className="text-foreground text-sm">
                        {new Date(post.updatedAt)?.toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground text-sm">Post ID:</span>
                      <span className="text-foreground text-sm font-mono">#{post?.id}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Performance Preview */}
              {post?.status === 'published' && post?.analytics && (
                <div>
                  <h3 className="text-sm font-semibold text-foreground mb-2">Performance</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-background border border-border rounded-lg p-3 text-center">
                      <div className="text-lg font-semibold text-foreground">{post?.analytics?.likes}</div>
                      <div className="text-xs text-muted-foreground">Likes</div>
                    </div>
                    <div className="bg-background border border-border rounded-lg p-3 text-center">
                      <div className="text-lg font-semibold text-foreground">{post?.analytics?.shares}</div>
                      <div className="text-xs text-muted-foreground">Shares</div>
                    </div>
                    <div className="bg-background border border-border rounded-lg p-3 text-center">
                      <div className="text-lg font-semibold text-foreground">{post?.analytics?.comments}</div>
                      <div className="text-xs text-muted-foreground">Comments</div>
                    </div>
                    <div className="bg-background border border-border rounded-lg p-3 text-center">
                      <div className="text-lg font-semibold text-foreground">{post?.analytics?.reach}</div>
                      <div className="text-xs text-muted-foreground">Reach</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostDetailsModal;