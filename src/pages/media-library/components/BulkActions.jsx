import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const BulkActions = ({ selectedItems, onBulkAction, onClearSelection }) => {
  const [showBulkPanel, setShowBulkPanel] = useState(false);
  const [bulkOperation, setBulkOperation] = useState('');
  const [bulkTags, setBulkTags] = useState('');
  const [bulkFolder, setBulkFolder] = useState('');

  const bulkOperationOptions = [
    { value: '', label: 'Select Action' },
    { value: 'move', label: 'Move to Folder' },
    { value: 'tag', label: 'Add Tags' },
    { value: 'download', label: 'Download All' },
    { value: 'delete', label: 'Delete Selected' }
  ];

  const folderOptions = [
    { value: 'campaigns', label: 'Campaigns' },
    { value: 'products', label: 'Products' },
    { value: 'events', label: 'Events' },
    { value: 'stock', label: 'Stock Photos' },
    { value: 'logos', label: 'Logos & Branding' },
    { value: 'archive', label: 'Archive' }
  ];

  const handleBulkAction = () => {
    if (!bulkOperation) return;

    const actionData = {
      operation: bulkOperation,
      items: selectedItems,
      ...(bulkOperation === 'move' && { folder: bulkFolder }),
      ...(bulkOperation === 'tag' && { tags: bulkTags?.split(',')?.map(tag => tag?.trim()) })
    };

    onBulkAction(actionData);
    setShowBulkPanel(false);
    setBulkOperation('');
    setBulkTags('');
    setBulkFolder('');
  };

  if (selectedItems?.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-1100">
      <div className="bg-card border border-border rounded-lg shadow-lg p-4 min-w-96">
        {!showBulkPanel ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-primary-foreground">
                  {selectedItems?.length}
                </span>
              </div>
              <span className="text-sm text-foreground">
                {selectedItems?.length} item{selectedItems?.length !== 1 ? 's' : ''} selected
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowBulkPanel(true)}
                iconName="Settings"
                iconPosition="left"
              >
                Actions
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearSelection}
                iconName="X"
                iconPosition="left"
              >
                Clear
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-foreground">Bulk Actions</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowBulkPanel(false)}
                className="w-6 h-6"
              >
                <Icon name="X" size={14} />
              </Button>
            </div>

            <Select
              label="Action"
              options={bulkOperationOptions}
              value={bulkOperation}
              onChange={setBulkOperation}
            />

            {bulkOperation === 'move' && (
              <Select
                label="Destination Folder"
                options={folderOptions}
                value={bulkFolder}
                onChange={setBulkFolder}
                placeholder="Select folder"
              />
            )}

            {bulkOperation === 'tag' && (
              <Input
                label="Tags to Add"
                value={bulkTags}
                onChange={(e) => setBulkTags(e?.target?.value)}
                placeholder="tag1, tag2, tag3"
                description="Comma-separated tags"
              />
            )}

            {bulkOperation === 'delete' && (
              <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="AlertTriangle" size={16} className="text-error" />
                  <span className="text-sm font-medium text-error">Warning</span>
                </div>
                <p className="text-sm text-error/80">
                  This action cannot be undone. {selectedItems?.length} item{selectedItems?.length !== 1 ? 's' : ''} will be permanently deleted.
                </p>
              </div>
            )}

            <div className="flex items-center justify-end space-x-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowBulkPanel(false)}
              >
                Cancel
              </Button>
              <Button
                variant={bulkOperation === 'delete' ? 'destructive' : 'default'}
                size="sm"
                onClick={handleBulkAction}
                disabled={!bulkOperation || (bulkOperation === 'move' && !bulkFolder)}
              >
                {bulkOperation === 'delete' ? 'Delete' : 'Apply'}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BulkActions;