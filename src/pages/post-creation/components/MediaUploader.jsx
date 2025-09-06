import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Image from '../../../components/AppImage';

const MediaUploader = ({ media, setMedia, onUnsplashSearch }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [compressionLevel, setCompressionLevel] = useState('medium');
  const [showUnsplash, setShowUnsplash] = useState(false);
  const fileInputRef = useRef(null);

  const unsplashResults = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop",
      alt: "Social media marketing concept",
      photographer: "Merakist"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=300&fit=crop",
      alt: "Digital marketing workspace",
      photographer: "Stephen Phillips"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      alt: "Business analytics dashboard",
      photographer: "Carlos Muza"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1553484771-371a605b060b?w=400&h=300&fit=crop",
      alt: "Content creation setup",
      photographer: "Alexander Shatov"
    }
  ];

  const handleDragOver = (e) => {
    e?.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e?.dataTransfer?.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e?.target?.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const validFiles = files?.filter(file => 
      file?.type?.startsWith('image/') || file?.type?.startsWith('video/')
    );

    const newMedia = validFiles?.map(file => ({
      id: Date.now() + Math.random(),
      file,
      url: URL.createObjectURL(file),
      type: file?.type?.startsWith('image/') ? 'image' : 'video',
      name: file?.name,
      size: file?.size
    }));

    setMedia(prev => [...prev, ...newMedia]);
  };

  const removeMedia = (id) => {
    setMedia(prev => prev?.filter(item => item?.id !== id));
  };

  const handleUnsplashSelect = (image) => {
    const newMedia = {
      id: Date.now() + Math.random(),
      url: image?.url,
      type: 'image',
      name: image?.alt,
      source: 'unsplash',
      photographer: image?.photographer
    };
    
    setMedia(prev => [...prev, newMedia]);
    setShowUnsplash(false);
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Media</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowUnsplash(!showUnsplash)}
            iconName="Search"
            iconPosition="left"
          >
            Unsplash
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => fileInputRef?.current?.click()}
            iconName="Upload"
            iconPosition="left"
          >
            Upload
          </Button>
        </div>
      </div>
      {/* Drag and Drop Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-smooth ${
          isDragging 
            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <Icon name="Upload" size={48} className="mx-auto mb-4 text-muted-foreground" />
        <p className="text-foreground font-medium mb-2">
          Drag and drop your media files here
        </p>
        <p className="text-sm text-muted-foreground mb-4">
          or click to browse files
        </p>
        <Button
          variant="outline"
          onClick={() => fileInputRef?.current?.click()}
        >
          Choose Files
        </Button>
      </div>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,video/*"
        onChange={handleFileSelect}
        className="hidden"
      />
      {/* Compression Settings */}
      <div className="mt-4 p-4 bg-muted/30 rounded-lg">
        <h4 className="text-sm font-medium text-foreground mb-3">Compression Settings</h4>
        <div className="flex items-center space-x-4">
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="compression"
              value="low"
              checked={compressionLevel === 'low'}
              onChange={(e) => setCompressionLevel(e?.target?.value)}
              className="w-4 h-4 text-primary bg-input border-border"
            />
            <span className="text-sm text-foreground">Low (Best Quality)</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="compression"
              value="medium"
              checked={compressionLevel === 'medium'}
              onChange={(e) => setCompressionLevel(e?.target?.value)}
              className="w-4 h-4 text-primary bg-input border-border"
            />
            <span className="text-sm text-foreground">Medium</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="compression"
              value="high"
              checked={compressionLevel === 'high'}
              onChange={(e) => setCompressionLevel(e?.target?.value)}
              className="w-4 h-4 text-primary bg-input border-border"
            />
            <span className="text-sm text-foreground">High (Smaller Size)</span>
          </label>
        </div>
      </div>
      {/* Unsplash Search */}
      {showUnsplash && (
        <div className="mt-4 p-4 bg-popover border border-border rounded-lg animate-slide-down">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-medium text-foreground">Search Unsplash</h4>
            <Button
              variant="ghost"
              size="icon"
              className="w-6 h-6"
              onClick={() => setShowUnsplash(false)}
            >
              <Icon name="X" size={14} />
            </Button>
          </div>
          
          <div className="flex space-x-2 mb-4">
            <Input
              type="text"
              placeholder="Search for images..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="flex-1"
            />
            <Button
              variant="default"
              onClick={() => onUnsplashSearch(searchQuery)}
              iconName="Search"
            >
              Search
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {unsplashResults?.map((image) => (
              <div
                key={image?.id}
                className="relative group cursor-pointer rounded-lg overflow-hidden"
                onClick={() => handleUnsplashSelect(image)}
              >
                <Image
                  src={image?.url}
                  alt={image?.alt}
                  className="w-full h-24 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-smooth flex items-center justify-center">
                  <Icon name="Plus" size={20} className="text-white" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/70 to-transparent">
                  <p className="text-xs text-white truncate">by {image?.photographer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Uploaded Media Preview */}
      {media?.length > 0 && (
        <div className="mt-6">
          <h4 className="text-sm font-medium text-foreground mb-3">
            Uploaded Media ({media?.length})
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {media?.map((item) => (
              <div key={item?.id} className="relative group">
                <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                  {item?.type === 'image' ? (
                    <Image
                      src={item?.url}
                      alt={item?.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Icon name="Play" size={32} className="text-muted-foreground" />
                    </div>
                  )}
                </div>
                
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 w-6 h-6 opacity-0 group-hover:opacity-100 transition-smooth"
                  onClick={() => removeMedia(item?.id)}
                >
                  <Icon name="X" size={14} />
                </Button>
                
                <div className="mt-2">
                  <p className="text-xs text-foreground truncate">{item?.name}</p>
                  {item?.size && (
                    <p className="text-xs text-muted-foreground">{formatFileSize(item?.size)}</p>
                  )}
                  {item?.source === 'unsplash' && (
                    <p className="text-xs text-primary">Unsplash</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaUploader;