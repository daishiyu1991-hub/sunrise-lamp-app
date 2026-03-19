/**
 * 社交媒体排期模块 - 管理 Sunrise Lamp 多平台内容发布
 */

const PLATFORMS = {
  weibo: { name: '微博', maxPostsPerDay: 5, bestTimes: ['08:00', '12:00', '18:00', '21:00'] },
  wechat: { name: '微信公众号', maxPostsPerDay: 1, bestTimes: ['07:30', '12:00', '20:00'] },
  xiaohongshu: { name: '小红书', maxPostsPerDay: 3, bestTimes: ['12:00', '18:00', '21:30'] },
  douyin: { name: '抖音', maxPostsPerDay: 3, bestTimes: ['07:00', '12:00', '19:00', '22:00'] },
  twitter: { name: 'Twitter', maxPostsPerDay: 10, bestTimes: ['09:00', '12:00', '17:00'] },
  instagram: { name: 'Instagram', maxPostsPerDay: 3, bestTimes: ['08:00', '11:00', '14:00', '19:00'] },
};

class SocialMediaScheduler {
  constructor() {
    this.scheduledPosts = [];
    this.publishedPosts = [];
  }

  /**
   * 获取支持的平台列表
   */
  getPlatforms() {
    return PLATFORMS;
  }

  /**
   * 排期发布内容
   */
  schedulePost({ platform, content, scheduledTime, campaignId, mediaUrls = [] }) {
    if (!PLATFORMS[platform]) throw new Error(`Unsupported platform: ${platform}`);

    const post = {
      id: `post_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      platform,
      content,
      scheduledTime: new Date(scheduledTime),
      campaignId,
      mediaUrls,
      status: 'scheduled',
      createdAt: new Date(),
    };

    this.scheduledPosts.push(post);
    return post;
  }

  /**
   * 批量排期 - 同一内容发布到多个平台
   */
  scheduleCrossPost({ platforms, content, scheduledTime, campaignId, mediaUrls = [] }) {
    return platforms.map(platform =>
      this.schedulePost({ platform, content, scheduledTime, campaignId, mediaUrls })
    );
  }

  /**
   * 取消排期
   */
  cancelPost(postId) {
    const index = this.scheduledPosts.findIndex(p => p.id === postId);
    if (index === -1) throw new Error(`Post ${postId} not found`);
    this.scheduledPosts[index].status = 'cancelled';
    return this.scheduledPosts[index];
  }

  /**
   * 模拟发布（标记为已发布）
   */
  publishPost(postId) {
    const post = this.scheduledPosts.find(p => p.id === postId);
    if (!post) throw new Error(`Post ${postId} not found`);
    post.status = 'published';
    post.publishedAt = new Date();
    this.publishedPosts.push(post);
    return post;
  }

  /**
   * 获取某平台的最佳发布时间
   */
  getBestPostingTimes(platform) {
    const config = PLATFORMS[platform];
    if (!config) throw new Error(`Unsupported platform: ${platform}`);
    return {
      platform,
      name: config.name,
      bestTimes: config.bestTimes,
      maxPostsPerDay: config.maxPostsPerDay,
    };
  }

  /**
   * 生成一周的内容日历
   */
  generateWeeklyCalendar(platforms, campaignId) {
    const calendar = [];
    const startDate = new Date();
    startDate.setHours(0, 0, 0, 0);

    for (let day = 0; day < 7; day++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + day);
      const dayName = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][date.getDay()];

      const daySlots = [];
      for (const platform of platforms) {
        const config = PLATFORMS[platform];
        if (!config) continue;
        // 取前2个最佳时间作为建议
        const times = config.bestTimes.slice(0, 2);
        for (const time of times) {
          daySlots.push({
            platform,
            platformName: config.name,
            date: date.toISOString().slice(0, 10),
            time,
            dayName,
            campaignId,
            status: 'suggested',
          });
        }
      }
      calendar.push({ date: date.toISOString().slice(0, 10), dayName, slots: daySlots });
    }

    return calendar;
  }

  /**
   * 获取排期概览
   */
  getScheduleOverview() {
    return {
      totalScheduled: this.scheduledPosts.filter(p => p.status === 'scheduled').length,
      totalPublished: this.publishedPosts.length,
      totalCancelled: this.scheduledPosts.filter(p => p.status === 'cancelled').length,
      byPlatform: this.getPostCountByPlatform(),
    };
  }

  /**
   * 按平台统计发布数
   */
  getPostCountByPlatform() {
    const counts = {};
    for (const post of this.scheduledPosts) {
      if (!counts[post.platform]) counts[post.platform] = { scheduled: 0, published: 0, cancelled: 0 };
      counts[post.platform][post.status]++;
    }
    return counts;
  }
}

module.exports = { SocialMediaScheduler };
