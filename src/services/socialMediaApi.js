import SocialMediaAPI from 'social-media-api';

class SocialMediaService {
  constructor() {
    this.apiKey = import.meta.env.VITE_AYRSHARE_API_KEY;
    this.client = null;
    this.isInitialized = false;
    
    if (this.apiKey && this.apiKey !== 'your-ayrshare-api-key-here') {
      this.initializeClient();
    }
  }

  initializeClient() {
    try {
      this.client = new SocialMediaAPI(this.apiKey);
      this.isInitialized = true;
      console.log('Social Media API client initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Social Media API client:', error);
      this.isInitialized = false;
    }
  }

  isReady() {
    return this.isInitialized && this.client;
  }

  // Post Management
  async createPost(postData) {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    // Validate post data before sending
    const validation = this.validatePostData(postData);
    if (!validation.isValid) {
      return {
        success: false,
        error: validation.errors.join('; '),
        data: null
      };
    }

    try {
      const payload = {
        post: postData.content,
        platforms: postData.platforms,
        ...(postData.mediaUrls && postData.mediaUrls.length > 0 && {
          mediaUrls: postData.mediaUrls
        }),
        ...(postData.scheduleDate && {
          scheduleDate: postData.scheduleDate
        }),
        shortenLinks: postData.shortenLinks !== false
      };

      const response = await this.client.post(payload);
      return {
        success: true,
        data: response,
        id: response.id
      };
    } catch (error) {
      console.error('Error creating post:', error);
      return {
        success: false,
        error: error.message || 'Failed to create post',
        data: null
      };
    }
  }

  async deletePost(postId, bulkIds = null) {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    try {
      const payload = bulkIds 
        ? { bulk: bulkIds }
        : { id: postId };

      const response = await this.client.delete(payload);
      return {
        success: true,
        data: response
      };
    } catch (error) {
      console.error('Error deleting post:', error);
      return {
        success: false,
        error: error.message || 'Failed to delete post',
        data: null
      };
    }
  }

  async getPost(postId) {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    try {
      const response = await this.client.getPost({ id: postId });
      return {
        success: true,
        data: response
      };
    } catch (error) {
      console.error('Error getting post:', error);
      return {
        success: false,
        error: error.message || 'Failed to get post',
        data: null
      };
    }
  }

  async retryPost(postId) {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    try {
      const response = await this.client.retryPost({ id: postId });
      return {
        success: true,
        data: response
      };
    } catch (error) {
      console.error('Error retrying post:', error);
      return {
        success: false,
        error: error.message || 'Failed to retry post',
        data: null
      };
    }
  }

  // History and Analytics
  async getHistory(options = {}) {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    try {
      const response = await this.client.history(options);
      return {
        success: true,
        data: response
      };
    } catch (error) {
      console.error('Error getting history:', error);
      return {
        success: false,
        error: error.message || 'Failed to get history',
        data: null
      };
    }
  }

  async getHistoryById(postId) {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    try {
      const response = await this.client.history({ id: postId });
      return {
        success: true,
        data: response
      };
    } catch (error) {
      console.error('Error getting history by ID:', error);
      return {
        success: false,
        error: error.message || 'Failed to get history by ID',
        data: null
      };
    }
  }

  async getHistoryByPlatform(platform) {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    try {
      const response = await this.client.history({ platform });
      return {
        success: true,
        data: response
      };
    } catch (error) {
      console.error('Error getting history by platform:', error);
      return {
        success: false,
        error: error.message || 'Failed to get history by platform',
        data: null
      };
    }
  }

  // Media Management
  async uploadMedia(mediaData) {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    try {
      const payload = {
        file: mediaData.file,
        ...(mediaData.fileName && { fileName: mediaData.fileName }),
        ...(mediaData.description && { description: mediaData.description })
      };

      const response = await this.client.upload(payload);
      return {
        success: true,
        data: response,
        url: response.url
      };
    } catch (error) {
      console.error('Error uploading media:', error);
      return {
        success: false,
        error: error.message || 'Failed to upload media',
        data: null
      };
    }
  }

  async getMedia() {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    try {
      const response = await this.client.media();
      return {
        success: true,
        data: response
      };
    } catch (error) {
      console.error('Error getting media:', error);
      return {
        success: false,
        error: error.message || 'Failed to get media',
        data: null
      };
    }
  }

  async getMediaUploadUrl(fileName, contentType) {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    try {
      const response = await this.client.mediaUploadUrl({
        fileName,
        contentType
      });
      return {
        success: true,
        data: response
      };
    } catch (error) {
      console.error('Error getting media upload URL:', error);
      return {
        success: false,
        error: error.message || 'Failed to get media upload URL',
        data: null
      };
    }
  }

  async verifyMediaExists(mediaUrl) {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    try {
      const response = await this.client.verifyMediaExists({ mediaUrl });
      return {
        success: true,
        data: response
      };
    } catch (error) {
      console.error('Error verifying media:', error);
      return {
        success: false,
        error: error.message || 'Failed to verify media',
        data: null
      };
    }
  }

  async resizeImage(options) {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    try {
      const response = await this.client.resizeImage(options);
      return {
        success: true,
        data: response
      };
    } catch (error) {
      console.error('Error resizing image:', error);
      return {
        success: false,
        error: error.message || 'Failed to resize image',
        data: null
      };
    }
  }

  // User and Account Management
  async getUser() {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    try {
      const response = await this.client.user();
      return {
        success: true,
        data: response
      };
    } catch (error) {
      console.error('Error getting user info:', error);
      return {
        success: false,
        error: error.message || 'Failed to get user info',
        data: null
      };
    }
  }

  // Analytics
  async getAnalytics(postId, platforms = []) {
    if (!this.isReady()) {
      throw new Error('Social Media API not initialized. Please check your API key.');
    }

    try {
      const response = await this.client.analyticsPost({
        id: postId,
        ...(platforms.length > 0 && { platforms })
      });
      return {
        success: true,
        data: response
      };
    } catch (error) {
      console.error('Error getting analytics:', error);
      return {
        success: false,
        error: error.message || 'Failed to get analytics',
        data: null
      };
    }
  }

  // Utility Methods
  getSupportedPlatforms() {
    return [
      'facebook',
      'twitter', 
      'instagram',
      'linkedin',
      'youtube',
      'gmb', // Google My Business
      'reddit',
      'telegram',
      'pinterest',
      'tiktok'
    ];
  }

  getPlatformDisplayName(platform) {
    const platformNames = {
      'facebook': 'Facebook',
      'twitter': 'X (Twitter)',
      'instagram': 'Instagram',
      'linkedin': 'LinkedIn',
      'youtube': 'YouTube',
      'gmb': 'Google My Business',
      'reddit': 'Reddit',
      'telegram': 'Telegram',
      'pinterest': 'Pinterest',
      'tiktok': 'TikTok'
    };
    return platformNames[platform] || platform;
  }

  getPlatformData() {
    return [
      {
        id: 'facebook',
        name: 'Facebook',
        icon: 'Facebook',
        color: '#1877F2',
        characterLimit: 63206,
        connected: true,
        followers: '2.4K'
      },
      {
        id: 'twitter',
        name: 'X (Twitter)',
        icon: 'Twitter',
        color: '#1DA1F2',
        characterLimit: 280,
        connected: true,
        followers: '1.8K'
      },
      {
        id: 'instagram',
        name: 'Instagram',
        icon: 'Instagram',
        color: '#E4405F',
        characterLimit: 2200,
        connected: true,
        followers: '3.2K'
      },
      {
        id: 'linkedin',
        name: 'LinkedIn',
        icon: 'Linkedin',
        color: '#0A66C2',
        characterLimit: 3000,
        connected: true,
        followers: '892'
      },
      {
        id: 'youtube',
        name: 'YouTube',
        icon: 'Youtube',
        color: '#FF0000',
        characterLimit: 5000,
        connected: true,
        followers: '567'
      },
      {
        id: 'gmb',
        name: 'Google My Business',
        icon: 'MapPin',
        color: '#4285F4',
        characterLimit: 1500,
        connected: true,
        followers: '1.2K'
      },
      {
        id: 'reddit',
        name: 'Reddit',
        icon: 'MessageCircle',
        color: '#FF4500',
        characterLimit: 40000,
        connected: true,
        followers: '456'
      },
      {
        id: 'telegram',
        name: 'Telegram',
        icon: 'Send',
        color: '#0088CC',
        characterLimit: 4096,
        connected: true,
        followers: '345'
      },
      {
        id: 'pinterest',
        name: 'Pinterest',
        icon: 'Image',
        color: '#BD081C',
        characterLimit: 500,
        connected: false,
        followers: '234'
      },
      {
        id: 'tiktok',
        name: 'TikTok',
        icon: 'Music',
        color: '#000000',
        characterLimit: 2200,
        connected: false,
        followers: '4.1K'
      }
    ];
  }

  getPlatformById(platformId) {
    return this.getPlatformData().find(platform => platform.id === platformId);
  }

  getConnectedPlatforms() {
    return this.getPlatformData().filter(platform => platform.connected);
  }

  getPlatformCharacterLimit(platformId) {
    const platform = this.getPlatformById(platformId);
    return platform ? platform.characterLimit : null;
  }

  validatePostData(postData) {
    const errors = [];

    if (!postData.content || postData.content.trim().length === 0) {
      errors.push('Post content is required');
    }

    if (!postData.platforms || postData.platforms.length === 0) {
      errors.push('At least one platform must be selected');
    }

    if (postData.platforms) {
      const supportedPlatforms = this.getSupportedPlatforms();
      const invalidPlatforms = postData.platforms.filter(
        platform => !supportedPlatforms.includes(platform)
      );
      if (invalidPlatforms.length > 0) {
        errors.push(`Invalid platforms: ${invalidPlatforms.join(', ')}`);
      }
      
      // Validate character limits per platform
      postData.platforms.forEach(platformId => {
        const characterLimit = this.getPlatformCharacterLimit(platformId);
        if (characterLimit && postData.content.length > characterLimit) {
          const displayName = this.getPlatformDisplayName(platformId);
          errors.push(`Content exceeds ${displayName} character limit (${characterLimit})`);
        }
      });
    }

    if (postData.scheduleDate) {
      const scheduleDate = new Date(postData.scheduleDate);
      const now = new Date();
      if (scheduleDate <= now) {
        errors.push('Schedule date must be in the future');
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

// Create and export a singleton instance
const socialMediaService = new SocialMediaService();
export default socialMediaService;