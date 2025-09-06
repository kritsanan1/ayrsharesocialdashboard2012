import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';

import Button from '../../components/ui/Button';
import CalendarView from './components/CalendarView';
import SchedulingPanel from './components/SchedulingPanel';
import PostDetailsModal from './components/PostDetailsModal';
import ViewControls from './components/ViewControls';
import ScheduleStats from './components/ScheduleStats';

const ContentScheduler = () => {
  const navigate = useNavigate();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month');
  const [selectedPost, setSelectedPost] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    platform: 'all',
    status: 'all',
    timeRange: 'month'
  });

  // Mock scheduled posts data
  const [scheduledPosts, setScheduledPosts] = useState([
    {
      id: 1,
      content: "Excited to share our latest product update! 🚀 New features include advanced analytics, better user interface, and improved performance. Check it out and let us know what you think!",
      platforms: ['facebook', 'twitter', 'linkedin'],
      scheduledTime: '2025-01-15T10:00:00Z',
      timezone: 'America/New_York',
      status: 'scheduled',
      createdAt: '2025-01-10T08:00:00Z',
      updatedAt: '2025-01-10T08:00:00Z',
      media: [
        {
          url: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400',
          type: 'image',
          alt: 'Product update screenshot'
        }
      ]
    },
    {
      id: 2,
      content: "Monday motivation: Success is not final, failure is not fatal: it is the courage to continue that counts. - Winston Churchill\n\n#MondayMotivation #Success #Inspiration",
      platforms: ['instagram', 'facebook'],
      scheduledTime: '2025-01-13T09:00:00Z',
      timezone: 'America/New_York',
      status: 'scheduled',
      createdAt: '2025-01-08T15:30:00Z',
      updatedAt: '2025-01-08T15:30:00Z',
      media: [
        {
          url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
          type: 'image',
          alt: 'Motivational quote background'
        }
      ]
    },
    {
      id: 3,
      content: "Join us for our upcoming webinar: 'Digital Marketing Trends 2025' 📊\n\nDate: January 20th, 2025\nTime: 2:00 PM EST\nRegister now: link.com/webinar\n\n#DigitalMarketing #Webinar #Marketing2025",
      platforms: ['linkedin', 'twitter'],
      scheduledTime: '2025-01-16T14:00:00Z',
      timezone: 'America/New_York',
      status: 'scheduled',
      createdAt: '2025-01-09T11:15:00Z',
      updatedAt: '2025-01-09T11:15:00Z',
      media: []
    },
    {
      id: 4,
      content: "Behind the scenes: Our team working hard to bring you the best experience! 💪 #TeamWork #BehindTheScenes #Company",
      platforms: ['instagram', 'facebook', 'twitter'],
      scheduledTime: '2025-01-14T16:30:00Z',
      timezone: 'America/New_York',
      status: 'published',
      createdAt: '2025-01-07T10:00:00Z',
      updatedAt: '2025-01-07T10:00:00Z',
      media: [
        {
          url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
          type: 'image',
          alt: 'Team working together'
        }
      ],
      analytics: {
        likes: 245,
        shares: 32,
        comments: 18,
        reach: 1250
      }
    },
    {
      id: 5,
      content: "Customer spotlight: 'This platform has transformed how we manage our social media. Highly recommended!' - Sarah Johnson, Marketing Director\n\n#CustomerSpotlight #Testimonial #SocialMedia",
      platforms: ['linkedin', 'facebook'],
      scheduledTime: '2025-01-17T11:00:00Z',
      timezone: 'America/New_York',
      status: 'scheduled',
      createdAt: '2025-01-10T14:20:00Z',
      updatedAt: '2025-01-10T14:20:00Z',
      media: []
    },
    {
      id: 6,
      content: "Weekend vibes! 🌟 Take time to recharge and come back stronger. What are your weekend plans?\n\n#WeekendVibes #SelfCare #Balance",
      platforms: ['instagram', 'twitter'],
      scheduledTime: '2025-01-18T12:00:00Z',
      timezone: 'America/New_York',
      status: 'draft',
      createdAt: '2025-01-11T09:45:00Z',
      updatedAt: '2025-01-11T09:45:00Z',
      media: [
        {
          url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
          type: 'image',
          alt: 'Relaxing weekend scene'
        }
      ]
    }
  ]);

  const handlePostClick = (post) => {
    setSelectedPost(post);
    setIsModalOpen(true);
  };

  const handlePostUpdate = (postId, updatedData) => {
    setScheduledPosts(prev => prev?.map(post => 
      post?.id === postId 
        ? { ...post, ...updatedData, updatedAt: new Date()?.toISOString() }
        : post
    ));
    setIsModalOpen(false);
  };

  const handlePostDelete = (postId) => {
    setScheduledPosts(prev => prev?.filter(post => post?.id !== postId));
    setIsModalOpen(false);
  };

  const handlePostDrop = (post, targetDate) => {
    const newScheduledTime = new Date(targetDate);
    const originalTime = new Date(post.scheduledTime);
    newScheduledTime?.setHours(originalTime?.getHours());
    newScheduledTime?.setMinutes(originalTime?.getMinutes());
    
    handlePostUpdate(post?.id, { 
      scheduledTime: newScheduledTime?.toISOString() 
    });
  };

  const handleSchedulePost = (postData) => {
    const newPost = {
      id: Date.now(),
      ...postData,
      status: 'scheduled',
      createdAt: new Date()?.toISOString(),
      updatedAt: new Date()?.toISOString(),
      media: []
    };
    setScheduledPosts(prev => [...prev, newPost]);
  };

  const handleBulkImport = (importData) => {
    const newPosts = importData?.preview?.map((post, index) => ({
      id: Date.now() + index,
      content: post?.content,
      platforms: post?.platforms?.split(','),
      scheduledTime: new Date(post.time)?.toISOString(),
      timezone: 'America/New_York',
      status: 'scheduled',
      createdAt: new Date()?.toISOString(),
      updatedAt: new Date()?.toISOString(),
      media: []
    }));
    setScheduledPosts(prev => [...prev, ...newPosts]);
  };

  const handleCreateTemplate = (templateData) => {
    // Template creation logic would go here
    console.log('Template created:', templateData);
  };

  const handleFilterChange = (filterType, value) => {
    if (filterType === 'clear') {
      setActiveFilters({
        platform: 'all',
        status: 'all',
        timeRange: 'month'
      });
    } else {
      setActiveFilters(prev => ({
        ...prev,
        [filterType]: value
      }));
    }
  };

  const handleExport = () => {
    // Export functionality
    const csvContent = scheduledPosts?.map(post => ({
      id: post?.id,
      content: post?.content,
      platforms: post?.platforms?.join(','),
      scheduledTime: post?.scheduledTime,
      status: post?.status
    }));
    
    const csv = [
      Object.keys(csvContent?.[0])?.join(','),
      ...csvContent?.map(row => Object.values(row)?.join(','))
    ]?.join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'scheduled-posts.csv';
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  const handleRefresh = () => {
    // Refresh data logic
    console.log('Refreshing data...');
  };

  const getFilteredPosts = () => {
    return scheduledPosts?.filter(post => {
      if (activeFilters?.platform !== 'all' && !post?.platforms?.includes(activeFilters?.platform)) {
        return false;
      }
      if (activeFilters?.status !== 'all' && post?.status !== activeFilters?.status) {
        return false;
      }
      // Additional time range filtering could be added here
      return true;
    });
  };

  const filteredPosts = getFilteredPosts();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Content Scheduler</h1>
            <p className="text-muted-foreground">
              Plan, organize, and automate your social media posting strategy
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button
              variant="outline"
              onClick={() => navigate('/post-creation')}
              iconName="PenTool"
              iconPosition="left"
            >
              Create Post
            </Button>
            <Button
              variant="default"
              onClick={() => navigate('/post-creation')}
              iconName="Plus"
              iconPosition="left"
            >
              Schedule Post
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Main Calendar Area */}
          <div className="xl:col-span-3 space-y-6">
            {/* View Controls */}
            <ViewControls
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              activeFilters={activeFilters}
              onFilterChange={handleFilterChange}
              onExport={handleExport}
              onRefresh={handleRefresh}
              filterOptions={{
                platforms: ['facebook', 'twitter', 'linkedin', 'instagram'],
                statuses: ['scheduled', 'published', 'draft'],
                timeRanges: ['week', 'month', 'quarter']
              }}
            />

            {/* Calendar View */}
            <CalendarView
              scheduledPosts={filteredPosts}
              currentDate={currentDate}
              onDateChange={setCurrentDate}
              onPostClick={handlePostClick}
              onPostDrop={handlePostDrop}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />
          </div>

          {/* Sidebar */}
          <div className="xl:col-span-1 space-y-6">
            {/* Schedule Statistics */}
            <ScheduleStats scheduledPosts={filteredPosts} />

            {/* Scheduling Panel */}
            <SchedulingPanel
              onSchedulePost={handleSchedulePost}
              onBulkImport={handleBulkImport}
              onCreateTemplate={handleCreateTemplate}
            />
          </div>
        </div>

        {/* Post Details Modal */}
        <PostDetailsModal
          post={selectedPost}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onUpdate={handlePostUpdate}
          onDelete={handlePostDelete}
        />
      </div>
    </div>
  );
};

export default ContentScheduler;