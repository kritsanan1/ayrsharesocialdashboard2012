import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import QuickActionButton from '../../components/ui/QuickActionButton';
import GlobalNotificationSystem, { useNotifications } from '../../components/ui/GlobalNotificationSystem';
import PostComposer from './components/PostComposer';
import MediaUploader from './components/MediaUploader';
import PlatformSelector from './components/PlatformSelector';
import SchedulingOptions from './components/SchedulingOptions';
import PublishActions from './components/PublishActions';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const PostCreation = () => {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  
  // Post content state
  const [content, setContent] = useState('');
  const [media, setMedia] = useState([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState([]);
  const [schedulingType, setSchedulingType] = useState('immediate');
  const [scheduledDate, setScheduledDate] = useState('');
  
  // UI state
  const [activeSection, setActiveSection] = useState('compose');
  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 768);

  // Handle window resize
  React.useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleHashtagGenerate = () => {
    const hashtags = [
      "#socialmedia", "#marketing", "#digitalmarketing", 
      "#contentcreator", "#business", "#entrepreneur"
    ];
    
    const randomHashtags = hashtags?.sort(() => 0.5 - Math.random())?.slice(0, 3)?.join(' ');
    
    setContent(prev => prev + (prev ? ' ' : '') + randomHashtags);
    
    addNotification({
      type: 'success',
      title: 'Hashtags Generated',
      message: 'Relevant hashtags have been added to your post.',
      icon: 'Hash'
    });
  };

  const handleUnsplashSearch = (query) => {
    addNotification({
      type: 'info',
      title: 'Searching Unsplash',
      message: `Finding images for "${query}"...`,
      icon: 'Search'
    });
  };

  const handlePublish = async (postData) => {
    try {
      // Import the social media service
      const { default: socialMediaService } = await import('../../services/socialMediaApi');
      
      // Check if API is ready
      if (!socialMediaService.isReady()) {
        addNotification({
          type: 'error',
          title: 'API Not Ready',
          message: 'Social Media API is not configured. Please check your API key.',
          icon: 'XCircle'
        });
        return;
      }

      // Prepare the post data for the API
      const apiPostData = {
        content: postData.content,
        platforms: postData.selectedPlatforms,
        mediaUrls: postData.media?.map(m => m.url).filter(Boolean),
        ...(postData.schedulingType === 'scheduled' && postData.scheduledDate && {
          scheduleDate: new Date(postData.scheduledDate).toISOString()
        })
      };

      // Validate the post data
      const validation = socialMediaService.validatePostData(apiPostData);
      if (!validation.isValid) {
        addNotification({
          type: 'error',
          title: 'Validation Failed',
          message: validation.errors.join(', '),
          icon: 'XCircle'
        });
        return;
      }

      // Create the post using the real API
      const response = await socialMediaService.createPost(apiPostData);
      
      if (response.success) {
        if (postData?.schedulingType === 'immediate') {
          addNotification({
            type: 'success',
            title: 'Post Published!',
            message: `Successfully published to ${postData?.selectedPlatforms?.length} platform${postData?.selectedPlatforms?.length !== 1 ? 's' : ''}.`,
            icon: 'CheckCircle'
          });
          
          // Reset form
          setContent('');
          setMedia([]);
          setSelectedPlatforms([]);
          setSchedulingType('immediate');
          setScheduledDate('');
          
          // Navigate to dashboard after a delay
          setTimeout(() => {
            navigate('/dashboard');
          }, 1500);
        } else {
          addNotification({
            type: 'success',
            title: 'Post Scheduled!',
            message: `Post scheduled for ${new Date(postData.scheduledDate)?.toLocaleString()}.`,
            icon: 'Calendar'
          });
          
          // Navigate to scheduler
          setTimeout(() => {
            navigate('/content-scheduler');
          }, 1500);
        }
      } else {
        addNotification({
          type: 'error',
          title: 'Publishing Failed',
          message: response.error || 'There was an error publishing your post. Please try again.',
          icon: 'XCircle'
        });
      }
    } catch (error) {
      console.error('Publishing error:', error);
      addNotification({
        type: 'error',
        title: 'Publishing Failed',
        message: error.message || 'There was an error publishing your post. Please try again.',
        icon: 'XCircle'
      });
    }
  };

  const handleSaveDraft = async (postData) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      addNotification({
        type: 'success',
        title: 'Draft Saved',
        message: 'Your post has been saved as a draft.',
        icon: 'Save'
      });
    } catch (error) {
      addNotification({
        type: 'error',
        title: 'Save Failed',
        message: 'Could not save draft. Please try again.',
        icon: 'XCircle'
      });
    }
  };

  const sections = [
    { id: 'compose', label: 'Compose', icon: 'PenTool' },
    { id: 'media', label: 'Media', icon: 'Image' },
    { id: 'platforms', label: 'Platforms', icon: 'Share2' },
    { id: 'schedule', label: 'Schedule', icon: 'Calendar' },
    { id: 'publish', label: 'Publish', icon: 'Send' }
  ];

  const renderMobileNavigation = () => (
    <div className="bg-card border-b border-border p-4 mb-6">
      <div className="flex space-x-2 overflow-x-auto">
        {sections?.map((section) => (
          <button
            key={section?.id}
            onClick={() => setActiveSection(section?.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-smooth ${
              activeSection === section?.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            <Icon name={section?.icon} size={16} />
            <span className="text-sm font-medium">{section?.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const renderDesktopLayout = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left Column */}
      <div className="space-y-6">
        <PostComposer
          content={content}
          setContent={setContent}
          selectedPlatforms={selectedPlatforms}
          onHashtagGenerate={handleHashtagGenerate}
        />
        
        <MediaUploader
          media={media}
          setMedia={setMedia}
          onUnsplashSearch={handleUnsplashSearch}
        />
      </div>

      {/* Right Column */}
      <div className="space-y-6">
        <PlatformSelector
          selectedPlatforms={selectedPlatforms}
          setSelectedPlatforms={setSelectedPlatforms}
          content={content}
          media={media}
        />
        
        <SchedulingOptions
          schedulingType={schedulingType}
          setSchedulingType={setSchedulingType}
          scheduledDate={scheduledDate}
          setScheduledDate={setScheduledDate}
        />
        
        <PublishActions
          content={content}
          selectedPlatforms={selectedPlatforms}
          media={media}
          schedulingType={schedulingType}
          scheduledDate={scheduledDate}
          onPublish={handlePublish}
          onSaveDraft={handleSaveDraft}
        />
      </div>
    </div>
  );

  const renderMobileLayout = () => {
    const renderActiveSection = () => {
      switch (activeSection) {
        case 'compose':
          return (
            <PostComposer
              content={content}
              setContent={setContent}
              selectedPlatforms={selectedPlatforms}
              onHashtagGenerate={handleHashtagGenerate}
            />
          );
        case 'media':
          return (
            <MediaUploader
              media={media}
              setMedia={setMedia}
              onUnsplashSearch={handleUnsplashSearch}
            />
          );
        case 'platforms':
          return (
            <PlatformSelector
              selectedPlatforms={selectedPlatforms}
              setSelectedPlatforms={setSelectedPlatforms}
              content={content}
              media={media}
            />
          );
        case 'schedule':
          return (
            <SchedulingOptions
              schedulingType={schedulingType}
              setSchedulingType={setSchedulingType}
              scheduledDate={scheduledDate}
              setScheduledDate={setScheduledDate}
            />
          );
        case 'publish':
          return (
            <PublishActions
              content={content}
              selectedPlatforms={selectedPlatforms}
              media={media}
              schedulingType={schedulingType}
              scheduledDate={scheduledDate}
              onPublish={handlePublish}
              onSaveDraft={handleSaveDraft}
            />
          );
        default:
          return null;
      }
    };

    return (
      <div>
        {renderMobileNavigation()}
        {renderActiveSection()}
        {/* Mobile Navigation Buttons */}
        <div className="fixed bottom-6 left-6 right-6 flex space-x-3 z-50">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => {
              const currentIndex = sections?.findIndex(s => s?.id === activeSection);
              if (currentIndex > 0) {
                setActiveSection(sections?.[currentIndex - 1]?.id);
              }
            }}
            disabled={activeSection === sections?.[0]?.id}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            Previous
          </Button>
          
          <Button
            variant="default"
            className="flex-1"
            onClick={() => {
              const currentIndex = sections?.findIndex(s => s?.id === activeSection);
              if (currentIndex < sections?.length - 1) {
                setActiveSection(sections?.[currentIndex + 1]?.id);
              }
            }}
            disabled={activeSection === sections?.[sections?.length - 1]?.id}
            iconName="ChevronRight"
            iconPosition="right"
          >
            Next
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Create Post</h1>
            <p className="text-muted-foreground mt-2">
              Compose and publish content across multiple social media platforms
            </p>
          </div>
          
          <div className="hidden md:flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={() => navigate('/dashboard')}
              iconName="ArrowLeft"
              iconPosition="left"
            >
              Back to Dashboard
            </Button>
          </div>
        </div>

        {/* Content */}
        {isMobileView ? renderMobileLayout() : renderDesktopLayout()}
      </main>

      {!isMobileView && <QuickActionButton />}
    </div>
  );
};

// Wrap with notification system
const PostCreationWithNotifications = () => (
  <GlobalNotificationSystem>
    <PostCreation />
  </GlobalNotificationSystem>
);

export default PostCreationWithNotifications;