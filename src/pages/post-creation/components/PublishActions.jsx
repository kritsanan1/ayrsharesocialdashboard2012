import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PublishActions = ({ 
  content, 
  selectedPlatforms, 
  media, 
  schedulingType, 
  scheduledDate,
  onPublish,
  onSaveDraft 
}) => {
  const [isPublishing, setIsPublishing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [validationErrors, setValidationErrors] = useState([]);

  const validatePost = async () => {
    const errors = [];

    // Content validation
    if (!content?.trim()) {
      errors?.push("Post content is required");
    }

    // Platform validation
    if (selectedPlatforms?.length === 0) {
      errors?.push("Please select at least one platform");
    }

    // Scheduling validation
    if (schedulingType === 'scheduled') {
      if (!scheduledDate) {
        errors?.push("Please select a date and time for scheduling");
      } else {
        const selectedDateTime = new Date(scheduledDate);
        const now = new Date();
        if (selectedDateTime <= now) {
          errors?.push("Scheduled time must be in the future");
        }
      }
    }

    // Platform-specific validation using centralized platform data
    try {
      const { default: socialMediaService } = await import('../../../services/socialMediaApi');
      
      selectedPlatforms?.forEach(platformId => {
        const characterLimit = socialMediaService.getPlatformCharacterLimit(platformId);
        if (characterLimit && content?.length > characterLimit) {
          const displayName = socialMediaService.getPlatformDisplayName(platformId);
          errors?.push(`Content exceeds ${displayName} character limit (${characterLimit})`);
        }
      });
    } catch (error) {
      console.error('Error validating platform limits:', error);
      // Fallback validation if service fails
      selectedPlatforms?.forEach(platformId => {
        const platformLimits = {
          twitter: 280,
          facebook: 63206,
          instagram: 2200,
          linkedin: 3000,
          youtube: 5000,
          tiktok: 2200,
          pinterest: 500,
          reddit: 40000,
          telegram: 4096,
          gmb: 1500
        };
        
        const limit = platformLimits?.[platformId];
        if (limit && content?.length > limit) {
          const platformNames = {
            twitter: 'Twitter',
            facebook: 'Facebook',
            instagram: 'Instagram',
            linkedin: 'LinkedIn',
            youtube: 'YouTube',
            tiktok: 'TikTok',
            pinterest: 'Pinterest',
            reddit: 'Reddit',
            telegram: 'Telegram',
            gmb: 'Google My Business'
          };
          const displayName = platformNames[platformId] || platformId;
          errors?.push(`Content exceeds ${displayName} character limit (${limit})`);
        }
      });
    }

    setValidationErrors(errors);
    return errors?.length === 0;
  };

  const handlePublish = async () => {
    const isValid = await validatePost();
    if (!isValid) return;

    setIsPublishing(true);
    try {
      await onPublish({
        content,
        selectedPlatforms,
        media,
        schedulingType,
        scheduledDate
      });
    } catch (error) {
      console.error('Publishing failed:', error);
    } finally {
      setIsPublishing(false);
    }
  };

  const handleSaveDraft = async () => {
    setIsSaving(true);
    try {
      await onSaveDraft({
        content,
        selectedPlatforms,
        media,
        schedulingType,
        scheduledDate
      });
    } catch (error) {
      console.error('Saving draft failed:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const getPublishButtonText = () => {
    if (schedulingType === 'immediate') {
      return 'Publish Now';
    } else {
      return 'Schedule Post';
    }
  };

  const getPublishButtonIcon = () => {
    if (schedulingType === 'immediate') {
      return 'Send';
    } else {
      return 'Calendar';
    }
  };

  const estimatedReach = selectedPlatforms?.reduce((total, platformId) => {
    // Use mock follower counts for reach estimation
    const platformReach = {
      facebook: 2400,
      twitter: 1800,
      instagram: 3200,
      linkedin: 892,
      youtube: 567,
      tiktok: 4100,
      pinterest: 234,
      reddit: 456,
      telegram: 345,
      gmb: 1200
    };
    return total + (platformReach?.[platformId] || 0);
  }, 0);

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Publish</h3>
        {estimatedReach > 0 && (
          <div className="text-sm text-muted-foreground">
            Estimated reach: {estimatedReach?.toLocaleString()}
          </div>
        )}
      </div>
      {/* Validation Errors */}
      {validationErrors?.length > 0 && (
        <div className="mb-4 p-4 bg-error/10 border border-error/20 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="AlertTriangle" size={16} className="text-error" />
            <h4 className="text-sm font-medium text-error">Please fix the following issues:</h4>
          </div>
          <ul className="space-y-1">
            {validationErrors?.map((error, index) => (
              <li key={index} className="text-sm text-error flex items-center space-x-2">
                <Icon name="X" size={12} className="text-error" />
                <span>{error}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {/* Post Summary */}
      <div className="mb-6 p-4 bg-muted/30 rounded-lg">
        <h4 className="text-sm font-medium text-foreground mb-3">Post Summary</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Content:</span>
            <div className="text-foreground font-medium">
              {content?.length > 0 ? `${content?.length} characters` : 'No content'}
            </div>
          </div>
          <div>
            <span className="text-muted-foreground">Platforms:</span>
            <div className="text-foreground font-medium">
              {selectedPlatforms?.length} selected
            </div>
          </div>
          <div>
            <span className="text-muted-foreground">Media:</span>
            <div className="text-foreground font-medium">
              {media?.length} file{media?.length !== 1 ? 's' : ''}
            </div>
          </div>
        </div>

        {schedulingType === 'scheduled' && scheduledDate && (
          <div className="mt-3 pt-3 border-t border-border">
            <span className="text-muted-foreground">Scheduled for:</span>
            <div className="text-foreground font-medium">
              {new Date(scheduledDate)?.toLocaleString()}
            </div>
          </div>
        )}
      </div>
      {/* Action Buttons */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="default"
            size="lg"
            className="flex-1"
            onClick={handlePublish}
            loading={isPublishing}
            disabled={validationErrors?.length > 0}
            iconName={getPublishButtonIcon()}
            iconPosition="left"
          >
            {getPublishButtonText()}
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            onClick={handleSaveDraft}
            loading={isSaving}
            iconName="Save"
            iconPosition="left"
          >
            Save Draft
          </Button>
        </div>

        {/* Secondary Actions */}
        <div className="flex flex-col sm:flex-row gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="flex-1"
            iconName="Eye"
            iconPosition="left"
          >
            Preview All
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="flex-1"
            iconName="Copy"
            iconPosition="left"
          >
            Copy Content
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="flex-1"
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset
          </Button>
        </div>
      </div>
      {/* Publishing Status */}
      {isPublishing && (
        <div className="mt-4 p-3 bg-primary/10 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm text-primary">
              {schedulingType === 'immediate' ? 'Publishing to platforms...' : 'Scheduling post...'}
            </span>
          </div>
        </div>
      )}
      {/* Tips */}
      <div className="mt-6 pt-6 border-t border-border">
        <h4 className="text-sm font-medium text-foreground mb-2">Tips for better engagement:</h4>
        <ul className="space-y-1 text-xs text-muted-foreground">
          <li>• Use relevant hashtags to increase discoverability</li>
          <li>• Post during peak hours for your audience</li>
          <li>• Include engaging visuals when possible</li>
          <li>• Keep content concise and actionable</li>
        </ul>
      </div>
    </div>
  );
};

export default PublishActions;