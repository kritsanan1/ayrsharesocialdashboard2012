import React from 'react';
import Icon from '../../../components/AppIcon';

const ScheduleStats = ({ scheduledPosts }) => {
  const getStats = () => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tomorrow = new Date(today);
    tomorrow?.setDate(today?.getDate() + 1);
    const nextWeek = new Date(today);
    nextWeek?.setDate(today?.getDate() + 7);

    const todayPosts = scheduledPosts?.filter(post => {
      const postDate = new Date(post.scheduledTime);
      return postDate >= today && postDate < tomorrow;
    });

    const tomorrowPosts = scheduledPosts?.filter(post => {
      const postDate = new Date(post.scheduledTime);
      const tomorrowEnd = new Date(tomorrow);
      tomorrowEnd?.setDate(tomorrow?.getDate() + 1);
      return postDate >= tomorrow && postDate < tomorrowEnd;
    });

    const weekPosts = scheduledPosts?.filter(post => {
      const postDate = new Date(post.scheduledTime);
      return postDate >= today && postDate < nextWeek;
    });

    const platformCounts = scheduledPosts?.reduce((acc, post) => {
      post?.platforms?.forEach(platform => {
        acc[platform] = (acc?.[platform] || 0) + 1;
      });
      return acc;
    }, {});

    const statusCounts = scheduledPosts?.reduce((acc, post) => {
      acc[post.status] = (acc?.[post?.status] || 0) + 1;
      return acc;
    }, {});

    return {
      today: todayPosts?.length,
      tomorrow: tomorrowPosts?.length,
      week: weekPosts?.length,
      total: scheduledPosts?.length,
      platforms: platformCounts,
      status: statusCounts
    };
  };

  const stats = getStats();

  const statCards = [
    {
      label: 'Today',
      value: stats?.today,
      icon: 'Calendar',
      color: 'text-primary bg-primary/10'
    },
    {
      label: 'Tomorrow',
      value: stats?.tomorrow,
      icon: 'Clock',
      color: 'text-success bg-success/10'
    },
    {
      label: 'This Week',
      value: stats?.week,
      icon: 'CalendarDays',
      color: 'text-warning bg-warning/10'
    },
    {
      label: 'Total Scheduled',
      value: stats?.total,
      icon: 'BarChart3',
      color: 'text-accent bg-accent/10'
    }
  ];

  const topPlatforms = Object.entries(stats?.platforms)?.sort(([,a], [,b]) => b - a)?.slice(0, 4);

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

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards?.map((stat, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat?.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat?.value}</p>
              </div>
              <div className={`p-2 rounded-lg ${stat?.color}`}>
                <Icon name={stat?.icon} size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Platform Distribution */}
      {topPlatforms?.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="text-sm font-semibold text-foreground mb-4">Platform Distribution</h3>
          <div className="space-y-3">
            {topPlatforms?.map(([platform, count]) => {
              const percentage = ((count / stats?.total) * 100)?.toFixed(1);
              return (
                <div key={platform} className="flex items-center space-x-3">
                  <Icon name={getPlatformIcon(platform)} size={16} className="text-muted-foreground" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-foreground capitalize">{platform}</span>
                      <span className="text-xs text-muted-foreground">{count} posts ({percentage}%)</span>
                    </div>
                    <div className="w-full bg-muted/30 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-smooth" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {/* Status Overview */}
      {Object.keys(stats?.status)?.length > 0 && (
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="text-sm font-semibold text-foreground mb-4">Status Overview</h3>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(stats?.status)?.map(([status, count]) => {
              const getStatusColor = (status) => {
                switch (status) {
                  case 'scheduled': return 'text-primary bg-primary/10';
                  case 'published': return 'text-success bg-success/10';
                  case 'failed': return 'text-error bg-error/10';
                  case 'draft': return 'text-warning bg-warning/10';
                  default: return 'text-muted-foreground bg-muted/10';
                }
              };

              const getStatusIcon = (status) => {
                switch (status) {
                  case 'scheduled': return 'Clock';
                  case 'published': return 'CheckCircle';
                  case 'failed': return 'XCircle';
                  case 'draft': return 'FileText';
                  default: return 'Circle';
                }
              };

              return (
                <div key={status} className="flex items-center space-x-3 p-3 bg-background rounded-lg">
                  <div className={`p-2 rounded ${getStatusColor(status)}`}>
                    <Icon name={getStatusIcon(status)} size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground capitalize">{status}</p>
                    <p className="text-xs text-muted-foreground">{count} posts</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleStats;