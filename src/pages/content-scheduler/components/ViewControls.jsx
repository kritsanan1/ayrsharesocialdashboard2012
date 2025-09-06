import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const ViewControls = ({ 
  viewMode, 
  onViewModeChange, 
  filterOptions, 
  activeFilters, 
  onFilterChange,
  onExport,
  onRefresh 
}) => {
  const viewModeOptions = [
    { value: 'month', label: 'Month', icon: 'Calendar' },
    { value: 'week', label: 'Week', icon: 'CalendarDays' },
    { value: 'day', label: 'Day', icon: 'Clock' }
  ];

  const platformFilterOptions = [
    { value: 'all', label: 'All Platforms' },
    { value: 'facebook', label: 'Facebook' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'instagram', label: 'Instagram' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'youtube', label: 'YouTube' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'pinterest', label: 'Pinterest' }
  ];

  const statusFilterOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'published', label: 'Published' },
    { value: 'failed', label: 'Failed' },
    { value: 'draft', label: 'Draft' }
  ];

  const timeRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'custom', label: 'Custom Range' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* View Mode Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-foreground">View:</span>
          <div className="flex bg-muted/30 p-1 rounded-lg">
            {viewModeOptions?.map((option) => (
              <button
                key={option?.value}
                onClick={() => onViewModeChange(option?.value)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                  viewMode === option?.value
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={option?.icon} size={16} />
                <span className="hidden sm:inline">{option?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <Select
            options={platformFilterOptions}
            value={activeFilters?.platform || 'all'}
            onChange={(value) => onFilterChange('platform', value)}
            className="min-w-32"
          />

          <Select
            options={statusFilterOptions}
            value={activeFilters?.status || 'all'}
            onChange={(value) => onFilterChange('status', value)}
            className="min-w-32"
          />

          <Select
            options={timeRangeOptions}
            value={activeFilters?.timeRange || 'month'}
            onChange={(value) => onFilterChange('timeRange', value)}
            className="min-w-32"
          />

          {/* Action Buttons */}
          <div className="flex items-center space-x-2 ml-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={onRefresh}
              iconName="RefreshCw"
              iconPosition="left"
            >
              <span className="hidden sm:inline">Refresh</span>
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={onExport}
              iconName="Download"
              iconPosition="left"
            >
              <span className="hidden sm:inline">Export</span>
            </Button>
          </div>
        </div>
      </div>
      {/* Active Filters Display */}
      {(activeFilters?.platform !== 'all' || activeFilters?.status !== 'all' || activeFilters?.timeRange !== 'month') && (
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-border">
          <span className="text-xs text-muted-foreground">Active filters:</span>
          
          {activeFilters?.platform !== 'all' && (
            <div className="flex items-center space-x-1 px-2 py-1 bg-primary/10 border border-primary/20 rounded text-xs">
              <span className="text-foreground">Platform: {activeFilters?.platform}</span>
              <button
                onClick={() => onFilterChange('platform', 'all')}
                className="text-muted-foreground hover:text-foreground"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}

          {activeFilters?.status !== 'all' && (
            <div className="flex items-center space-x-1 px-2 py-1 bg-primary/10 border border-primary/20 rounded text-xs">
              <span className="text-foreground">Status: {activeFilters?.status}</span>
              <button
                onClick={() => onFilterChange('status', 'all')}
                className="text-muted-foreground hover:text-foreground"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}

          {activeFilters?.timeRange !== 'month' && (
            <div className="flex items-center space-x-1 px-2 py-1 bg-primary/10 border border-primary/20 rounded text-xs">
              <span className="text-foreground">Range: {activeFilters?.timeRange}</span>
              <button
                onClick={() => onFilterChange('timeRange', 'month')}
                className="text-muted-foreground hover:text-foreground"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}

          <button
            onClick={() => onFilterChange('clear', null)}
            className="text-xs text-primary hover:text-primary/80 ml-2"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
};

export default ViewControls;