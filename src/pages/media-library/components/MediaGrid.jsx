import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MediaGrid = ({ 
  mediaItems, 
  selectedItems, 
  onSelectItem, 
  onSelectAll, 
  onPreview, 
  onDelete,
  onDownload,
  onEdit,
  viewMode = 'grid'
}) => {
  const [hoveredItem, setHoveredItem] = useState(null);

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  const getFileTypeIcon = (type) => {
    if (type?.startsWith('image/')) return 'Image';
    if (type?.startsWith('video/')) return 'Video';
    return 'File';
  };

  const getFileTypeColor = (type) => {
    if (type?.startsWith('image/')) return 'text-blue-400';
    if (type?.startsWith('video/')) return 'text-purple-400';
    return 'text-gray-400';
  };

  const isAllSelected = mediaItems?.length > 0 && selectedItems?.length === mediaItems?.length;
  const isPartiallySelected = selectedItems?.length > 0 && selectedItems?.length < mediaItems?.length;

  if (viewMode === 'list') {
    return (
      <div className="bg-card rounded-lg border border-border overflow-hidden">
        {/* List Header */}
        <div className="px-6 py-4 border-b border-border bg-muted/30">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={isAllSelected}
                ref={(el) => {
                  if (el) el.indeterminate = isPartiallySelected;
                }}
                onChange={onSelectAll}
                className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
              />
            </div>
            <div className="flex-1 grid grid-cols-6 gap-4 text-sm font-medium text-muted-foreground">
              <span>Name</span>
              <span>Type</span>
              <span>Size</span>
              <span>Upload Date</span>
              <span>Usage</span>
              <span>Actions</span>
            </div>
          </div>
        </div>
        {/* List Items */}
        <div className="divide-y divide-border">
          {mediaItems?.map((item) => (
            <div
              key={item?.id}
              className="px-6 py-4 hover:bg-muted/20 transition-smooth"
              onMouseEnter={() => setHoveredItem(item?.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={selectedItems?.includes(item?.id)}
                    onChange={() => onSelectItem(item?.id)}
                    className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                  />
                </div>
                <div className="flex-1 grid grid-cols-6 gap-4 items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted flex items-center justify-center">
                      {item?.type?.startsWith('image/') ? (
                        <Image
                          src={item?.thumbnail}
                          alt={item?.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Icon
                          name={getFileTypeIcon(item?.type)}
                          size={20}
                          className={getFileTypeColor(item?.type)}
                        />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground truncate max-w-32">
                        {item?.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item?.dimensions}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground capitalize">
                    {item?.type?.split('/')?.[0]}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {formatFileSize(item?.size)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {new Date(item.uploadDate)?.toLocaleDateString()}
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">
                      {item?.usageCount} posts
                    </span>
                    {item?.usageCount > 0 && (
                      <Icon name="TrendingUp" size={14} className="text-success" />
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-8 h-8"
                      onClick={() => onPreview(item)}
                    >
                      <Icon name="Eye" size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-8 h-8"
                      onClick={() => onDownload(item)}
                    >
                      <Icon name="Download" size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-8 h-8"
                      onClick={() => onEdit(item)}
                    >
                      <Icon name="Edit" size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-8 h-8 text-error hover:text-error"
                      onClick={() => onDelete(item)}
                    >
                      <Icon name="Trash2" size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {mediaItems?.map((item) => (
        <div
          key={item?.id}
          className="group relative bg-card rounded-lg border border-border overflow-hidden hover:border-primary/50 transition-smooth cursor-pointer"
          onMouseEnter={() => setHoveredItem(item?.id)}
          onMouseLeave={() => setHoveredItem(null)}
          onClick={() => onPreview(item)}
        >
          {/* Selection Checkbox */}
          <div className="absolute top-2 left-2 z-10">
            <input
              type="checkbox"
              checked={selectedItems?.includes(item?.id)}
              onChange={(e) => {
                e?.stopPropagation();
                onSelectItem(item?.id);
              }}
              className="w-4 h-4 text-primary bg-background/80 border-border rounded focus:ring-primary focus:ring-2 backdrop-blur-sm"
            />
          </div>

          {/* Media Preview */}
          <div className="aspect-square bg-muted flex items-center justify-center relative overflow-hidden">
            {item?.type?.startsWith('image/') ? (
              <Image
                src={item?.thumbnail}
                alt={item?.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="flex flex-col items-center justify-center space-y-2">
                <Icon
                  name={getFileTypeIcon(item?.type)}
                  size={32}
                  className={getFileTypeColor(item?.type)}
                />
                <span className="text-xs text-muted-foreground">
                  {item?.type?.split('/')?.[1]?.toUpperCase()}
                </span>
              </div>
            )}

            {/* Video Duration Overlay */}
            {item?.type?.startsWith('video/') && item?.duration && (
              <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                {item?.duration}
              </div>
            )}

            {/* Hover Actions */}
            {hoveredItem === item?.id && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="secondary"
                  size="icon"
                  className="w-8 h-8 bg-background/80 hover:bg-background"
                  onClick={(e) => {
                    e?.stopPropagation();
                    onEdit(item);
                  }}
                >
                  <Icon name="Edit" size={16} />
                </Button>
                <Button
                  variant="secondary"
                  size="icon"
                  className="w-8 h-8 bg-background/80 hover:bg-background"
                  onClick={(e) => {
                    e?.stopPropagation();
                    onDownload(item);
                  }}
                >
                  <Icon name="Download" size={16} />
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  className="w-8 h-8"
                  onClick={(e) => {
                    e?.stopPropagation();
                    onDelete(item);
                  }}
                >
                  <Icon name="Trash2" size={16} />
                </Button>
              </div>
            )}
          </div>

          {/* Media Info */}
          <div className="p-3">
            <h3 className="text-sm font-medium text-foreground truncate mb-1">
              {item?.name}
            </h3>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{formatFileSize(item?.size)}</span>
              <div className="flex items-center space-x-1">
                <Icon name="BarChart3" size={12} />
                <span>{item?.usageCount}</span>
              </div>
            </div>
            {item?.tags && item?.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {item?.tags?.slice(0, 2)?.map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs bg-primary/10 text-primary px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
                {item?.tags?.length > 2 && (
                  <span className="text-xs text-muted-foreground">
                    +{item?.tags?.length - 2}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Usage Indicator */}
          {item?.usageCount > 0 && (
            <div className="absolute top-2 right-2 bg-success text-success-foreground text-xs px-2 py-1 rounded-full">
              {item?.usageCount}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default MediaGrid;