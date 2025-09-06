import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import RecentPostCard from './RecentPostCard';

const ActivityFeed = ({ posts, onEdit, onDelete, onViewAnalytics }) => {
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const platformOptions = [
    { value: 'all', label: 'All Platforms' },
    { value: 'facebook', label: 'Facebook' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'instagram', label: 'Instagram' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'youtube', label: 'YouTube' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'pinterest', label: 'Pinterest' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'published', label: 'Published' },
    { value: 'failed', label: 'Failed' },
    { value: 'pending', label: 'Pending' }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'engagement', label: 'Highest Engagement' },
    { value: 'platform', label: 'Platform' }
  ];

  const filteredPosts = posts?.filter(post => {
      if (filterPlatform !== 'all' && !post?.platforms?.includes(filterPlatform)) {
        return false;
      }
      if (filterStatus !== 'all' && post?.status !== filterStatus) {
        return false;
      }
      return true;
    })?.sort((a, b) => {
      switch (sortBy) {
        case 'engagement':
          return (b?.likes + b?.comments + b?.shares) - (a?.likes + a?.comments + a?.shares);
        case 'platform':
          return a?.platforms?.[0]?.localeCompare(b?.platforms?.[0]);
        default:
          return new Date(b.publishedAt) - new Date(a.publishedAt);
      }
    });

  return (
    <div className="bg-card border border-border rounded-lg card-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="RefreshCw"
              iconPosition="left"
            >
              Refresh
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="Download"
              iconPosition="left"
            >
              Export
            </Button>
          </div>
        </div>
        
        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            placeholder="Filter by platform"
            options={platformOptions}
            value={filterPlatform}
            onChange={setFilterPlatform}
          />
          <Select
            placeholder="Filter by status"
            options={statusOptions}
            value={filterStatus}
            onChange={setFilterStatus}
          />
          <Select
            placeholder="Sort by"
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
          />
        </div>
      </div>
      <div className="p-6">
        {filteredPosts?.length === 0 ? (
          <div className="text-center py-12">
            <Icon name="FileText" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No posts found</h3>
            <p className="text-muted-foreground mb-4">
              {posts?.length === 0 
                ? "You haven't created any posts yet." :"No posts match your current filters."
              }
            </p>
            <Button
              variant="default"
              iconName="Plus"
              iconPosition="left"
            >
              Create Your First Post
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPosts?.map((post) => (
              <RecentPostCard
                key={post?.id}
                post={post}
                onEdit={onEdit}
                onDelete={onDelete}
                onViewAnalytics={onViewAnalytics}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityFeed;