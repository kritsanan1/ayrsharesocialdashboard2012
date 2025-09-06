import socialMediaService from './socialMediaApi';

class MediaService {
  constructor() {
    this.uploadCache = new Map();
  }

  // Convert file to base64 for upload
  async fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve(reader.result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Upload media to Ayrshare
  async uploadMedia(file, fileName = null, description = null) {
    try {
      if (!socialMediaService.isReady()) {
        throw new Error('Social Media API not initialized');
      }

      // Convert file to base64
      const base64Data = await this.fileToBase64(file);
      
      // Prepare upload data
      const uploadData = {
        file: base64Data,
        fileName: fileName || file.name,
        ...(description && { description })
      };

      // Upload to Ayrshare
      const response = await socialMediaService.uploadMedia(uploadData);

      if (response.success) {
        // Create media object for our app
        const mediaItem = {
          id: Date.now().toString(),
          name: fileName || file.name,
          type: file.type,
          size: file.size,
          url: response.url,
          thumbnail: response.url, // Ayrshare provides the URL directly
          uploadDate: new Date().toISOString(),
          usageCount: 0,
          tags: [],
          dimensions: await this.getImageDimensions(file),
          folder: 'uploads',
          altText: description || ''
        };

        // Cache the uploaded media
        this.uploadCache.set(mediaItem.id, mediaItem);

        return {
          success: true,
          data: mediaItem
        };
      } else {
        throw new Error(response.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Media upload error:', error);
      return {
        success: false,
        error: error.message || 'Failed to upload media'
      };
    }
  }

  // Get image dimensions
  async getImageDimensions(file) {
    return new Promise((resolve) => {
      if (!file.type.startsWith('image/')) {
        resolve(null);
        return;
      }

      const img = new Image();
      const url = URL.createObjectURL(file);
      
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(`${img.width}x${img.height}`);
      };
      
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      
      img.src = url;
    });
  }

  // Get video duration (basic implementation)
  async getVideoDuration(file) {
    return new Promise((resolve) => {
      if (!file.type.startsWith('video/')) {
        resolve(null);
        return;
      }

      const video = document.createElement('video');
      const url = URL.createObjectURL(file);
      
      video.onloadedmetadata = () => {
        URL.revokeObjectURL(url);
        const duration = Math.floor(video.duration);
        const minutes = Math.floor(duration / 60);
        const seconds = duration % 60;
        resolve(`${minutes}:${seconds.toString().padStart(2, '0')}`);
      };
      
      video.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      
      video.src = url;
    });
  }

  // Get all uploaded media from Ayrshare
  async getMediaLibrary() {
    try {
      if (!socialMediaService.isReady()) {
        throw new Error('Social Media API not initialized');
      }

      const response = await socialMediaService.getMedia();

      if (response.success && response.data) {
        // Transform Ayrshare media data to our format
        const mediaItems = response.data.map(item => ({
          id: item.id || Date.now().toString(),
          name: item.fileName || 'Untitled',
          type: this.getFileTypeFromUrl(item.url),
          size: item.size || 0,
          url: item.url,
          thumbnail: item.url,
          uploadDate: item.createdAt || new Date().toISOString(),
          usageCount: item.usageCount || 0,
          tags: item.tags || [],
          dimensions: item.dimensions || null,
          folder: 'ayrshare',
          altText: item.description || ''
        }));

        return {
          success: true,
          data: mediaItems
        };
      } else {
        throw new Error(response.error || 'Failed to get media library');
      }
    } catch (error) {
      console.error('Get media library error:', error);
      return {
        success: false,
        error: error.message || 'Failed to get media library',
        data: []
      };
    }
  }

  // Get file type from URL
  getFileTypeFromUrl(url) {
    const extension = url.split('.').pop().toLowerCase();
    const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'];
    const videoExtensions = ['mp4', 'mov', 'avi', 'mkv', 'webm'];
    
    if (imageExtensions.includes(extension)) {
      return `image/${extension === 'jpg' ? 'jpeg' : extension}`;
    } else if (videoExtensions.includes(extension)) {
      return `video/${extension}`;
    } else {
      return 'application/octet-stream';
    }
  }

  // Verify media exists
  async verifyMedia(mediaUrl) {
    try {
      if (!socialMediaService.isReady()) {
        throw new Error('Social Media API not initialized');
      }

      const response = await socialMediaService.verifyMediaExists(mediaUrl);
      return response;
    } catch (error) {
      console.error('Verify media error:', error);
      return {
        success: false,
        error: error.message || 'Failed to verify media'
      };
    }
  }

  // Resize image for specific platform
  async resizeImage(imageUrl, platform, options = {}) {
    try {
      if (!socialMediaService.isReady()) {
        throw new Error('Social Media API not initialized');
      }

      const resizeOptions = {
        imageUrl,
        platform,
        ...options
      };

      const response = await socialMediaService.resizeImage(resizeOptions);
      return response;
    } catch (error) {
      console.error('Resize image error:', error);
      return {
        success: false,
        error: error.message || 'Failed to resize image'
      };
    }
  }

  // Get upload URL for large files
  async getUploadUrl(fileName, contentType) {
    try {
      if (!socialMediaService.isReady()) {
        throw new Error('Social Media API not initialized');
      }

      const response = await socialMediaService.getMediaUploadUrl(fileName, contentType);
      return response;
    } catch (error) {
      console.error('Get upload URL error:', error);
      return {
        success: false,
        error: error.message || 'Failed to get upload URL'
      };
    }
  }

  // Validate file for upload
  validateFile(file) {
    const errors = [];
    const maxSize = 100 * 1024 * 1024; // 100MB
    const allowedTypes = [
      'image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp',
      'video/mp4', 'video/mov', 'video/avi', 'video/mkv', 'video/webm'
    ];

    if (file.size > maxSize) {
      errors.push('File size exceeds 100MB limit');
    }

    if (!allowedTypes.includes(file.type)) {
      errors.push('File type not supported. Please use images (JPEG, PNG, GIF, WebP) or videos (MP4, MOV, AVI, MKV, WebM)');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Get cached uploads
  getCachedUploads() {
    return Array.from(this.uploadCache.values());
  }

  // Clear upload cache
  clearCache() {
    this.uploadCache.clear();
  }
}

// Create and export singleton instance
const mediaService = new MediaService();
export default mediaService;