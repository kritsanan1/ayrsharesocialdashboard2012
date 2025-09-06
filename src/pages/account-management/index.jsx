import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import PlatformCard from './components/PlatformCard';
import ApiConfigurationPanel from './components/ApiConfigurationPanel';
import AdvancedSettings from './components/AdvancedSettings';
import TroubleshootingPanel from './components/TroubleshootingPanel';

const AccountManagement = () => {
  const [activeTab, setActiveTab] = useState('platforms');
  const [platforms, setPlatforms] = useState([]);
  const [apiConfig, setApiConfig] = useState({});
  const [settings, setSettings] = useState({});
  const [diagnostics, setDiagnostics] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAccountData();
  }, []);

  const loadAccountData = async () => {
    setIsLoading(true);
    
    // Mock data for platforms
    const mockPlatforms = [
      {
        id: 'facebook',
        name: 'Facebook',
        icon: 'Facebook',
        username: 'ayrshare_official',
        status: 'connected',
        followers: 15420,
        posts: 342,
        lastSync: new Date(Date.now() - 300000),
        permissions: ['publish', 'read', 'insights'],
        errorMessage: null
      },
      {
        id: 'twitter',
        name: 'Twitter',
        icon: 'Twitter',
        username: 'ayrshare',
        status: 'connected',
        followers: 8750,
        posts: 1205,
        lastSync: new Date(Date.now() - 180000),
        permissions: ['tweet', 'read', 'dm'],
        errorMessage: null
      },
      {
        id: 'instagram',
        name: 'Instagram',
        icon: 'Instagram',
        username: 'ayrshare_social',
        status: 'connected',
        followers: 23100,
        posts: 156,
        lastSync: new Date(Date.now() - 600000),
        permissions: ['publish', 'read'],
        errorMessage: null
      },
      {
        id: 'linkedin',
        name: 'LinkedIn',
        icon: 'Linkedin',
        username: 'ayrshare-company',
        status: 'connected',
        followers: 5680,
        posts: 89,
        lastSync: new Date(Date.now() - 900000),
        permissions: ['publish', 'read'],
        errorMessage: null
      },
      {
        id: 'youtube',
        name: 'YouTube',
        icon: 'Youtube',
        username: 'AyrshareChannel',
        status: 'connected',
        followers: 12300,
        posts: 45,
        lastSync: new Date(Date.now() - 1200000),
        permissions: ['upload', 'read'],
        errorMessage: null
      },
      {
        id: 'tiktok',
        name: 'TikTok',
        icon: 'Music',
        username: 'ayrshare_tiktok',
        status: 'warning',
        followers: 34500,
        posts: 78,
        lastSync: new Date(Date.now() - 3600000),
        permissions: ['publish'],
        errorMessage: 'Token expires in 2 days'
      },
      {
        id: 'pinterest',
        name: 'Pinterest',
        icon: 'Image',
        username: 'ayrshare_pins',
        status: 'error',
        followers: 0,
        posts: 0,
        lastSync: null,
        permissions: [],
        errorMessage: 'Authentication failed. Please reconnect your account.'
      },
      {
        id: 'snapchat',
        name: 'Snapchat',
        icon: 'Camera',
        username: 'ayrshare_snap',
        status: 'connected',
        followers: 2100,
        posts: 234,
        lastSync: new Date(Date.now() - 450000),
        permissions: ['publish'],
        errorMessage: null
      },
      {
        id: 'reddit',
        name: 'Reddit',
        icon: 'MessageCircle',
        username: 'u/ayrshare',
        status: 'connected',
        followers: 890,
        posts: 67,
        lastSync: new Date(Date.now() - 720000),
        permissions: ['submit', 'read'],
        errorMessage: null
      },
      {
        id: 'discord',
        name: 'Discord',
        icon: 'MessageSquare',
        username: 'Ayrshare Bot',
        status: 'disconnected',
        followers: 0,
        posts: 0,
        lastSync: null,
        permissions: [],
        errorMessage: null
      },
      {
        id: 'telegram',
        name: 'Telegram',
        icon: 'Send',
        username: '@ayrshare_channel',
        status: 'connected',
        followers: 1450,
        posts: 123,
        lastSync: new Date(Date.now() - 240000),
        permissions: ['send', 'read'],
        errorMessage: null
      },
      {
        id: 'whatsapp',
        name: 'WhatsApp Business',
        icon: 'MessageCircle',
        username: 'Ayrshare Business',
        status: 'warning',
        followers: 0,
        posts: 45,
        lastSync: new Date(Date.now() - 1800000),
        permissions: ['send'],
        errorMessage: 'Rate limit approaching'
      },
      {
        id: 'mastodon',
        name: 'Mastodon',
        icon: 'Globe',
        username: '@ayrshare@mastodon.social',
        status: 'connected',
        followers: 567,
        posts: 89,
        lastSync: new Date(Date.now() - 360000),
        permissions: ['publish', 'read'],
        errorMessage: null
      }
    ];

    // Mock API configuration
    const mockApiConfig = {
      apiKey: 'ayr_sk_1234567890abcdef1234567890abcdef12345678',
      apiKeyStatus: 'active',
      profileKey: 'ayr_pk_abcdef1234567890abcdef1234567890abcdef12',
      rateLimits: {
        hourly: { used: 245, limit: 1000 },
        daily: { used: 3420, limit: 10000 }
      },
      webhookUrl: 'https://api.yourapp.com/webhooks/ayrshare',
      webhookSecret: 'whsec_1234567890abcdef',
      webhookStatus: 'active'
    };

    // Mock advanced settings
    const mockSettings = {
      timezone: 'America/New_York',
      autoDetectTimezone: true,
      compression: 'gzip',
      notifications: {
        webhooks: true,
        rateLimits: true,
        connectionStatus: true,
        scheduledPosts: false
      },
      performance: {
        timeout: 30,
        retryAttempts: 3,
        enableCaching: true,
        batchRequests: true
      },
      dataManagement: {
        logRetention: 30,
        autoBackup: true
      }
    };

    // Mock diagnostics data
    const mockDiagnostics = {
      healthChecks: [
        {
          name: 'API Connectivity',
          status: 'healthy',
          description: 'Connection to Ayrshare API',
          lastChecked: new Date(Date.now() - 120000)
        },
        {
          name: 'OAuth Services',
          status: 'healthy',
          description: 'Platform authentication services',
          lastChecked: new Date(Date.now() - 180000)
        },
        {
          name: 'Webhook Endpoint',
          status: 'warning',
          description: 'Webhook delivery status',
          lastChecked: new Date(Date.now() - 300000)
        },
        {
          name: 'Rate Limiting',
          status: 'healthy',
          description: 'API usage within limits',
          lastChecked: new Date(Date.now() - 60000)
        },
        {
          name: 'Media Storage',
          status: 'healthy',
          description: 'File upload and storage',
          lastChecked: new Date(Date.now() - 240000)
        },
        {
          name: 'Scheduled Posts',
          status: 'healthy',
          description: 'Post scheduling service',
          lastChecked: new Date(Date.now() - 90000)
        }
      ],
      connectionTests: [
        {
          platform: { name: 'Facebook', icon: 'Facebook' },
          testType: 'OAuth Token Validation',
          status: 'healthy',
          responseTime: 245
        },
        {
          platform: { name: 'Twitter', icon: 'Twitter' },
          testType: 'API Endpoint Test',
          status: 'healthy',
          responseTime: 189
        },
        {
          platform: { name: 'Instagram', icon: 'Instagram' },
          testType: 'Media Upload Test',
          status: 'healthy',
          responseTime: 567
        },
        {
          platform: { name: 'Pinterest', icon: 'Image' },
          testType: 'Authentication Check',
          status: 'error',
          responseTime: 0
        }
      ],
      errorLogs: [
        {
          timestamp: new Date(Date.now() - 1800000),
          severity: 'error',
          message: 'Pinterest OAuth token expired',
          details: `Error: OAuth token has expired and needs to be refreshed.\nPlatform: Pinterest\nUser: ayrshare_pins\nToken expires: 2025-01-05 14:29:56\nLast successful request: 2025-01-03 10:15:23`,
          solution: 'Click the "Reconnect" button for Pinterest to refresh your OAuth token.'
        },
        {
          timestamp: new Date(Date.now() - 3600000),
          severity: 'warning',
          message: 'TikTok token expiring soon',
          details: `Warning: OAuth token will expire in 2 days.\nPlatform: TikTok\nUser: ayrshare_tiktok\nToken expires: 2025-01-08 14:29:56\nRecommended action: Refresh token before expiration`,
          solution: 'Refresh your TikTok connection to extend the token validity.'
        },
        {
          timestamp: new Date(Date.now() - 7200000),
          severity: 'warning',
          message: 'WhatsApp rate limit approaching',
          details: `Warning: WhatsApp Business API rate limit at 85%.\nCurrent usage: 850/1000 requests per hour\nRecommended action: Reduce posting frequency or upgrade plan`,
          solution: 'Consider spacing out your WhatsApp posts or upgrading to a higher tier plan.'
        },
        {
          timestamp: new Date(Date.now() - 10800000),
          severity: 'info',
          message: 'Webhook delivery delayed',
          details: `Info: Webhook delivery experienced delays.\nEndpoint: https://api.yourapp.com/webhooks/ayrshare\nDelay: 15 seconds\nStatus: Resolved automatically`,
          solution: 'No action required. System automatically resolved the delay.'
        }
      ]
    };

    // Simulate API delay
    setTimeout(() => {
      setPlatforms(mockPlatforms);
      setApiConfig(mockApiConfig);
      setSettings(mockSettings);
      setDiagnostics(mockDiagnostics);
      setIsLoading(false);
    }, 1000);
  };

  const handleToggleConnection = async (platformId) => {
    const platform = platforms?.find(p => p?.id === platformId);
    if (!platform) return;

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setPlatforms(prev => prev?.map(p => 
      p?.id === platformId 
        ? { 
            ...p, 
            status: p?.status === 'connected' ? 'disconnected' : 'connected',
            lastSync: p?.status === 'disconnected' ? new Date() : p?.lastSync
          }
        : p
    ));
  };

  const handleReconnect = async (platformId) => {
    // Simulate OAuth flow
    window.open(`https://oauth.ayrshare.com/${platformId}`, '_blank', 'width=600,height=700');
    
    // Simulate successful reconnection after a delay
    setTimeout(() => {
      setPlatforms(prev => prev?.map(p => 
        p?.id === platformId 
          ? { 
              ...p, 
              status: 'connected',
              lastSync: new Date(),
              errorMessage: null
            }
          : p
      ));
    }, 3000);
  };

  const handlePlatformSettings = (platformId) => {
    console.log(`Opening settings for platform: ${platformId}`);
    // In a real app, this would open a settings modal or navigate to settings page
  };

  const handleUpdateApiConfig = (newConfig) => {
    setApiConfig(newConfig);
    console.log('API configuration updated:', newConfig);
  };

  const handleUpdateSettings = (newSettings) => {
    setSettings(newSettings);
    console.log('Advanced settings updated:', newSettings);
  };

  const handleRunDiagnostics = async () => {
    // Simulate running diagnostics
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Update diagnostics with fresh data
    setDiagnostics(prev => ({
      ...prev,
      healthChecks: prev?.healthChecks?.map(check => ({
        ...check,
        lastChecked: new Date(),
        status: Math.random() > 0.8 ? 'warning' : 'healthy'
      }))
    }));
  };

  const handleViewLogs = () => {
    console.log('Opening detailed logs view');
  };

  const handleReauthorize = (platform) => {
    console.log(`Reauthorizing ${platform}`);
    handleReconnect(platform);
  };

  const handleAddNewAccount = () => {
    console.log('Adding new social media account');
  };

  const handleBulkReconnect = async () => {
    const disconnectedPlatforms = platforms?.filter(p => p?.status === 'error' || p?.status === 'disconnected');
    
    for (const platform of disconnectedPlatforms) {
      await handleReconnect(platform?.id);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Delay between reconnections
    }
  };

  const handleExportSettings = () => {
    const exportData = {
      platforms: platforms?.map(p => ({ id: p?.id, name: p?.name, status: p?.status })),
      apiConfig,
      settings,
      exportDate: new Date()?.toISOString()
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ayrshare-settings-${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: 'platforms', label: 'Connected Platforms', icon: 'Link' },
    { id: 'api', label: 'API Configuration', icon: 'Key' },
    { id: 'settings', label: 'Advanced Settings', icon: 'Settings' },
    { id: 'diagnostics', label: 'Troubleshooting', icon: 'Wrench' }
  ];

  const connectedCount = platforms?.filter(p => p?.status === 'connected')?.length;
  const errorCount = platforms?.filter(p => p?.status === 'error')?.length;
  const warningCount = platforms?.filter(p => p?.status === 'warning')?.length;

  if (isLoading) {
    return (
      <>
        <Helmet>
          <title>Account Management - Ayrshare Social Dashboard</title>
          <meta name="description" content="Manage your social media connections, API settings, and platform configurations" />
        </Helmet>
        <div className="min-h-screen bg-background">
          <Header />
          <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-muted-foreground">Loading account settings...</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Account Management - Ayrshare Social Dashboard</title>
        <meta name="description" content="Manage your social media connections, API settings, and platform configurations" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Account Management</h1>
                <p className="text-muted-foreground mt-2">
                  Configure social media connections and manage platform settings
                </p>
              </div>
              
              <div className="flex items-center space-x-3 mt-4 sm:mt-0">
                <Button
                  variant="outline"
                  onClick={handleBulkReconnect}
                  iconName="RefreshCw"
                  iconPosition="left"
                >
                  Bulk Reconnect
                </Button>
                <Button
                  variant="outline"
                  onClick={handleExportSettings}
                  iconName="Download"
                  iconPosition="left"
                >
                  Export Settings
                </Button>
                <Button
                  variant="default"
                  onClick={handleAddNewAccount}
                  iconName="Plus"
                  iconPosition="left"
                >
                  Add Account
                </Button>
              </div>
            </div>

            {/* Status Overview */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Icon name="CheckCircle" size={16} className="text-success" />
                  <span className="text-sm text-muted-foreground">Connected</span>
                </div>
                <p className="text-2xl font-bold text-foreground mt-1">{connectedCount}</p>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Icon name="AlertTriangle" size={16} className="text-warning" />
                  <span className="text-sm text-muted-foreground">Warnings</span>
                </div>
                <p className="text-2xl font-bold text-foreground mt-1">{warningCount}</p>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Icon name="XCircle" size={16} className="text-error" />
                  <span className="text-sm text-muted-foreground">Errors</span>
                </div>
                <p className="text-2xl font-bold text-foreground mt-1">{errorCount}</p>
              </div>
              
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Icon name="Globe" size={16} className="text-primary" />
                  <span className="text-sm text-muted-foreground">Total</span>
                </div>
                <p className="text-2xl font-bold text-foreground mt-1">{platforms?.length}</p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-border mb-8">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-smooth ${
                    activeTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="space-y-8">
            {activeTab === 'platforms' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {platforms?.map((platform) => (
                  <PlatformCard
                    key={platform?.id}
                    platform={platform}
                    onToggleConnection={handleToggleConnection}
                    onReconnect={handleReconnect}
                    onSettings={handlePlatformSettings}
                  />
                ))}
              </div>
            )}

            {activeTab === 'api' && (
              <ApiConfigurationPanel
                apiConfig={apiConfig}
                onUpdateConfig={handleUpdateApiConfig}
              />
            )}

            {activeTab === 'settings' && (
              <AdvancedSettings
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
              />
            )}

            {activeTab === 'diagnostics' && (
              <TroubleshootingPanel
                diagnostics={diagnostics}
                onRunDiagnostics={handleRunDiagnostics}
                onViewLogs={handleViewLogs}
                onReauthorize={handleReauthorize}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AccountManagement;