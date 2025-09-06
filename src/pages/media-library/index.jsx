import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import MediaGrid from './components/MediaGrid';
import MediaFilters from './components/MediaFilters';
import MediaUpload from './components/MediaUpload';
import MediaPreview from './components/MediaPreview';
import BulkActions from './components/BulkActions';
import FolderManager from './components/FolderManager';

const MediaLibrary = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('grid');
  const [selectedItems, setSelectedItems] = useState([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [previewMedia, setPreviewMedia] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [currentFolder, setCurrentFolder] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    type: 'all',
    dateRange: 'all',
    usage: 'all',
    folder: 'all'
  });

  // Mock data for media items
  const [mediaItems, setMediaItems] = useState([
    {
      id: 'media-1',
      name: 'summer-campaign-hero.jpg',
      type: 'image/jpeg',
      size: 2048000,
      url: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1080',
      thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400',
      uploadDate: '2025-01-05T10:30:00Z',
      usageCount: 3,
      tags: ['campaign', 'summer', 'hero'],
      dimensions: '1920x1080',
      folder: 'campaigns',
      altText: 'Summer campaign hero image with vibrant colors'
    },
    {
      id: 'media-2',
      name: 'product-showcase-video.mp4',
      type: 'video/mp4',
      size: 15728640,
      url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400',
      uploadDate: '2025-01-04T14:15:00Z',
      usageCount: 2,
      tags: ['product', 'showcase', 'video'],
      dimensions: '1280x720',
      duration: '0:45',
      folder: 'products'
    },
    {
      id: 'media-3',
      name: 'team-meeting-photo.jpg',
      type: 'image/jpeg',
      size: 1536000,
      url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1080',
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
      uploadDate: '2025-01-03T09:20:00Z',
      usageCount: 1,
      tags: ['team', 'meeting', 'corporate'],
      dimensions: '1600x1200',
      folder: 'events'
    },
    {
      id: 'media-4',
      name: 'brand-logo-transparent.png',
      type: 'image/png',
      size: 512000,
      url: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=1080',
      thumbnail: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=400',
      uploadDate: '2025-01-02T16:45:00Z',
      usageCount: 8,
      tags: ['logo', 'brand', 'transparent'],
      dimensions: '800x600',
      folder: 'logos'
    },
    {
      id: 'media-5',
      name: 'social-media-graphics.jpg',
      type: 'image/jpeg',
      size: 1024000,
      url: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=1080',
      thumbnail: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=400',
      uploadDate: '2025-01-01T11:30:00Z',
      usageCount: 0,
      tags: ['social', 'graphics', 'template'],
      dimensions: '1080x1080',
      folder: 'stock'
    },
    {
      id: 'media-6',
      name: 'event-highlights.mp4',
      type: 'video/mp4',
      size: 25165824,
      url: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
      thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400',
      uploadDate: '2024-12-30T13:20:00Z',
      usageCount: 1,
      tags: ['event', 'highlights', 'video'],
      dimensions: '1920x1080',
      duration: '1:30',
      folder: 'events'
    }
  ]);

  // Mock folders data
  const [folders, setFolders] = useState([
    { id: 'all', name: 'All Media', itemCount: 6, parent: null },
    { id: 'recent', name: 'Recent', itemCount: 3, parent: null },
    { id: 'favorites', name: 'Favorites', itemCount: 2, parent: null },
    { id: 'campaigns', name: 'Campaigns', itemCount: 1, parent: null },
    { id: 'products', name: 'Products', itemCount: 1, parent: null },
    { id: 'events', name: 'Events', itemCount: 2, parent: null },
    { id: 'stock', name: 'Stock Photos', itemCount: 1, parent: null },
    { id: 'logos', name: 'Logos & Branding', itemCount: 1, parent: null },
    { id: 'trash', name: 'Trash', itemCount: 0, parent: null }
  ]);

  // Filter media items based on current filters and search
  const filteredMediaItems = mediaItems?.filter(item => {
    // Folder filter
    if (currentFolder !== 'all' && item?.folder !== currentFolder) {
      if (currentFolder === 'recent') {
        const threeDaysAgo = new Date();
        threeDaysAgo?.setDate(threeDaysAgo?.getDate() - 3);
        if (new Date(item.uploadDate) < threeDaysAgo) return false;
      } else if (currentFolder === 'favorites') {
        if (!item?.tags?.includes('favorite')) return false;
      } else {
        return false;
      }
    }

    // Type filter
    if (filters?.type !== 'all') {
      if (!item?.type?.startsWith(filters?.type)) return false;
    }

    // Usage filter
    if (filters?.usage !== 'all') {
      if (filters?.usage === 'used' && item?.usageCount === 0) return false;
      if (filters?.usage === 'unused' && item?.usageCount > 0) return false;
      if (filters?.usage === 'popular' && item?.usageCount < 3) return false;
    }

    // Date range filter
    if (filters?.dateRange !== 'all') {
      const itemDate = new Date(item.uploadDate);
      const now = new Date();
      
      switch (filters?.dateRange) {
        case 'today':
          if (itemDate?.toDateString() !== now?.toDateString()) return false;
          break;
        case 'week':
          const weekAgo = new Date();
          weekAgo?.setDate(weekAgo?.getDate() - 7);
          if (itemDate < weekAgo) return false;
          break;
        case 'month':
          const monthAgo = new Date();
          monthAgo?.setMonth(monthAgo?.getMonth() - 1);
          if (itemDate < monthAgo) return false;
          break;
        case 'quarter':
          const quarterAgo = new Date();
          quarterAgo?.setMonth(quarterAgo?.getMonth() - 3);
          if (itemDate < quarterAgo) return false;
          break;
        case 'year':
          const yearAgo = new Date();
          yearAgo?.setFullYear(yearAgo?.getFullYear() - 1);
          if (itemDate < yearAgo) return false;
          break;
      }
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery?.toLowerCase();
      const searchableText = `${item?.name} ${item?.tags?.join(' ') || ''}`?.toLowerCase();
      if (!searchableText?.includes(query)) return false;
    }

    return true;
  });

  const handleSelectItem = (itemId) => {
    setSelectedItems(prev => 
      prev?.includes(itemId) 
        ? prev?.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleSelectAll = () => {
    if (selectedItems?.length === filteredMediaItems?.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(filteredMediaItems?.map(item => item?.id));
    }
  };

  const handlePreview = (media) => {
    setPreviewMedia(media);
    setShowPreview(true);
  };

  const handleDownload = (media) => {
    const link = document.createElement('a');
    link.href = media?.url;
    link.download = media?.name;
    document.body?.appendChild(link);
    link?.click();
    document.body?.removeChild(link);
  };

  const handleEdit = (media) => {
    setPreviewMedia(media);
    setShowPreview(true);
  };

  const handleDelete = (media) => {
    if (window.confirm(`Are you sure you want to delete "${media?.name}"?`)) {
      setMediaItems(prev => prev?.filter(item => item?.id !== media?.id));
      setSelectedItems(prev => prev?.filter(id => id !== media?.id));
      setShowPreview(false);
    }
  };

  const handleUpload = (newMedia) => {
    setMediaItems(prev => [newMedia, ...prev]);
    // Update folder count
    setFolders(prev => prev?.map(folder => 
      folder?.id === 'all' 
        ? { ...folder, itemCount: folder?.itemCount + 1 }
        : folder
    ));
  };

  const handleBulkAction = (actionData) => {
    const { operation, items } = actionData;
    
    switch (operation) {
      case 'delete':
        if (window.confirm(`Are you sure you want to delete ${items?.length} item(s)?`)) {
          setMediaItems(prev => prev?.filter(item => !items?.includes(item?.id)));
          setSelectedItems([]);
        }
        break;
      case 'move':
        setMediaItems(prev => prev?.map(item => 
          items?.includes(item?.id) 
            ? { ...item, folder: actionData?.folder }
            : item
        ));
        setSelectedItems([]);
        break;
      case 'tag':
        setMediaItems(prev => prev?.map(item => 
          items?.includes(item?.id) 
            ? { ...item, tags: [...(item?.tags || []), ...actionData?.tags] }
            : item
        ));
        setSelectedItems([]);
        break;
      case 'download':
        items?.forEach(itemId => {
          const media = mediaItems?.find(item => item?.id === itemId);
          if (media) handleDownload(media);
        });
        break;
    }
  };

  const handleCreateFolder = (folderData) => {
    setFolders(prev => [...prev, folderData]);
  };

  const handleDeleteFolder = (folderId) => {
    if (window.confirm('Are you sure you want to delete this folder?')) {
      setFolders(prev => prev?.filter(folder => folder?.id !== folderId));
      // Move items from deleted folder to 'all'
      setMediaItems(prev => prev?.map(item => 
        item?.folder === folderId 
          ? { ...item, folder: 'all' }
          : item
      ));
    }
  };

  const handleSaveMedia = (updatedMedia) => {
    setMediaItems(prev => prev?.map(item => 
      item?.id === updatedMedia?.id ? updatedMedia : item
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex h-[calc(100vh-64px)]">
        {/* Folder Sidebar */}
        <FolderManager
          folders={folders}
          currentFolder={currentFolder}
          onFolderChange={setCurrentFolder}
          onCreateFolder={handleCreateFolder}
          onDeleteFolder={handleDeleteFolder}
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Page Header */}
          <div className="p-6 border-b border-border bg-card">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Media Library</h1>
                <p className="text-muted-foreground">
                  Manage your photos, videos, and digital assets
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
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
                  onClick={() => setShowUploadModal(true)}
                  iconName="Upload"
                  iconPosition="left"
                >
                  Upload Media
                </Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-background rounded-lg p-4 border border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="Image" size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Files</p>
                    <p className="text-lg font-semibold text-foreground">{mediaItems?.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-background rounded-lg p-4 border border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                    <Icon name="TrendingUp" size={20} className="text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Used in Posts</p>
                    <p className="text-lg font-semibold text-foreground">
                      {mediaItems?.filter(item => item?.usageCount > 0)?.length}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-background rounded-lg p-4 border border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                    <Icon name="HardDrive" size={20} className="text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Storage Used</p>
                    <p className="text-lg font-semibold text-foreground">2.4 GB</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-background rounded-lg p-4 border border-border">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Icon name="Calendar" size={20} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">This Month</p>
                    <p className="text-lg font-semibold text-foreground">
                      {mediaItems?.filter(item => {
                        const itemDate = new Date(item.uploadDate);
                        const now = new Date();
                        return itemDate?.getMonth() === now?.getMonth() && 
                               itemDate?.getFullYear() === now?.getFullYear();
                      })?.length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="p-6">
            <MediaFilters
              onFilterChange={setFilters}
              onSearch={setSearchQuery}
              onViewModeChange={setViewMode}
              viewMode={viewMode}
              totalItems={filteredMediaItems?.length}
              selectedCount={selectedItems?.length}
            />
          </div>

          {/* Media Grid */}
          <div className="flex-1 overflow-y-auto px-6 pb-6">
            {filteredMediaItems?.length > 0 ? (
              <MediaGrid
                mediaItems={filteredMediaItems}
                selectedItems={selectedItems}
                onSelectItem={handleSelectItem}
                onSelectAll={handleSelectAll}
                onPreview={handlePreview}
                onDelete={handleDelete}
                onDownload={handleDownload}
                onEdit={handleEdit}
                viewMode={viewMode}
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <Icon name="Image" size={64} className="text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No media files found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery || Object.values(filters)?.some(f => f !== 'all')
                    ? 'Try adjusting your filters or search terms' :'Upload your first media file to get started'
                  }
                </p>
                <Button
                  variant="default"
                  onClick={() => setShowUploadModal(true)}
                  iconName="Upload"
                  iconPosition="left"
                >
                  Upload Media
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Bulk Actions */}
      <BulkActions
        selectedItems={selectedItems}
        onBulkAction={handleBulkAction}
        onClearSelection={() => setSelectedItems([])}
      />
      {/* Upload Modal */}
      <MediaUpload
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUpload={handleUpload}
      />
      {/* Preview Modal */}
      <MediaPreview
        media={previewMedia}
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        onSave={handleSaveMedia}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default MediaLibrary;