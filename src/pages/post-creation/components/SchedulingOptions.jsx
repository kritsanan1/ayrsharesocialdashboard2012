import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const SchedulingOptions = ({ schedulingType, setSchedulingType, scheduledDate, setScheduledDate }) => {
  const [showRecurringOptions, setShowRecurringOptions] = useState(false);
  const [recurringSettings, setRecurringSettings] = useState({
    frequency: 'daily',
    interval: 1,
    endDate: '',
    daysOfWeek: []
  });

  const scheduleTemplates = [
    {
      id: 'morning',
      name: 'Morning Post',
      time: '09:00',
      description: 'Best for engagement'
    },
    {
      id: 'lunch',
      name: 'Lunch Break',
      time: '12:30',
      description: 'High activity period'
    },
    {
      id: 'evening',
      name: 'Evening Post',
      time: '18:00',
      description: 'After work hours'
    },
    {
      id: 'prime',
      name: 'Prime Time',
      time: '20:00',
      description: 'Peak engagement'
    }
  ];

  const timezones = [
    { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
    { value: 'EST', label: 'EST (Eastern Standard Time)' },
    { value: 'PST', label: 'PST (Pacific Standard Time)' },
    { value: 'GMT', label: 'GMT (Greenwich Mean Time)' },
    { value: 'CET', label: 'CET (Central European Time)' }
  ];

  const getCurrentDateTime = () => {
    const now = new Date();
    const year = now?.getFullYear();
    const month = String(now?.getMonth() + 1)?.padStart(2, '0');
    const day = String(now?.getDate())?.padStart(2, '0');
    const hours = String(now?.getHours())?.padStart(2, '0');
    const minutes = String(now?.getMinutes())?.padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  const handleTemplateSelect = (template) => {
    const today = new Date();
    const [hours, minutes] = template?.time?.split(':');
    today?.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    const year = today?.getFullYear();
    const month = String(today?.getMonth() + 1)?.padStart(2, '0');
    const day = String(today?.getDate())?.padStart(2, '0');
    const time = template?.time;
    
    setScheduledDate(`${year}-${month}-${day}T${time}`);
    setSchedulingType('scheduled');
  };

  const handleRecurringToggle = (day) => {
    setRecurringSettings(prev => ({
      ...prev,
      daysOfWeek: prev?.daysOfWeek?.includes(day)
        ? prev?.daysOfWeek?.filter(d => d !== day)
        : [...prev?.daysOfWeek, day]
    }));
  };

  const daysOfWeek = [
    { id: 'monday', label: 'Mon' },
    { id: 'tuesday', label: 'Tue' },
    { id: 'wednesday', label: 'Wed' },
    { id: 'thursday', label: 'Thu' },
    { id: 'friday', label: 'Fri' },
    { id: 'saturday', label: 'Sat' },
    { id: 'sunday', label: 'Sun' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Scheduling</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowRecurringOptions(!showRecurringOptions)}
            iconName="Repeat"
            iconPosition="left"
          >
            Recurring
          </Button>
        </div>
      </div>
      {/* Scheduling Type Selection */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            className={`p-4 rounded-lg border cursor-pointer transition-smooth ${
              schedulingType === 'immediate' ?'border-primary bg-primary/5' :'border-border hover:border-primary/50'
            }`}
            onClick={() => setSchedulingType('immediate')}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <Icon name="Send" size={20} className="text-success" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-foreground">Publish Now</h4>
                <p className="text-xs text-muted-foreground">Post immediately</p>
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-lg border cursor-pointer transition-smooth ${
              schedulingType === 'scheduled' ?'border-primary bg-primary/5' :'border-border hover:border-primary/50'
            }`}
            onClick={() => setSchedulingType('scheduled')}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Calendar" size={20} className="text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-foreground">Schedule</h4>
                <p className="text-xs text-muted-foreground">Choose date & time</p>
              </div>
            </div>
          </div>
        </div>

        {/* Schedule Templates */}
        {schedulingType === 'scheduled' && (
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-foreground mb-3">Quick Templates</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {scheduleTemplates?.map((template) => (
                  <button
                    key={template?.id}
                    onClick={() => handleTemplateSelect(template)}
                    className="p-3 text-left rounded-lg border border-border hover:border-primary/50 transition-smooth"
                  >
                    <div className="text-sm font-medium text-foreground">{template?.name}</div>
                    <div className="text-xs text-primary">{template?.time}</div>
                    <div className="text-xs text-muted-foreground mt-1">{template?.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Date/Time */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Custom Schedule</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  type="datetime-local"
                  label="Date & Time"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e?.target?.value)}
                  min={getCurrentDateTime()}
                />
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Timezone
                  </label>
                  <select className="w-full p-3 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    {timezones?.map((tz) => (
                      <option key={tz?.value} value={tz?.value}>
                        {tz?.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Recurring Options */}
            {showRecurringOptions && (
              <div className="p-4 bg-muted/30 rounded-lg animate-slide-down">
                <h4 className="text-sm font-medium text-foreground mb-3">Recurring Schedule</h4>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Frequency
                      </label>
                      <select 
                        value={recurringSettings?.frequency}
                        onChange={(e) => setRecurringSettings(prev => ({ ...prev, frequency: e?.target?.value }))}
                        className="w-full p-3 bg-input border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      >
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                      </select>
                    </div>
                    
                    <Input
                      type="number"
                      label="Repeat every"
                      value={recurringSettings?.interval}
                      onChange={(e) => setRecurringSettings(prev => ({ ...prev, interval: parseInt(e?.target?.value) }))}
                      min="1"
                      placeholder="1"
                    />
                  </div>

                  {recurringSettings?.frequency === 'weekly' && (
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Days of Week
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {daysOfWeek?.map((day) => (
                          <button
                            key={day?.id}
                            onClick={() => handleRecurringToggle(day?.id)}
                            className={`px-3 py-2 rounded-lg text-sm transition-smooth ${
                              recurringSettings?.daysOfWeek?.includes(day?.id)
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            }`}
                          >
                            {day?.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <Input
                    type="date"
                    label="End Date (Optional)"
                    value={recurringSettings?.endDate}
                    onChange={(e) => setRecurringSettings(prev => ({ ...prev, endDate: e?.target?.value }))}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Advanced Options */}
        <div className="pt-4 border-t border-border">
          <h4 className="text-sm font-medium text-foreground mb-3">Advanced Options</h4>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="auto-delete"
                className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary"
              />
              <label htmlFor="auto-delete" className="text-sm text-foreground">
                Auto-delete after 30 days
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="optimal-timing"
                className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary"
              />
              <label htmlFor="optimal-timing" className="text-sm text-foreground">
                Use optimal timing for each platform
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="audience-targeting"
                className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary"
              />
              <label htmlFor="audience-targeting" className="text-sm text-foreground">
                Enable audience targeting
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchedulingOptions;