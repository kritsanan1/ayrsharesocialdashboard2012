import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const PostComposer = ({ content, setContent, selectedPlatforms, onHashtagGenerate }) => {
  const [showHashtagSuggestions, setShowHashtagSuggestions] = useState(false);
  const textareaRef = useRef(null);

  const platformLimits = {
    twitter: 280,
    facebook: 63206,
    instagram: 2200,
    linkedin: 3000,
    youtube: 5000,
    tiktok: 2200,
    pinterest: 500,
    snapchat: 250,
    reddit: 40000,
    discord: 2000,
    telegram: 4096,
    whatsapp: 65536,
    mastodon: 500
  };

  const hashtagSuggestions = [
    "#socialmedia", "#marketing", "#digitalmarketing", "#contentcreator",
    "#business", "#entrepreneur", "#branding", "#socialmediamarketing",
    "#onlinemarketing", "#growth", "#engagement", "#viral", "#trending"
  ];

  const getCharacterCount = () => {
    if (selectedPlatforms?.length === 0) return content?.length;
    
    const activePlatform = selectedPlatforms?.[0];
    return content?.length;
  };

  const getCharacterLimit = () => {
    if (selectedPlatforms?.length === 0) return 280;
    
    const activePlatform = selectedPlatforms?.[0];
    return platformLimits?.[activePlatform] || 280;
  };

  const isOverLimit = () => {
    return getCharacterCount() > getCharacterLimit();
  };

  const handleHashtagClick = (hashtag) => {
    const textarea = textareaRef?.current;
    const start = textarea?.selectionStart;
    const end = textarea?.selectionEnd;
    const newContent = content?.substring(0, start) + hashtag + ' ' + content?.substring(end);
    setContent(newContent);
    setShowHashtagSuggestions(false);
    
    // Focus back to textarea
    setTimeout(() => {
      textarea?.focus();
      textarea?.setSelectionRange(start + hashtag?.length + 1, start + hashtag?.length + 1);
    }, 0);
  };

  const handleKeyDown = (e) => {
    if (e?.key === '#') {
      setShowHashtagSuggestions(true);
    } else if (e?.key === 'Escape') {
      setShowHashtagSuggestions(false);
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Compose Post</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onHashtagGenerate}
            iconName="Hash"
            iconPosition="left"
          >
            Generate Tags
          </Button>
        </div>
      </div>
      <div className="space-y-4">
        {/* Main Text Area */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e?.target?.value)}
            onKeyDown={handleKeyDown}
            placeholder="What's on your mind? Type # for hashtag suggestions..."
            className="w-full h-32 p-4 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          
          {/* Character Counter */}
          <div className="absolute bottom-3 right-3 flex items-center space-x-2">
            <span className={`text-sm ${isOverLimit() ? 'text-error' : 'text-muted-foreground'}`}>
              {getCharacterCount()}/{getCharacterLimit()}
            </span>
            {isOverLimit() && (
              <Icon name="AlertTriangle" size={16} className="text-error" />
            )}
          </div>
        </div>

        {/* Hashtag Suggestions */}
        {showHashtagSuggestions && (
          <div className="bg-popover border border-border rounded-lg p-4 animate-slide-down">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-medium text-foreground">Suggested Hashtags</h4>
              <Button
                variant="ghost"
                size="icon"
                className="w-6 h-6"
                onClick={() => setShowHashtagSuggestions(false)}
              >
                <Icon name="X" size={14} />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {hashtagSuggestions?.map((hashtag, index) => (
                <button
                  key={index}
                  onClick={() => handleHashtagClick(hashtag)}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm hover:bg-primary/20 transition-smooth"
                >
                  {hashtag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Platform-Specific Formatting Options */}
        {selectedPlatforms?.length > 0 && (
          <div className="bg-muted/30 rounded-lg p-4">
            <h4 className="text-sm font-medium text-foreground mb-3">Platform Options</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="auto-hashtags"
                  className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary"
                />
                <label htmlFor="auto-hashtags" className="text-sm text-foreground">
                  Auto-generate hashtags
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="shorten-links"
                  className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary"
                />
                <label htmlFor="shorten-links" className="text-sm text-foreground">
                  Shorten links
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="cross-post"
                  className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary"
                />
                <label htmlFor="cross-post" className="text-sm text-foreground">
                  Enable cross-posting
                </label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="track-engagement"
                  className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary"
                />
                <label htmlFor="track-engagement" className="text-sm text-foreground">
                  Track engagement
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostComposer;