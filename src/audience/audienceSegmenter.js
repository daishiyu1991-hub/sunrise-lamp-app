/**
 * 用户群体分层模块 - 对 Sunrise Lamp 用户进行智能分群
 */

const PREDEFINED_SEGMENTS = {
  new_visitors: {
    name: '新访客',
    description: '首次访问但未购买的用户',
    criteria: { visits: 1, purchases: 0 },
  },
  potential_buyers: {
    name: '潜在买家',
    description: '多次访问或加入购物车但未购买',
    criteria: { minVisits: 2, purchases: 0, hasCartActivity: true },
  },
  first_time_buyers: {
    name: '首次购买用户',
    description: '完成首次购买的用户',
    criteria: { purchases: 1 },
  },
  repeat_buyers: {
    name: '复购用户',
    description: '购买过2次以上的忠实用户',
    criteria: { minPurchases: 2 },
  },
  vip: {
    name: 'VIP用户',
    description: '累计消费超过 ¥2000 或购买3次以上',
    criteria: { minSpend: 2000, minPurchases: 3 },
  },
  dormant: {
    name: '沉睡用户',
    description: '超过90天未活跃的用户',
    criteria: { inactiveDays: 90 },
  },
  at_risk: {
    name: '流失风险用户',
    description: '活跃度明显下降的用户',
    criteria: { activityDecline: 0.5 },
  },
};

class AudienceSegmenter {
  constructor() {
    this.segments = new Map();
    this.users = [];

    // 初始化预定义分群
    for (const [key, segment] of Object.entries(PREDEFINED_SEGMENTS)) {
      this.segments.set(key, { ...segment, id: key, userCount: 0, users: [] });
    }
  }

  /**
   * 导入用户数据
   */
  importUsers(users) {
    this.users = users;
    return { imported: users.length };
  }

  /**
   * 对用户进行自动分群
   */
  segmentUsers() {
    const now = Date.now();

    for (const user of this.users) {
      const tags = [];

      if ((user.visits || 0) === 1 && (user.purchases || 0) === 0) {
        tags.push('new_visitors');
      }
      if ((user.visits || 0) >= 2 && (user.purchases || 0) === 0) {
        tags.push('potential_buyers');
      }
      if ((user.purchases || 0) === 1) {
        tags.push('first_time_buyers');
      }
      if ((user.purchases || 0) >= 2) {
        tags.push('repeat_buyers');
      }
      if ((user.totalSpend || 0) >= 2000 || (user.purchases || 0) >= 3) {
        tags.push('vip');
      }

      const lastActive = user.lastActiveAt ? new Date(user.lastActiveAt).getTime() : 0;
      const daysSinceActive = (now - lastActive) / (1000 * 60 * 60 * 24);
      if (daysSinceActive > 90) {
        tags.push('dormant');
      }
      if (user.activityTrend && user.activityTrend < -0.5) {
        tags.push('at_risk');
      }

      user.segmentTags = tags;

      for (const tag of tags) {
        const segment = this.segments.get(tag);
        if (segment) {
          segment.users.push(user);
          segment.userCount = segment.users.length;
        }
      }
    }

    return this.getSegmentSummary();
  }

  /**
   * 创建自定义分群
   */
  createCustomSegment(id, name, description, filterFn) {
    const matchedUsers = this.users.filter(filterFn);
    const segment = {
      id,
      name,
      description,
      criteria: { custom: true },
      users: matchedUsers,
      userCount: matchedUsers.length,
    };
    this.segments.set(id, segment);
    return segment;
  }

  /**
   * 获取分群概览
   */
  getSegmentSummary() {
    const summary = {};
    for (const [key, segment] of this.segments) {
      summary[key] = {
        name: segment.name,
        description: segment.description,
        userCount: segment.userCount,
      };
    }
    return summary;
  }

  /**
   * 获取特定分群的用户列表
   */
  getSegmentUsers(segmentId) {
    const segment = this.segments.get(segmentId);
    if (!segment) throw new Error(`Segment ${segmentId} not found`);
    return segment.users;
  }

  /**
   * 为活动推荐最佳目标受众
   */
  recommendAudience(campaignType) {
    const recommendations = {
      product_launch: ['new_visitors', 'potential_buyers', 'first_time_buyers'],
      seasonal: ['repeat_buyers', 'vip', 'first_time_buyers'],
      flash_sale: ['potential_buyers', 'dormant', 'at_risk'],
      brand_awareness: ['new_visitors', 'potential_buyers'],
      referral: ['repeat_buyers', 'vip'],
    };

    const segmentIds = recommendations[campaignType] || ['new_visitors'];
    return segmentIds.map(id => {
      const segment = this.segments.get(id);
      return { id, name: segment?.name, userCount: segment?.userCount || 0 };
    });
  }
}

module.exports = { AudienceSegmenter };
