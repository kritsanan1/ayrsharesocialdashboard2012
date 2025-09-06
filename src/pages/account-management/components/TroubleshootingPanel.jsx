import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TroubleshootingPanel = ({ diagnostics, onRunDiagnostics, onViewLogs, onReauthorize }) => {
  const [isRunningDiagnostics, setIsRunningDiagnostics] = useState(false);
  const [expandedLog, setExpandedLog] = useState(null);

  const handleRunDiagnostics = async () => {
    setIsRunningDiagnostics(true);
    await onRunDiagnostics();
    setIsRunningDiagnostics(false);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'error': return 'XCircle';
      case 'checking': return 'Loader';
      default: return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy': return 'text-success';
      case 'warning': return 'text-warning';
      case 'error': return 'text-error';
      case 'checking': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'healthy': return 'bg-success/10';
      case 'warning': return 'bg-warning/10';
      case 'error': return 'bg-error/10';
      case 'checking': return 'bg-primary/10';
      default: return 'bg-muted/10';
    }
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp)?.toLocaleString();
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'error': return 'text-error';
      case 'warning': return 'text-warning';
      case 'info': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 card-shadow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Wrench" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Troubleshooting & Diagnostics</h3>
            <p className="text-sm text-muted-foreground">Monitor system health and resolve connection issues</p>
          </div>
        </div>
        
        <Button
          variant="outline"
          onClick={handleRunDiagnostics}
          loading={isRunningDiagnostics}
          iconName="Play"
          iconPosition="left"
        >
          Run Diagnostics
        </Button>
      </div>
      <div className="space-y-6">
        {/* System Health Overview */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-foreground">System Health</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {diagnostics?.healthChecks?.map((check, index) => (
              <div key={index} className={`p-4 rounded-lg border ${getStatusBg(check?.status)}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{check?.name}</span>
                  <Icon 
                    name={getStatusIcon(check?.status)} 
                    size={16} 
                    className={`${getStatusColor(check?.status)} ${check?.status === 'checking' ? 'animate-spin' : ''}`} 
                  />
                </div>
                <p className="text-xs text-muted-foreground">{check?.description}</p>
                {check?.lastChecked && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Last checked: {formatTimestamp(check?.lastChecked)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Connection Diagnostics */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-foreground">Connection Diagnostics</h4>
          
          <div className="space-y-3">
            {diagnostics?.connectionTests?.map((test, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-md">
                <div className="flex items-center space-x-3">
                  <Icon name={test?.platform?.icon} size={20} className="text-muted-foreground" />
                  <div>
                    <span className="text-sm font-medium text-foreground">{test?.platform?.name}</span>
                    <p className="text-xs text-muted-foreground">{test?.testType}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className="text-xs text-muted-foreground">{test?.responseTime}ms</span>
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded ${getStatusBg(test?.status)}`}>
                    <Icon name={getStatusIcon(test?.status)} size={12} className={getStatusColor(test?.status)} />
                    <span className={`text-xs capitalize ${getStatusColor(test?.status)}`}>
                      {test?.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Error Logs */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-md font-medium text-foreground">Recent Error Logs</h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={onViewLogs}
              iconName="ExternalLink"
              iconPosition="left"
            >
              View All Logs
            </Button>
          </div>
          
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {diagnostics?.errorLogs?.map((log, index) => (
              <div key={index} className="border border-border rounded-md">
                <div 
                  className="flex items-center justify-between p-3 cursor-pointer hover:bg-muted/30"
                  onClick={() => setExpandedLog(expandedLog === index ? null : index)}
                >
                  <div className="flex items-center space-x-3">
                    <Icon 
                      name={log?.severity === 'error' ? 'XCircle' : log?.severity === 'warning' ? 'AlertTriangle' : 'Info'} 
                      size={16} 
                      className={getSeverityColor(log?.severity)} 
                    />
                    <div>
                      <span className="text-sm font-medium text-foreground">{log?.message}</span>
                      <p className="text-xs text-muted-foreground">{formatTimestamp(log?.timestamp)}</p>
                    </div>
                  </div>
                  
                  <Icon 
                    name={expandedLog === index ? 'ChevronUp' : 'ChevronDown'} 
                    size={16} 
                    className="text-muted-foreground" 
                  />
                </div>
                
                {expandedLog === index && (
                  <div className="px-3 pb-3 border-t border-border">
                    <div className="bg-muted/30 rounded-md p-3 mt-2">
                      <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-mono">
                        {log?.details}
                      </pre>
                    </div>
                    {log?.solution && (
                      <div className="mt-2 p-3 bg-primary/10 rounded-md">
                        <p className="text-xs text-primary font-medium mb-1">Suggested Solution:</p>
                        <p className="text-xs text-foreground">{log?.solution}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-foreground">Quick Actions</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h5 className="text-sm font-medium text-foreground">Platform Authorization</h5>
              <div className="space-y-2">
                {['Facebook', 'Twitter', 'Instagram', 'LinkedIn']?.map((platform) => (
                  <Button
                    key={platform}
                    variant="outline"
                    size="sm"
                    onClick={() => onReauthorize(platform?.toLowerCase())}
                    iconName="RefreshCw"
                    iconPosition="left"
                    className="w-full justify-start"
                  >
                    Reauthorize {platform}
                  </Button>
                ))}
              </div>
            </div>
            
            <div className="space-y-3">
              <h5 className="text-sm font-medium text-foreground">System Actions</h5>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="RotateCcw"
                  iconPosition="left"
                  className="w-full justify-start"
                >
                  Clear Cache
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="RefreshCw"
                  iconPosition="left"
                  className="w-full justify-start"
                >
                  Refresh Connections
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Download"
                  iconPosition="left"
                  className="w-full justify-start"
                >
                  Download Diagnostics
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="HelpCircle"
                  iconPosition="left"
                  className="w-full justify-start"
                >
                  Contact Support
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TroubleshootingPanel;