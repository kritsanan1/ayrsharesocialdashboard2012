import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import ScheduledPostCard from './ScheduledPostCard';

const UpcomingSchedule = ({ scheduledPosts, onEdit, onCancel, onReschedule }) => {
  const [viewMode, setViewMode] = useState('list'); // list or calendar
  const [timeFilter, setTimeFilter] = useState('24h'); // 24h, 7d, 30d

  const filterPostsByTime = (posts) => {
    const now = new Date();
    const cutoffTime = new Date();
    
    switch (timeFilter) {
      case '24h':
        cutoffTime?.setHours(now?.getHours() + 24);
        break;
      case '7d':
        cutoffTime?.setDate(now?.getDate() + 7);
        break;
      case '30d':
        cutoffTime?.setDate(now?.getDate() + 30);
        break;
      default:
        return posts;
    }
    
    return posts?.filter(post => new Date(post.scheduledAt) <= cutoffTime);
  };

  const filteredPosts = filterPostsByTime(scheduledPosts)?.sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt));

  const getNextPostTime = () => {
    if (filteredPosts?.length === 0) return null;
    const nextPost = filteredPosts?.[0];
    const now = new Date();
    const scheduledTime = new Date(nextPost.scheduledAt);
    const diffInMinutes = (scheduledTime - now) / (1000 * 60);
    
    if (diffInMinutes < 60) {
      return `${Math.round(diffInMinutes)} minutes`;
    } else if (diffInMinutes < 1440) {
      return `${Math.round(diffInMinutes / 60)} hours`;
    } else {
      return `${Math.round(diffInMinutes / 1440)} days`;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg card-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Upcoming Schedule</h2>
            {filteredPosts?.length > 0 && (
              <p className="text-sm text-muted-foreground">
                Next post in {getNextPostTime()}
              </p>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex bg-muted/30 rounded-lg p-1">
              <Button
                variant={timeFilter === '24h' ? 'default' : 'ghost'}
                size="xs"
                onClick={() => setTimeFilter('24h')}
              >
                24h
              </Button>
              <Button
                variant={timeFilter === '7d' ? 'default' : 'ghost'}
                size="xs"
                onClick={() => setTimeFilter('7d')}
              >
                7d
              </Button>
              <Button
                variant={timeFilter === '30d' ? 'default' : 'ghost'}
                size="xs"
                onClick={() => setTimeFilter('30d')}
              >
                30d
              </Button>
            </div>
            <Button
              variant="ghost"
              size="sm"
              iconName="Calendar"
              iconPosition="left"
            >
              View Calendar
            </Button>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <div className="text-lg font-semibold text-foreground">
              {filteredPosts?.length}
            </div>
            <div className="text-xs text-muted-foreground">Scheduled</div>
          </div>
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <div className="text-lg font-semibold text-foreground">
              {filteredPosts?.filter(p => new Date(p.scheduledAt) < new Date(Date.now() + 24*60*60*1000))?.length}
            </div>
            <div className="text-xs text-muted-foreground">Today</div>
          </div>
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <div className="text-lg font-semibold text-foreground">
              {[...new Set(filteredPosts.flatMap(p => p.platforms))]?.length}
            </div>
            <div className="text-xs text-muted-foreground">Platforms</div>
          </div>
        </div>
      </div>
      <div className="p-6">
        {filteredPosts?.length === 0 ? (
          <div className="text-center py-12">
            <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No scheduled posts</h3>
            <p className="text-muted-foreground mb-4">
              Schedule your posts to maintain consistent social media presence.
            </p>
            <Button
              variant="default"
              iconName="Calendar"
              iconPosition="left"
            >
              Schedule Post
            </Button>
          </div>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {filteredPosts?.map((post) => (
              <ScheduledPostCard
                key={post?.id}
                post={post}
                onEdit={onEdit}
                onCancel={onCancel}
                onReschedule={onReschedule}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UpcomingSchedule;