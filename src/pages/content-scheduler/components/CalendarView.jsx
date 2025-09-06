import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CalendarView = ({ 
  scheduledPosts, 
  currentDate, 
  onDateChange, 
  onPostClick, 
  onPostDrop,
  viewMode,
  onViewModeChange 
}) => {
  const [draggedPost, setDraggedPost] = useState(null);
  const calendarRef = useRef(null);

  const getDaysInMonth = (date) => {
    const year = date?.getFullYear();
    const month = date?.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay?.getDate();
    const startingDayOfWeek = firstDay?.getDay();
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days?.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days?.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getPostsForDate = (date) => {
    if (!date) return [];
    const dateStr = date?.toDateString();
    return scheduledPosts?.filter(post => 
      new Date(post.scheduledTime)?.toDateString() === dateStr
    );
  };

  const handleDragStart = (e, post) => {
    setDraggedPost(post);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetDate) => {
    e?.preventDefault();
    if (draggedPost && targetDate) {
      onPostDrop(draggedPost, targetDate);
    }
    setDraggedPost(null);
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate?.setMonth(currentDate?.getMonth() + direction);
    onDateChange(newDate);
  };

  const goToToday = () => {
    onDateChange(new Date());
  };

  const formatTime = (dateTime) => {
    return new Date(dateTime)?.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getPlatformIcon = (platform) => {
    const platformIcons = {
      facebook: 'Facebook',
      twitter: 'Twitter',
      instagram: 'Instagram',
      linkedin: 'Linkedin',
      youtube: 'Youtube',
      tiktok: 'Music',
      pinterest: 'Image'
    };
    return platformIcons?.[platform] || 'Globe';
  };

  const days = getDaysInMonth(currentDate);
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  if (viewMode === 'week') {
    // Week view implementation
    const startOfWeek = new Date(currentDate);
    startOfWeek?.setDate(currentDate?.getDate() - currentDate?.getDay());
    
    const weekDays = [];
    for (let i = 0; i < 7; i++) {
      let day = new Date(startOfWeek);
      day?.setDate(startOfWeek?.getDate() + i);
      weekDays?.push(day);
    }

    return (
      <div className="bg-card rounded-lg border border-border">
        {/* Week View Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold text-foreground">
                Week of {startOfWeek?.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </h2>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => navigateMonth(-1)}>
                <Icon name="ChevronLeft" size={16} />
              </Button>
              <Button variant="outline" size="sm" onClick={goToToday}>
                Today
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigateMonth(1)}>
                <Icon name="ChevronRight" size={16} />
              </Button>
            </div>
          </div>
        </div>
        {/* Week Grid */}
        <div className="grid grid-cols-7 gap-px bg-border">
          {weekDays?.map((day, index) => {
            const dayPosts = getPostsForDate(day);
            const isToday = day?.toDateString() === new Date()?.toDateString();
            
            return (
              <div
                key={index}
                className="bg-background min-h-32 p-2"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, day)}
              >
                <div className={`text-sm font-medium mb-2 ${
                  isToday ? 'text-primary' : 'text-foreground'
                }`}>
                  {dayNames?.[day?.getDay()]} {day?.getDate()}
                </div>
                <div className="space-y-1">
                  {dayPosts?.slice(0, 3)?.map((post) => (
                    <div
                      key={post?.id}
                      className="bg-primary/10 border border-primary/20 rounded p-1 cursor-pointer text-xs"
                      draggable
                      onDragStart={(e) => handleDragStart(e, post)}
                      onClick={() => onPostClick(post)}
                    >
                      <div className="flex items-center space-x-1 mb-1">
                        {post?.platforms?.slice(0, 2)?.map((platform) => (
                          <Icon key={platform} name={getPlatformIcon(platform)} size={10} />
                        ))}
                        <span className="text-muted-foreground">{formatTime(post?.scheduledTime)}</span>
                      </div>
                      <div className="text-foreground truncate">
                        {post?.content?.substring(0, 30)}...
                      </div>
                    </div>
                  ))}
                  {dayPosts?.length > 3 && (
                    <div className="text-xs text-muted-foreground">
                      +{dayPosts?.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (viewMode === 'day') {
    // Day view implementation
    const dayPosts = getPostsForDate(currentDate)?.sort((a, b) => 
      new Date(a.scheduledTime) - new Date(b.scheduledTime)
    );

    return (
      <div className="bg-card rounded-lg border border-border">
        {/* Day View Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold text-foreground">
                {currentDate?.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </h2>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => {
                const newDate = new Date(currentDate);
                newDate?.setDate(currentDate?.getDate() - 1);
                onDateChange(newDate);
              }}>
                <Icon name="ChevronLeft" size={16} />
              </Button>
              <Button variant="outline" size="sm" onClick={goToToday}>
                Today
              </Button>
              <Button variant="outline" size="sm" onClick={() => {
                const newDate = new Date(currentDate);
                newDate?.setDate(currentDate?.getDate() + 1);
                onDateChange(newDate);
              }}>
                <Icon name="ChevronRight" size={16} />
              </Button>
            </div>
          </div>
        </div>
        {/* Day Schedule */}
        <div className="p-4">
          {dayPosts?.length === 0 ? (
            <div className="text-center py-8">
              <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No posts scheduled for this day</p>
            </div>
          ) : (
            <div className="space-y-3">
              {dayPosts?.map((post) => (
                <div
                  key={post?.id}
                  className="bg-background border border-border rounded-lg p-4 hover:border-primary/50 cursor-pointer transition-smooth"
                  onClick={() => onPostClick(post)}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-sm font-medium text-primary min-w-16">
                      {formatTime(post?.scheduledTime)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {post?.platforms?.map((platform) => (
                          <Icon key={platform} name={getPlatformIcon(platform)} size={16} className="text-muted-foreground" />
                        ))}
                      </div>
                      <p className="text-foreground text-sm">{post?.content}</p>
                      {post?.media && post?.media?.length > 0 && (
                        <div className="flex items-center space-x-1 mt-2">
                          <Icon name="Image" size={14} className="text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">
                            {post?.media?.length} media file{post?.media?.length > 1 ? 's' : ''}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Default month view
  return (
    <div className="bg-card rounded-lg border border-border" ref={calendarRef}>
      {/* Calendar Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-semibold text-foreground">
              {monthNames?.[currentDate?.getMonth()]} {currentDate?.getFullYear()}
            </h2>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={() => navigateMonth(-1)}>
              <Icon name="ChevronLeft" size={16} />
            </Button>
            <Button variant="outline" size="sm" onClick={goToToday}>
              Today
            </Button>
            <Button variant="outline" size="sm" onClick={() => navigateMonth(1)}>
              <Icon name="ChevronRight" size={16} />
            </Button>
          </div>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-px">
          {dayNames?.map((day) => (
            <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
              {day}
            </div>
          ))}
        </div>
      </div>
      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-px bg-border">
        {days?.map((day, index) => {
          if (!day) {
            return <div key={index} className="bg-muted/20 min-h-24"></div>;
          }

          const dayPosts = getPostsForDate(day);
          const isToday = day?.toDateString() === new Date()?.toDateString();
          const isCurrentMonth = day?.getMonth() === currentDate?.getMonth();

          return (
            <div
              key={index}
              className={`bg-background min-h-24 p-2 ${
                !isCurrentMonth ? 'opacity-50' : ''
              }`}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, day)}
            >
              <div className={`text-sm font-medium mb-2 ${
                isToday ? 'text-primary' : 'text-foreground'
              }`}>
                {day?.getDate()}
              </div>
              <div className="space-y-1">
                {dayPosts?.slice(0, 2)?.map((post) => (
                  <div
                    key={post?.id}
                    className="bg-primary/10 border border-primary/20 rounded p-1 cursor-pointer text-xs hover:bg-primary/20 transition-smooth"
                    draggable
                    onDragStart={(e) => handleDragStart(e, post)}
                    onClick={() => onPostClick(post)}
                  >
                    <div className="flex items-center space-x-1 mb-1">
                      {post?.platforms?.slice(0, 3)?.map((platform) => (
                        <Icon key={platform} name={getPlatformIcon(platform)} size={10} />
                      ))}
                      <span className="text-muted-foreground">{formatTime(post?.scheduledTime)}</span>
                    </div>
                    <div className="text-foreground truncate">
                      {post?.content?.substring(0, 25)}...
                    </div>
                  </div>
                ))}
                {dayPosts?.length > 2 && (
                  <div className="text-xs text-muted-foreground">
                    +{dayPosts?.length - 2} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarView;