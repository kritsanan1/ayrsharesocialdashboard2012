import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const FolderManager = ({ folders, currentFolder, onFolderChange, onCreateFolder, onDeleteFolder }) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [expandedFolders, setExpandedFolders] = useState(new Set(['root']));

  const handleCreateFolder = () => {
    if (newFolderName?.trim()) {
      onCreateFolder({
        id: `folder-${Date.now()}`,
        name: newFolderName?.trim(),
        parent: currentFolder,
        itemCount: 0,
        createdAt: new Date()?.toISOString()
      });
      setNewFolderName('');
      setShowCreateForm(false);
    }
  };

  const toggleFolder = (folderId) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded?.has(folderId)) {
      newExpanded?.delete(folderId);
    } else {
      newExpanded?.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  const getFolderIcon = (folder) => {
    if (folder?.id === 'all') return 'FolderOpen';
    if (folder?.id === 'recent') return 'Clock';
    if (folder?.id === 'favorites') return 'Star';
    if (folder?.id === 'trash') return 'Trash2';
    return expandedFolders?.has(folder?.id) ? 'FolderOpen' : 'Folder';
  };

  const renderFolder = (folder, level = 0) => {
    const hasChildren = folders?.some(f => f?.parent === folder?.id);
    const isExpanded = expandedFolders?.has(folder?.id);
    const isActive = currentFolder === folder?.id;

    return (
      <div key={folder?.id}>
        <div
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg cursor-pointer transition-smooth ${
            isActive 
              ? 'bg-primary/10 text-primary' :'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
          }`}
          style={{ paddingLeft: `${12 + level * 16}px` }}
          onClick={() => onFolderChange(folder?.id)}
        >
          {hasChildren && (
            <button
              onClick={(e) => {
                e?.stopPropagation();
                toggleFolder(folder?.id);
              }}
              className="w-4 h-4 flex items-center justify-center hover:bg-muted rounded"
            >
              <Icon 
                name={isExpanded ? 'ChevronDown' : 'ChevronRight'} 
                size={12} 
              />
            </button>
          )}
          {!hasChildren && <div className="w-4" />}
          
          <Icon 
            name={getFolderIcon(folder)} 
            size={16} 
            className={isActive ? 'text-primary' : 'text-muted-foreground'} 
          />
          
          <span className="flex-1 text-sm font-medium truncate">
            {folder?.name}
          </span>
          
          {folder?.itemCount !== undefined && (
            <span className="text-xs text-muted-foreground">
              {folder?.itemCount}
            </span>
          )}
          
          {folder?.id !== 'all' && folder?.id !== 'recent' && folder?.id !== 'favorites' && folder?.id !== 'trash' && (
            <button
              onClick={(e) => {
                e?.stopPropagation();
                onDeleteFolder(folder?.id);
              }}
              className="opacity-0 group-hover:opacity-100 w-4 h-4 flex items-center justify-center hover:text-error transition-all"
            >
              <Icon name="X" size={12} />
            </button>
          )}
        </div>
        {hasChildren && isExpanded && (
          <div>
            {folders?.filter(f => f?.parent === folder?.id)?.map(childFolder => renderFolder(childFolder, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-64 bg-card border-r border-border h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Folders</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowCreateForm(true)}
            className="w-6 h-6"
          >
            <Icon name="Plus" size={14} />
          </Button>
        </div>

        {showCreateForm && (
          <div className="space-y-2">
            <Input
              type="text"
              placeholder="Folder name"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e?.target?.value)}
              onKeyPress={(e) => e?.key === 'Enter' && handleCreateFolder()}
              className="text-sm"
            />
            <div className="flex space-x-2">
              <Button
                variant="default"
                size="xs"
                onClick={handleCreateFolder}
                disabled={!newFolderName?.trim()}
              >
                Create
              </Button>
              <Button
                variant="outline"
                size="xs"
                onClick={() => {
                  setShowCreateForm(false);
                  setNewFolderName('');
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Folder Tree */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1 group">
        {folders?.filter(folder => !folder?.parent || folder?.parent === 'root')?.map(folder => renderFolder(folder))}
      </div>
      {/* Storage Info */}
      <div className="p-4 border-t border-border">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Storage Used</span>
            <span className="text-foreground">2.4 GB / 10 GB</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: '24%' }} />
          </div>
          <Button
            variant="outline"
            size="xs"
            className="w-full"
            iconName="Zap"
            iconPosition="left"
          >
            Upgrade Storage
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FolderManager;