import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const SchedulingPanel = ({ onSchedulePost, onBulkImport, onCreateTemplate }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState('schedule');
  const [scheduleForm, setScheduleForm] = useState({
    content: '',
    platforms: [],
    scheduledTime: '',
    timezone: 'America/New_York',
    recurring: false,
    recurringType: 'daily',
    recurringEnd: ''
  });

  const [bulkImportData, setBulkImportData] = useState({
    csvFile: null,
    mapping: {},
    preview: []
  });

  const [templateForm, setTemplateForm] = useState({
    name: '',
    content: '',
    platforms: [],
    optimalTimes: true,
    tags: []
  });

  const platformOptions = [
    { value: 'facebook', label: 'Facebook' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'instagram', label: 'Instagram' },
    { value: 'linkedin', label: 'LinkedIn' },
    { value: 'youtube', label: 'YouTube' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'pinterest', label: 'Pinterest' }
  ];

  const timezoneOptions = [
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'UTC', label: 'UTC' },
    { value: 'Europe/London', label: 'GMT' },
    { value: 'Europe/Paris', label: 'CET' },
    { value: 'Asia/Tokyo', label: 'JST' }
  ];

  const recurringOptions = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'custom', label: 'Custom' }
  ];

  const optimalTimes = [
    { platform: 'facebook', times: ['9:00 AM', '1:00 PM', '3:00 PM'] },
    { platform: 'twitter', times: ['8:00 AM', '12:00 PM', '5:00 PM'] },
    { platform: 'instagram', times: ['11:00 AM', '2:00 PM', '5:00 PM'] },
    { platform: 'linkedin', times: ['8:00 AM', '12:00 PM', '6:00 PM'] }
  ];

  const handleScheduleSubmit = (e) => {
    e?.preventDefault();
    onSchedulePost(scheduleForm);
    setScheduleForm({
      content: '',
      platforms: [],
      scheduledTime: '',
      timezone: 'America/New_York',
      recurring: false,
      recurringType: 'daily',
      recurringEnd: ''
    });
  };

  const handleFileUpload = (e) => {
    const file = e?.target?.files?.[0];
    if (file && file?.type === 'text/csv') {
      setBulkImportData(prev => ({ ...prev, csvFile: file }));
      // Simulate CSV parsing
      const mockPreview = [
        { content: 'Sample post 1', platforms: 'facebook,twitter', time: '2025-01-15 10:00' },
        { content: 'Sample post 2', platforms: 'instagram,linkedin', time: '2025-01-15 14:00' },
        { content: 'Sample post 3', platforms: 'twitter', time: '2025-01-15 18:00' }
      ];
      setBulkImportData(prev => ({ ...prev, preview: mockPreview }));
    }
  };

  const handleBulkImportSubmit = () => {
    onBulkImport(bulkImportData);
    setBulkImportData({ csvFile: null, mapping: {}, preview: [] });
  };

  const handleTemplateSubmit = (e) => {
    e?.preventDefault();
    onCreateTemplate(templateForm);
    setTemplateForm({
      name: '',
      content: '',
      platforms: [],
      optimalTimes: true,
      tags: []
    });
  };

  const tabs = [
    { id: 'schedule', label: 'Quick Schedule', icon: 'Calendar' },
    { id: 'bulk', label: 'Bulk Import', icon: 'Upload' },
    { id: 'template', label: 'Templates', icon: 'FileText' },
    { id: 'optimal', label: 'Optimal Times', icon: 'Clock' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Panel Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Scheduling Tools</h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Icon name={isExpanded ? 'ChevronUp' : 'ChevronDown'} size={16} />
          </Button>
        </div>
      </div>
      {/* Panel Content */}
      {isExpanded && (
        <div className="p-4">
          {/* Tab Navigation */}
          <div className="flex space-x-1 mb-6 bg-muted/30 p-1 rounded-lg">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                  activeTab === tab?.id
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span className="hidden sm:inline">{tab?.label}</span>
              </button>
            ))}
          </div>

          {/* Quick Schedule Tab */}
          {activeTab === 'schedule' && (
            <form onSubmit={handleScheduleSubmit} className="space-y-4">
              <Input
                label="Post Content"
                type="text"
                placeholder="What's on your mind?"
                value={scheduleForm?.content}
                onChange={(e) => setScheduleForm(prev => ({ ...prev, content: e?.target?.value }))}
                required
              />

              <Select
                label="Platforms"
                multiple
                options={platformOptions}
                value={scheduleForm?.platforms}
                onChange={(value) => setScheduleForm(prev => ({ ...prev, platforms: value }))}
                placeholder="Select platforms"
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Schedule Time"
                  type="datetime-local"
                  value={scheduleForm?.scheduledTime}
                  onChange={(e) => setScheduleForm(prev => ({ ...prev, scheduledTime: e?.target?.value }))}
                  required
                />

                <Select
                  label="Timezone"
                  options={timezoneOptions}
                  value={scheduleForm?.timezone}
                  onChange={(value) => setScheduleForm(prev => ({ ...prev, timezone: value }))}
                />
              </div>

              <div className="space-y-3">
                <Checkbox
                  label="Recurring Post"
                  checked={scheduleForm?.recurring}
                  onChange={(e) => setScheduleForm(prev => ({ ...prev, recurring: e?.target?.checked }))}
                />

                {scheduleForm?.recurring && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
                    <Select
                      label="Repeat"
                      options={recurringOptions}
                      value={scheduleForm?.recurringType}
                      onChange={(value) => setScheduleForm(prev => ({ ...prev, recurringType: value }))}
                    />

                    <Input
                      label="End Date"
                      type="date"
                      value={scheduleForm?.recurringEnd}
                      onChange={(e) => setScheduleForm(prev => ({ ...prev, recurringEnd: e?.target?.value }))}
                    />
                  </div>
                )}
              </div>

              <Button type="submit" className="w-full" iconName="Calendar" iconPosition="left">
                Schedule Post
              </Button>
            </form>
          )}

          {/* Bulk Import Tab */}
          {activeTab === 'bulk' && (
            <div className="space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Icon name="Upload" size={48} className="text-muted-foreground mx-auto mb-4" />
                <p className="text-foreground mb-2">Upload CSV File</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Drag and drop your CSV file here, or click to browse
                </p>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="csv-upload"
                />
                <Button
                  variant="outline"
                  onClick={() => document.getElementById('csv-upload')?.click()}
                  iconName="FolderOpen"
                  iconPosition="left"
                >
                  Choose File
                </Button>
              </div>

              {bulkImportData?.preview?.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-foreground">Preview ({bulkImportData?.preview?.length} posts)</h4>
                  <div className="max-h-48 overflow-y-auto space-y-2">
                    {bulkImportData?.preview?.map((post, index) => (
                      <div key={index} className="bg-background border border-border rounded p-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="text-sm text-foreground mb-1">{post?.content}</p>
                            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                              <span>{post?.platforms}</span>
                              <span>•</span>
                              <span>{post?.time}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button onClick={handleBulkImportSubmit} className="w-full" iconName="Upload" iconPosition="left">
                    Import {bulkImportData?.preview?.length} Posts
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* Templates Tab */}
          {activeTab === 'template' && (
            <form onSubmit={handleTemplateSubmit} className="space-y-4">
              <Input
                label="Template Name"
                type="text"
                placeholder="e.g., Daily Motivation"
                value={templateForm?.name}
                onChange={(e) => setTemplateForm(prev => ({ ...prev, name: e?.target?.value }))}
                required
              />

              <Input
                label="Template Content"
                type="text"
                placeholder="Use {date}, {time} for dynamic content"
                value={templateForm?.content}
                onChange={(e) => setTemplateForm(prev => ({ ...prev, content: e?.target?.value }))}
                required
              />

              <Select
                label="Default Platforms"
                multiple
                options={platformOptions}
                value={templateForm?.platforms}
                onChange={(value) => setTemplateForm(prev => ({ ...prev, platforms: value }))}
                placeholder="Select platforms"
              />

              <Checkbox
                label="Use Optimal Posting Times"
                description="Automatically schedule at best engagement times for each platform"
                checked={templateForm?.optimalTimes}
                onChange={(e) => setTemplateForm(prev => ({ ...prev, optimalTimes: e?.target?.checked }))}
              />

              <Button type="submit" className="w-full" iconName="Save" iconPosition="left">
                Save Template
              </Button>
            </form>
          )}

          {/* Optimal Times Tab */}
          {activeTab === 'optimal' && (
            <div className="space-y-4">
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Lightbulb" size={16} className="text-primary" />
                  <h4 className="text-sm font-semibold text-foreground">Optimal Posting Times</h4>
                </div>
                <p className="text-xs text-muted-foreground">
                  Based on your audience engagement data and industry best practices
                </p>
              </div>

              <div className="space-y-3">
                {optimalTimes?.map((platform) => (
                  <div key={platform?.platform} className="bg-background border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <Icon name={platform?.platform === 'facebook' ? 'Facebook' : 
                                   platform?.platform === 'twitter' ? 'Twitter' :
                                   platform?.platform === 'instagram' ? 'Instagram' : 'Linkedin'} 
                              size={16} className="text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground capitalize">
                          {platform?.platform}
                        </span>
                      </div>
                      <Button variant="outline" size="xs" iconName="Calendar" iconPosition="left">
                        Schedule Now
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {platform?.times?.map((time) => (
                        <span key={time} className="px-2 py-1 bg-muted/50 rounded text-xs text-foreground">
                          {time}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center">
                <Button variant="outline" iconName="RefreshCw" iconPosition="left">
                  Update Optimal Times
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SchedulingPanel;