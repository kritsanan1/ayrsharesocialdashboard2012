import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const QuickActionButton = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const getContextualActions = () => {
    const currentPath = location?.pathname;
    
    switch (currentPath) {
      case '/dashboard':
        return [
          { label: 'Quick Post', icon: 'PenTool', action: () => navigate('/post-creation') },
          { label: 'Schedule Post', icon: 'Calendar', action: () => navigate('/content-scheduler') },
          { label: 'Upload Media', icon: 'Upload', action: () => navigate('/media-library') }
        ];
      case '/media-library':
        return [
          { label: 'Upload Media', icon: 'Upload', action: () => handleUpload() },
          { label: 'Create Post', icon: 'PenTool', action: () => navigate('/post-creation') },
          { label: 'Bulk Upload', icon: 'FolderPlus', action: () => handleBulkUpload() }
        ];
      case '/content-scheduler':
        return [
          { label: 'Schedule Now', icon: 'Clock', action: () => handleSchedule() },
          { label: 'Create Post', icon: 'PenTool', action: () => navigate('/post-creation') },
          { label: 'Bulk Schedule', icon: 'CalendarPlus', action: () => handleBulkSchedule() }
        ];
      case '/post-creation':
        return [
          { label: 'Publish Now', icon: 'Send', action: () => handlePublish() },
          { label: 'Schedule', icon: 'Calendar', action: () => navigate('/content-scheduler') },
          { label: 'Save Draft', icon: 'Save', action: () => handleSaveDraft() }
        ];
      default:
        return [
          { label: 'Create Post', icon: 'PenTool', action: () => navigate('/post-creation') },
          { label: 'View Dashboard', icon: 'BarChart3', action: () => navigate('/dashboard') }
        ];
    }
  };

  const handleUpload = () => {
    // Trigger file upload dialog
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.accept = 'image/*,video/*';
    input?.click();
  };

  const handleBulkUpload = () => {
    // Handle bulk upload functionality
    console.log('Bulk upload triggered');
  };

  const handleSchedule = () => {
    // Handle quick schedule functionality
    console.log('Quick schedule triggered');
  };

  const handleBulkSchedule = () => {
    // Handle bulk schedule functionality
    console.log('Bulk schedule triggered');
  };

  const handlePublish = () => {
    // Handle publish functionality
    console.log('Publish triggered');
  };

  const handleSaveDraft = () => {
    // Handle save draft functionality
    console.log('Save draft triggered');
  };

  const actions = getContextualActions();
  const primaryAction = actions?.[0];

  return (
    <div className="fixed bottom-6 right-6 z-1100">
      {/* Expanded Actions */}
      {isExpanded && (
        <div className="absolute bottom-16 right-0 space-y-3 animate-slide-down">
          {actions?.slice(1)?.reverse()?.map((action, index) => (
            <Button
              key={index}
              variant="secondary"
              size="default"
              className="w-full justify-start shadow-lg"
              onClick={() => {
                action?.action();
                setIsExpanded(false);
              }}
              iconName={action?.icon}
              iconPosition="left"
            >
              {action?.label}
            </Button>
          ))}
        </div>
      )}
      {/* Main Action Button */}
      <div className="flex items-center space-x-3">
        {/* Expand/Collapse Button */}
        {actions?.length > 1 && (
          <Button
            variant="outline"
            size="icon"
            className="w-12 h-12 rounded-full shadow-lg bg-card border-border hover:bg-muted/50"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Icon name={isExpanded ? 'X' : 'MoreHorizontal'} size={20} />
          </Button>
        )}

        {/* Primary Action Button */}
        <Button
          variant="default"
          size="lg"
          className="h-14 px-6 rounded-full shadow-lg bg-primary hover:bg-primary/90"
          onClick={() => {
            primaryAction?.action();
            setIsExpanded(false);
          }}
          iconName={primaryAction?.icon}
          iconPosition="left"
        >
          {primaryAction?.label}
        </Button>
      </div>
    </div>
  );
};

export default QuickActionButton;