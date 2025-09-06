import React, { createContext, useContext, useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a GlobalNotificationSystem');
  }
  return context;
};

const GlobalNotificationSystem = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (notification) => {
    const id = Date.now() + Math.random();
    const newNotification = {
      id,
      type: 'info',
      title: '',
      message: '',
      duration: 5000,
      persistent: false,
      actions: [],
      ...notification
    };

    setNotifications(prev => [...prev, newNotification]);

    // Auto-dismiss non-persistent notifications
    if (!newNotification?.persistent && newNotification?.duration > 0) {
      setTimeout(() => {
        removeNotification(id);
      }, newNotification?.duration);
    }

    return id;
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev?.filter(notification => notification?.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  // Simulate real-time notifications
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate random system notifications
      const randomEvents = [
        {
          type: 'success',
          title: 'Post Published',
          message: 'Your post has been successfully published to Facebook and Twitter.',
          icon: 'CheckCircle'
        },
        {
          type: 'warning',
          title: 'API Rate Limit',
          message: 'Instagram API approaching rate limit. Consider scheduling posts.',
          icon: 'AlertTriangle',
          persistent: true,
          actions: [
            { label: 'View Limits', action: () => console.log('View limits') }
          ]
        },
        {
          type: 'info',
          title: 'Scheduled Post',
          message: '3 posts scheduled for tomorrow morning.',
          icon: 'Calendar'
        }
      ];

      if (Math.random() > 0.7) { // 30% chance every 30 seconds
        const randomEvent = randomEvents?.[Math.floor(Math.random() * randomEvents?.length)];
        addNotification(randomEvent);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success': return 'CheckCircle';
      case 'error': return 'XCircle';
      case 'warning': return 'AlertTriangle';
      case 'info': return 'Info';
      default: return 'Bell';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'success': return 'text-success';
      case 'error': return 'text-error';
      case 'warning': return 'text-warning';
      case 'info': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const getNotificationBg = (type) => {
    switch (type) {
      case 'success': return 'bg-success/10 border-success/20';
      case 'error': return 'bg-error/10 border-error/20';
      case 'warning': return 'bg-warning/10 border-warning/20';
      case 'info': return 'bg-primary/10 border-primary/20';
      default: return 'bg-muted/10 border-border';
    }
  };

  const contextValue = {
    notifications,
    addNotification,
    removeNotification,
    clearAllNotifications
  };

  return (
    <NotificationContext.Provider value={contextValue}>
      {children}
      {/* Notification Container */}
      <div className="fixed top-20 right-6 z-1100 space-y-3 max-w-sm">
        {notifications?.map((notification) => (
          <div
            key={notification?.id}
            className={`p-4 rounded-lg border card-shadow animate-slide-down ${getNotificationBg(notification?.type)}`}
          >
            <div className="flex items-start space-x-3">
              <Icon 
                name={notification?.icon || getNotificationIcon(notification?.type)} 
                size={20} 
                className={getNotificationColor(notification?.type)} 
              />
              
              <div className="flex-1 min-w-0">
                {notification?.title && (
                  <h4 className="text-sm font-semibold text-foreground mb-1">
                    {notification?.title}
                  </h4>
                )}
                <p className="text-sm text-muted-foreground">
                  {notification?.message}
                </p>
                
                {notification?.actions && notification?.actions?.length > 0 && (
                  <div className="flex space-x-2 mt-3">
                    {notification?.actions?.map((action, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="xs"
                        onClick={() => {
                          action?.action();
                          if (!notification?.persistent) {
                            removeNotification(notification?.id);
                          }
                        }}
                      >
                        {action?.label}
                      </Button>
                    ))}
                  </div>
                )}
              </div>
              
              <Button
                variant="ghost"
                size="icon"
                className="w-6 h-6 text-muted-foreground hover:text-foreground"
                onClick={() => removeNotification(notification?.id)}
              >
                <Icon name="X" size={14} />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

export default GlobalNotificationSystem;