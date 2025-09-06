import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import ConnectedAccountCard from './ConnectedAccountCard';

const ConnectedAccounts = ({ accounts, onReconnect, onDisconnect, onViewProfile, onAddAccount }) => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('platform');

  const filteredAccounts = accounts?.filter(account => {
      if (filterStatus === 'all') return true;
      return account?.status === filterStatus;
    })?.sort((a, b) => {
      switch (sortBy) {
        case 'followers':
          return b?.followers - a?.followers;
        case 'status':
          return a?.status?.localeCompare(b?.status);
        default:
          return a?.platform?.localeCompare(b?.platform);
      }
    });

  const getStatusCounts = () => {
    return accounts?.reduce((acc, account) => {
      acc[account.status] = (acc?.[account?.status] || 0) + 1;
      return acc;
    }, {});
  };

  const statusCounts = getStatusCounts();
  const connectedCount = statusCounts?.connected || 0;
  const totalCount = accounts?.length;

  return (
    <div className="bg-card border border-border rounded-lg card-shadow">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Connected Accounts</h2>
            <p className="text-sm text-muted-foreground">
              {connectedCount} of {totalCount} platforms connected
            </p>
          </div>
          <Button
            variant="default"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            onClick={onAddAccount}
          >
            Add Account
          </Button>
        </div>
        
        {/* Connection Status Overview */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-1 bg-muted/20 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-success transition-all duration-300"
              style={{ width: `${(connectedCount / totalCount) * 100}%` }}
            ></div>
          </div>
          <span className="text-sm text-muted-foreground">
            {Math.round((connectedCount / totalCount) * 100)}%
          </span>
        </div>
        
        {/* Filter Controls */}
        <div className="flex items-center space-x-2">
          <div className="flex bg-muted/30 rounded-lg p-1">
            <Button
              variant={filterStatus === 'all' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setFilterStatus('all')}
            >
              All ({totalCount})
            </Button>
            <Button
              variant={filterStatus === 'connected' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setFilterStatus('connected')}
            >
              Connected ({connectedCount})
            </Button>
            <Button
              variant={filterStatus === 'error' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setFilterStatus('error')}
            >
              Issues ({statusCounts?.error || 0})
            </Button>
          </div>
          
          <div className="flex bg-muted/30 rounded-lg p-1">
            <Button
              variant={sortBy === 'platform' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setSortBy('platform')}
            >
              Platform
            </Button>
            <Button
              variant={sortBy === 'followers' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setSortBy('followers')}
            >
              Followers
            </Button>
            <Button
              variant={sortBy === 'status' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setSortBy('status')}
            >
              Status
            </Button>
          </div>
        </div>
      </div>
      <div className="p-6">
        {filteredAccounts?.length === 0 ? (
          <div className="text-center py-12">
            <Icon name="Link" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">
              {filterStatus === 'all' ? 'No accounts connected' : `No ${filterStatus} accounts`}
            </h3>
            <p className="text-muted-foreground mb-4">
              Connect your social media accounts to start managing your content.
            </p>
            <Button
              variant="default"
              iconName="Plus"
              iconPosition="left"
              onClick={onAddAccount}
            >
              Connect Account
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
            {filteredAccounts?.map((account) => (
              <ConnectedAccountCard
                key={account?.id}
                account={account}
                onReconnect={onReconnect}
                onDisconnect={onDisconnect}
                onViewProfile={onViewProfile}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ConnectedAccounts;