import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'SSL Encrypted',
      description: '256-bit encryption',
      status: 'active'
    },
    {
      icon: 'Lock',
      title: 'OAuth 2.0',
      description: 'Secure authentication',
      status: 'active'
    },
    {
      icon: 'Eye',
      title: 'Privacy Protected',
      description: 'GDPR compliant',
      status: 'active'
    },
    {
      icon: 'Server',
      title: 'API Rate Limited',
      description: 'Prevents abuse',
      status: 'active'
    }
  ];

  const trustSignals = [
    {
      icon: 'CheckCircle',
      text: 'SOC 2 Type II Certified',
      color: 'text-success'
    },
    {
      icon: 'Globe',
      text: 'Used by 50,000+ developers',
      color: 'text-primary'
    },
    {
      icon: 'Clock',
      text: '99.9% uptime guarantee',
      color: 'text-warning'
    }
  ];

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      {/* Security Features Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {securityFeatures?.map((feature, index) => (
          <div 
            key={index}
            className="bg-card border border-border rounded-lg p-3 text-center"
          >
            <div className="flex justify-center mb-2">
              <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center">
                <Icon name={feature?.icon} size={16} className="text-success" />
              </div>
            </div>
            <h4 className="text-xs font-medium text-foreground mb-1">{feature?.title}</h4>
            <p className="text-xs text-muted-foreground">{feature?.description}</p>
          </div>
        ))}
      </div>
      {/* Trust Signals */}
      <div className="bg-muted/20 border border-border rounded-lg p-4">
        <div className="flex items-center justify-center mb-3">
          <Icon name="Award" size={20} className="text-primary mr-2" />
          <span className="text-sm font-medium text-foreground">Trusted Platform</span>
        </div>
        
        <div className="space-y-2">
          {trustSignals?.map((signal, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Icon name={signal?.icon} size={14} className={signal?.color} />
              <span className="text-xs text-muted-foreground">{signal?.text}</span>
            </div>
          ))}
        </div>
      </div>
      {/* API Documentation Link */}
      <div className="mt-4 text-center">
        <a 
          href="#" 
          className="inline-flex items-center space-x-2 text-sm text-primary hover:text-primary/80 transition-smooth"
        >
          <Icon name="ExternalLink" size={16} />
          <span>View API Documentation</span>
        </a>
      </div>
    </div>
  );
};

export default SecurityBadges;