import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const MediaFilters = ({ 
  onFilterChange, 
  onSearch, 
  onViewModeChange, 
  viewMode,
  totalItems,
  selectedCount 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({
    type: 'all',
    dateRange: 'all',
    usage: 'all',
    folder: 'all'
  });

  const fileTypeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'image', label: 'Images' },
    { value: 'video', label: 'Videos' },
    { value: 'document', label: 'Documents' }
  ];

  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' }
  ];

  const usageOptions = [
    { value: 'all', label: 'All Usage' },
    { value: 'used', label: 'Used in Posts' },
    { value: 'unused', label: 'Unused' },
    { value: 'popular', label: 'Most Used' }
  ];

  const folderOptions = [
    { value: 'all', label: 'All Folders' },
    { value: 'campaigns', label: 'Campaigns' },
    { value: 'products', label: 'Products' },
    { value: 'events', label: 'Events' },
    { value: 'stock', label: 'Stock Photos' },
    { value: 'logos', label: 'Logos & Branding' }
  ];

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...activeFilters, [filterType]: value };
    setActiveFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSearchChange = (e) => {
    const query = e?.target?.value;
    setSearchQuery(query);
    onSearch(query);
  };

  const clearAllFilters = () => {
    const resetFilters = {
      type: 'all',
      dateRange: 'all',
      usage: 'all',
      folder: 'all'
    };
    setActiveFilters(resetFilters);
    setSearchQuery('');
    onFilterChange(resetFilters);
    onSearch('');
  };

  const hasActiveFilters = Object.values(activeFilters)?.some(value => value !== 'all') || searchQuery;

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      {/* Search and View Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div className="flex-1 max-w-md">
          <Input
            type="search"
            placeholder="Search media files..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full"
          />
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Results Count */}
          <div className="text-sm text-muted-foreground">
            {selectedCount > 0 ? (
              <span>{selectedCount} selected of {totalItems} items</span>
            ) : (
              <span>{totalItems} items</span>
            )}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-muted rounded-lg p-1">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewModeChange('grid')}
              className="px-3"
            >
              <Icon name="Grid3X3" size={16} />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewModeChange('list')}
              className="px-3"
            >
              <Icon name="List" size={16} />
            </Button>
          </div>
        </div>
      </div>
      {/* Filter Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Select
          label="File Type"
          options={fileTypeOptions}
          value={activeFilters?.type}
          onChange={(value) => handleFilterChange('type', value)}
        />
        
        <Select
          label="Upload Date"
          options={dateRangeOptions}
          value={activeFilters?.dateRange}
          onChange={(value) => handleFilterChange('dateRange', value)}
        />
        
        <Select
          label="Usage Status"
          options={usageOptions}
          value={activeFilters?.usage}
          onChange={(value) => handleFilterChange('usage', value)}
        />
        
        <Select
          label="Folder"
          options={folderOptions}
          value={activeFilters?.folder}
          onChange={(value) => handleFilterChange('folder', value)}
        />
      </div>
      {/* Active Filters and Clear */}
      {hasActiveFilters && (
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            <div className="flex flex-wrap gap-2">
              {Object.entries(activeFilters)?.map(([key, value]) => {
                if (value === 'all') return null;
                const option = {
                  type: fileTypeOptions,
                  dateRange: dateRangeOptions,
                  usage: usageOptions,
                  folder: folderOptions
                }?.[key]?.find(opt => opt?.value === value);
                
                return (
                  <span
                    key={key}
                    className="inline-flex items-center space-x-1 bg-primary/10 text-primary text-xs px-2 py-1 rounded-full"
                  >
                    <span>{option?.label}</span>
                    <button
                      onClick={() => handleFilterChange(key, 'all')}
                      className="hover:text-primary/80"
                    >
                      <Icon name="X" size={12} />
                    </button>
                  </span>
                );
              })}
              {searchQuery && (
                <span className="inline-flex items-center space-x-1 bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                  <span>"{searchQuery}"</span>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      onSearch('');
                    }}
                    className="hover:text-primary/80"
                  >
                    <Icon name="X" size={12} />
                  </button>
                </span>
              )}
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            iconName="X"
            iconPosition="left"
          >
            Clear All
          </Button>
        </div>
      )}
    </div>
  );
};

export default MediaFilters;