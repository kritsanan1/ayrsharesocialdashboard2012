import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import QuickActionButton from '../../components/ui/QuickActionButton';
import GlobalNotificationSystem, { useNotifications } from '../../components/ui/GlobalNotificationSystem';
import MetricsCard from './components/MetricsCard';
import ActivityFeed from './components/ActivityFeed';
import UpcomingSchedule from './components/UpcomingSchedule';
import ConnectedAccounts from './components/ConnectedAccounts';

const Dashboard = () => {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Mock data for dashboard metrics
  const [metrics] = useState([
    {
      title: "Total Posts",
      value: "2,847",
      change: "+12.5%",
      changeType: "positive",
      icon: "FileText",
      trend: 85
    },
    {
      title: "Engagement Rate",
      value: "4.2%",
      change: "+0.8%",
      changeType: "positive",
      icon: "Heart",
      trend: 72
    },
    {
      title: "Follower Growth",
      value: "+1,234",
      change: "+23.1%",
      changeType: "positive",
      icon: "Users",
      trend: 91
    },
    {
      title: "Scheduled Posts",
      value: "47",
      change: "-5.2%",
      changeType: "negative",
      icon: "Calendar",
      trend: 64
    }
  ]);

  // Mock data for recent posts
  const [recentPosts] = useState([
    {
      id: 1,
      content: "🚀 Excited to announce our new AI-powered social media analytics dashboard! Get insights like never before with real-time engagement tracking, competitor analysis, and automated content suggestions. #SocialMedia #AI #Analytics",
      platforms: ["facebook", "twitter", "linkedin"],
      status: "published",
      publishedAt: "2025-01-06T10:30:00Z",
      thumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
      likes: 1247,
      comments: 89,
      shares: 156,
      views: 12450
    },
    {
      id: 2,
      content: "Behind the scenes of our latest product photoshoot! 📸 Creating content that tells your brand story is essential for social media success. What's your favorite type of content to create?",
      platforms: ["instagram", "pinterest"],
      status: "published",
      publishedAt: "2025-01-06T08:15:00Z",
      thumbnail: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&h=300&fit=crop",
      likes: 892,
      comments: 45,
      shares: 67,
      views: 8920
    },
    {
      id: 3,
      content: "Tips for creating engaging social media content:\n\n1. Know your audience\n2. Use high-quality visuals\n3. Tell authentic stories\n4. Engage with your community\n5. Analyze and optimize\n\nWhat would you add to this list? 💭",
      platforms: ["twitter", "linkedin"],
      status: "published",
      publishedAt: "2025-01-05T16:45:00Z",
      likes: 567,
      comments: 123,
      shares: 89,
      views: 5670
    },
    {
      id: 4,
      content: "Weekend vibes! 🌟 Remember to take breaks and recharge. Your creativity will thank you later. How do you spend your weekends?",
      platforms: ["facebook", "instagram"],
      status: "failed",
      publishedAt: "2025-01-05T12:00:00Z",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      likes: 0,
      comments: 0,
      shares: 0,
      views: 0
    }
  ]);

  // Mock data for scheduled posts
  const [scheduledPosts] = useState([
    {
      id: 5,
      content: "Monday Motivation! 💪 Start your week with purpose and passion. What's one goal you're working towards this week? Share it in the comments and let's support each other! #MondayMotivation #Goals",
      platforms: ["facebook", "twitter", "linkedin"],
      scheduledAt: "2025-01-07T09:00:00Z",
      media: [
        {
          url: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop",
          thumbnail: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=100&h=100&fit=crop"
        }
      ]
    },
    {
      id: 6,
      content: "New blog post alert! 📝 'The Ultimate Guide to Social Media Content Planning' is now live. Link in bio! #ContentMarketing #SocialMediaTips",
      platforms: ["instagram", "pinterest"],
      scheduledAt: "2025-01-07T14:30:00Z",
      media: [
        {
          url: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=300&fit=crop",
          thumbnail: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=100&h=100&fit=crop"
        }
      ]
    },
    {
      id: 7,
      content: "Tech Tuesday! 🔧 Exploring the latest social media automation tools. Which tools are you using to streamline your social media workflow?",
      platforms: ["twitter", "linkedin"],
      scheduledAt: "2025-01-08T11:00:00Z"
    }
  ]);

  // Mock data for connected accounts
  const [connectedAccounts] = useState([
    {
      id: 1,
      platform: "facebook",
      username: "ayrshare_official",
      status: "connected",
      followers: 15420,
      posts: 234,
      engagement: 1250,
      reach: 45600,
      lastSync: "2025-01-06T14:20:00Z"
    },
    {
      id: 2,
      platform: "twitter",
      username: "ayrshare",
      status: "connected",
      followers: 8930,
      posts: 567,
      engagement: 890,
      reach: 23400,
      lastSync: "2025-01-06T14:18:00Z"
    },
    {
      id: 3,
      platform: "instagram",
      username: "ayrshare_official",
      status: "connected",
      followers: 12340,
      posts: 189,
      engagement: 1560,
      reach: 34500,
      lastSync: "2025-01-06T14:15:00Z"
    },
    {
      id: 4,
      platform: "linkedin",
      username: "ayrshare-company",
      status: "connected",
      followers: 5670,
      posts: 123,
      engagement: 450,
      reach: 18900,
      lastSync: "2025-01-06T14:10:00Z"
    },
    {
      id: 5,
      platform: "youtube",
      username: "AyrshareChannel",
      status: "connected",
      followers: 3450,
      posts: 45,
      engagement: 234,
      reach: 12300,
      lastSync: "2025-01-06T13:45:00Z"
    },
    {
      id: 6,
      platform: "pinterest",
      username: "ayrshare_pins",
      status: "error",
      followers: 2890,
      posts: 78,
      engagement: 156,
      reach: 8900,
      lastSync: "2025-01-05T10:30:00Z"
    },
    {
      id: 7,
      platform: "tiktok",
      username: "ayrshare_official",
      status: "connected",
      followers: 6780,
      posts: 67,
      engagement: 890,
      reach: 23400,
      lastSync: "2025-01-06T14:05:00Z"
    }
  ]);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        // Import the social media service
        const { default: socialMediaService } = await import('../../services/socialMediaApi');
        
        if (socialMediaService.isReady()) {
          // Get recent posts history
          const historyResponse = await socialMediaService.getHistory({ lastRecords: 20 });
          
          if (historyResponse.success && historyResponse.data) {
            // Transform API data to our component format
            const transformedPosts = historyResponse.data.map(post => ({
              id: post.id,
              content: post.post,
              platforms: post.platforms || [],
              status: post.status,
              publishedAt: post.postTime,
              thumbnail: post.media?.[0]?.url,
              likes: post.analytics?.likes || 0,
              comments: post.analytics?.comments || 0,
              shares: post.analytics?.shares || 0,
              views: post.analytics?.views || 0
            }));
            
            setRecentPosts(transformedPosts);
          }
        }
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    // Start loading data
    loadDashboardData();
  }, []);

  const handleRefreshData = async () => {
    setRefreshing(true);
    
    try {
      // Import the social media service
      const { default: socialMediaService } = await import('../../services/socialMediaApi');
      
      if (socialMediaService.isReady()) {
        // Get recent posts history
        const historyResponse = await socialMediaService.getHistory({ lastRecords: 20 });
        
        if (historyResponse.success && historyResponse.data) {
          // Transform API data to our component format
          const transformedPosts = historyResponse.data.map(post => ({
            id: post.id,
            content: post.post,
            platforms: post.platforms || [],
            status: post.status,
            publishedAt: post.postTime,
            thumbnail: post.media?.[0]?.url,
            likes: post.analytics?.likes || 0,
            comments: post.analytics?.comments || 0,
            shares: post.analytics?.shares || 0,
            views: post.analytics?.views || 0
          }));
          
          setRecentPosts(transformedPosts);
          
          addNotification({
            type: 'success',
            title: 'Data Refreshed',
            message: 'Dashboard data has been updated successfully.',
            icon: 'RefreshCw'
          });
        } else {
          addNotification({
            type: 'warning',
            title: 'Refresh Warning',
            message: 'Could not fetch latest data. Using cached information.',
            icon: 'AlertTriangle'
          });
        }
      } else {
        addNotification({
          type: 'warning',
          title: 'API Not Ready',
          message: 'Social Media API not configured. Using mock data.',
          icon: 'AlertTriangle'
        });
      }
    } catch (error) {
      console.error('Error refreshing data:', error);
      addNotification({
        type: 'error',
        title: 'Refresh Failed',
        message: 'Failed to refresh dashboard data.',
        icon: 'XCircle'
      });
    } finally {
      setRefreshing(false);
    }
  };

  const handleEditPost = (postId) => {
    navigate(`/post-creation?edit=${postId}`);
  };

  const handleDeletePost = async (postId) => {
    try {
      // Import the social media service
      const { default: socialMediaService } = await import('../../services/socialMediaApi');
      
      if (socialMediaService.isReady()) {
        const response = await socialMediaService.deletePost(postId);
        
        if (response.success) {
          // Remove the post from the local state
          setRecentPosts(prev => prev.filter(post => post.id !== postId));
          
          addNotification({
            type: 'success',
            title: 'Post Deleted',
            message: 'Post has been successfully deleted from all platforms.',
            icon: 'Trash2'
          });
        } else {
          addNotification({
            type: 'error',
            title: 'Delete Failed',
            message: response.error || 'Failed to delete the post. Please try again.',
            icon: 'XCircle'
          });
        }
      } else {
        addNotification({
          type: 'warning',
          title: 'API Not Ready',
          message: 'Cannot delete post. Social Media API not configured.',
          icon: 'AlertTriangle'
        });
      }
    } catch (error) {
      console.error('Error deleting post:', error);
      addNotification({
        type: 'error',
        title: 'Delete Failed',
        message: 'An error occurred while deleting the post.',
        icon: 'XCircle'
      });
    }
  };

  const handleViewAnalytics = (postId) => {
    addNotification({
      type: 'info',
      title: 'Analytics',
      message: 'Detailed analytics view coming soon!',
      icon: 'BarChart3'
    });
  };

  const handleScheduleEdit = (postId) => {
    navigate(`/content-scheduler?edit=${postId}`);
  };

  const handleScheduleCancel = (postId) => {
    addNotification({
      type: 'warning',
      title: 'Post Cancelled',
      message: 'Scheduled post has been cancelled.',
      icon: 'X'
    });
  };

  const handleScheduleReschedule = (postId) => {
    navigate(`/content-scheduler?reschedule=${postId}`);
  };

  const handleAccountReconnect = (accountId) => {
    addNotification({
      type: 'info',
      title: 'Reconnecting Account',
      message: 'Redirecting to OAuth authentication...',
      icon: 'Link'
    });
  };

  const handleAccountDisconnect = (accountId) => {
    addNotification({
      type: 'warning',
      title: 'Account Disconnected',
      message: 'Account has been successfully disconnected.',
      icon: 'Unlink'
    });
  };

  const handleViewProfile = (accountId) => {
    navigate('/account-management');
  };

  const handleAddAccount = () => {
    navigate('/account-management?action=add');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-muted-foreground">Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Welcome back! 👋
              </h1>
              <p className="text-muted-foreground">
                Here's what's happening with your social media accounts today.
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                iconName="RefreshCw"
                iconPosition="left"
                loading={refreshing}
                onClick={handleRefreshData}
              >
                Refresh
              </Button>
              <Button
                variant="default"
                iconName="PenTool"
                iconPosition="left"
                onClick={() => navigate('/post-creation')}
              >
                Create Post
              </Button>
            </div>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics?.map((metric, index) => (
            <MetricsCard
              key={index}
              title={metric?.title}
              value={metric?.value}
              change={metric?.change}
              changeType={metric?.changeType}
              icon={metric?.icon}
              trend={metric?.trend}
            />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Recent Activity - Takes 2 columns */}
          <div className="lg:col-span-2">
            <ActivityFeed
              posts={recentPosts}
              onEdit={handleEditPost}
              onDelete={handleDeletePost}
              onViewAnalytics={handleViewAnalytics}
            />
          </div>

          {/* Upcoming Schedule - Takes 1 column */}
          <div className="lg:col-span-1">
            <UpcomingSchedule
              scheduledPosts={scheduledPosts}
              onEdit={handleScheduleEdit}
              onCancel={handleScheduleCancel}
              onReschedule={handleScheduleReschedule}
            />
          </div>
        </div>

        {/* Connected Accounts */}
        <div className="mb-8">
          <ConnectedAccounts
            accounts={connectedAccounts}
            onReconnect={handleAccountReconnect}
            onDisconnect={handleAccountDisconnect}
            onViewProfile={handleViewProfile}
            onAddAccount={handleAddAccount}
          />
        </div>

        {/* Quick Actions Section */}
        <div className="bg-card border border-border rounded-lg p-6 card-shadow">
          <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button
              variant="outline"
              className="h-20 flex-col space-y-2"
              onClick={() => navigate('/post-creation')}
            >
              <Icon name="PenTool" size={24} />
              <span className="text-sm">Create Post</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex-col space-y-2"
              onClick={() => navigate('/content-scheduler')}
            >
              <Icon name="Calendar" size={24} />
              <span className="text-sm">Schedule</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex-col space-y-2"
              onClick={() => navigate('/media-library')}
            >
              <Icon name="Image" size={24} />
              <span className="text-sm">Media Library</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex-col space-y-2"
              onClick={() => navigate('/account-management')}
            >
              <Icon name="Settings" size={24} />
              <span className="text-sm">Settings</span>
            </Button>
          </div>
        </div>
      </main>
      <QuickActionButton />
    </div>
  );
};

// Wrap the Dashboard component with GlobalNotificationSystem
const DashboardWithNotifications = () => {
  return (
    <GlobalNotificationSystem>
      <Dashboard />
    </GlobalNotificationSystem>
  );
};

export default DashboardWithNotifications;