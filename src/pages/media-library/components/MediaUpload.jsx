import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const MediaUpload = ({ onUpload, onClose, isOpen }) => {
  const [uploadMethod, setUploadMethod] = useState('device');
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [unsplashQuery, setUnsplashQuery] = useState('');
  const [unsplashResults, setUnsplashResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const fileInputRef = useRef(null);

  const uploadMethodOptions = [
    { value: 'device', label: 'Upload from Device' },
    { value: 'unsplash', label: 'Unsplash Stock Photos' },
    { value: 'url', label: 'Import from URL' }
  ];

  const compressionOptions = [
    { value: 'none', label: 'No Compression' },
    { value: 'low', label: 'Low Compression (90% quality)' },
    { value: 'medium', label: 'Medium Compression (75% quality)' },
    { value: 'high', label: 'High Compression (60% quality)' }
  ];

  // Mock Unsplash search results
  const mockUnsplashResults = [
    {
      id: 'unsplash-1',
      urls: { small: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400', regular: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1080' },
      alt_description: 'Social media marketing concept',
      user: { name: 'Austin Distel' }
    },
    {
      id: 'unsplash-2',
      urls: { small: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400', regular: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1080' },
      alt_description: 'Digital marketing workspace',
      user: { name: 'Stephen Phillips' }
    },
    {
      id: 'unsplash-3',
      urls: { small: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400', regular: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1080' },
      alt_description: 'Business analytics dashboard',
      user: { name: 'Carlos Muza' }
    },
    {
      id: 'unsplash-4',
      urls: { small: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=400', regular: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=1080' },
      alt_description: 'Content creation setup',
      user: { name: 'Alexander Shatov' }
    }
  ];

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === 'dragenter' || e?.type === 'dragover') {
      setDragActive(true);
    } else if (e?.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFiles(e?.dataTransfer?.files);
    }
  };

  const handleFiles = (files) => {
    Array.from(files)?.forEach((file, index) => {
      const fileId = `upload-${Date.now()}-${index}`;
      
      // Simulate upload progress
      setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));
      
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          const currentProgress = prev?.[fileId] || 0;
          if (currentProgress >= 100) {
            clearInterval(interval);
            // Simulate successful upload
            setTimeout(() => {
              onUpload({
                id: fileId,
                name: file?.name,
                type: file?.type,
                size: file?.size,
                url: URL.createObjectURL(file),
                thumbnail: URL.createObjectURL(file),
                uploadDate: new Date()?.toISOString(),
                usageCount: 0,
                tags: [],
                dimensions: file?.type?.startsWith('image/') ? '1920x1080' : null
              });
              setUploadProgress(prev => {
                const newProgress = { ...prev };
                delete newProgress?.[fileId];
                return newProgress;
              });
            }, 500);
            return prev;
          }
          return { ...prev, [fileId]: currentProgress + 10 };
        });
      }, 200);
    });
  };

  const handleUnsplashSearch = async () => {
    if (!unsplashQuery?.trim()) return;
    
    setIsSearching(true);
    // Simulate API call delay
    setTimeout(() => {
      setUnsplashResults(mockUnsplashResults);
      setIsSearching(false);
    }, 1000);
  };

  const handleUnsplashDownload = (photo) => {
    const fileId = `unsplash-${photo?.id}`;
    setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        const currentProgress = prev?.[fileId] || 0;
        if (currentProgress >= 100) {
          clearInterval(interval);
          onUpload({
            id: fileId,
            name: `${photo?.alt_description || 'Unsplash Image'}.jpg`,
            type: 'image/jpeg',
            size: 2048000, // 2MB estimate
            url: photo?.urls?.regular,
            thumbnail: photo?.urls?.small,
            uploadDate: new Date()?.toISOString(),
            usageCount: 0,
            tags: ['unsplash', 'stock'],
            dimensions: '1920x1080',
            source: `Photo by ${photo?.user?.name} on Unsplash`
          });
          setUploadProgress(prev => {
            const newProgress = { ...prev };
            delete newProgress?.[fileId];
            return newProgress;
          });
          return prev;
        }
        return { ...prev, [fileId]: currentProgress + 15 };
      });
    }, 150);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-1200 p-4">
      <div className="bg-card rounded-lg border border-border w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Upload Media</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {/* Upload Method Selection */}
          <div className="mb-6">
            <Select
              label="Upload Method"
              options={uploadMethodOptions}
              value={uploadMethod}
              onChange={setUploadMethod}
              className="max-w-xs"
            />
          </div>

          {/* Device Upload */}
          {uploadMethod === 'device' && (
            <div className="space-y-6">
              {/* Drag & Drop Area */}
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragActive 
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Icon name="Upload" size={48} className="mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  Drop files here or click to browse
                </h3>
                <p className="text-muted-foreground mb-4">
                  Supports JPG, PNG, GIF, MP4, MOV up to 50MB each
                </p>
                <Button
                  variant="outline"
                  onClick={() => fileInputRef?.current?.click()}
                  iconName="FolderOpen"
                  iconPosition="left"
                >
                  Choose Files
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  onChange={(e) => handleFiles(e?.target?.files)}
                  className="hidden"
                />
              </div>

              {/* Compression Settings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Image Compression"
                  options={compressionOptions}
                  value="medium"
                  onChange={() => {}}
                />
                <div className="flex items-center space-x-2 pt-6">
                  <input
                    type="checkbox"
                    id="auto-optimize"
                    className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                  />
                  <label htmlFor="auto-optimize" className="text-sm text-foreground">
                    Auto-optimize for web
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Unsplash Search */}
          {uploadMethod === 'unsplash' && (
            <div className="space-y-6">
              <div className="flex space-x-4">
                <Input
                  type="text"
                  placeholder="Search Unsplash photos..."
                  value={unsplashQuery}
                  onChange={(e) => setUnsplashQuery(e?.target?.value)}
                  onKeyPress={(e) => e?.key === 'Enter' && handleUnsplashSearch()}
                  className="flex-1"
                />
                <Button
                  variant="default"
                  onClick={handleUnsplashSearch}
                  loading={isSearching}
                  iconName="Search"
                  iconPosition="left"
                >
                  Search
                </Button>
              </div>

              {/* Search Results */}
              {unsplashResults?.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {unsplashResults?.map((photo) => (
                    <div
                      key={photo?.id}
                      className="group relative bg-muted rounded-lg overflow-hidden aspect-square cursor-pointer hover:ring-2 hover:ring-primary transition-all"
                    >
                      <img
                        src={photo?.urls?.small}
                        alt={photo?.alt_description}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => handleUnsplashDownload(photo)}
                          iconName="Download"
                          iconPosition="left"
                        >
                          Download
                        </Button>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                        <p className="text-white text-xs">
                          Photo by {photo?.user?.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* URL Import */}
          {uploadMethod === 'url' && (
            <div className="space-y-4">
              <Input
                type="url"
                label="Media URL"
                placeholder="https://example.com/image.jpg"
                description="Enter a direct link to an image or video file"
              />
              <Button variant="default" iconName="Download" iconPosition="left">
                Import from URL
              </Button>
            </div>
          )}

          {/* Upload Progress */}
          {Object.keys(uploadProgress)?.length > 0 && (
            <div className="mt-6 space-y-3">
              <h3 className="text-sm font-medium text-foreground">Uploading Files</h3>
              {Object.entries(uploadProgress)?.map(([fileId, progress]) => (
                <div key={fileId} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {fileId?.startsWith('unsplash') ? 'Downloading from Unsplash...' : 'Uploading file...'}
                    </span>
                    <span className="text-foreground">{progress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="default" disabled={Object.keys(uploadProgress)?.length > 0}>
            Done
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MediaUpload;