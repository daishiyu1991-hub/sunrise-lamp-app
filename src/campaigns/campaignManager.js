/**
 * 营销活动管理器 - 管理 Sunrise Lamp 的营销活动生命周期
 */
class CampaignManager {
  constructor() {
    this.campaigns = new Map();
  }

  /**
   * 创建新的营销活动
   */
  createCampaign({ name, type, budget, startDate, endDate, channels, targetAudience }) {
    const id = `camp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const campaign = {
      id,
      name,
      type, // 'product_launch' | 'seasonal' | 'flash_sale' | 'brand_awareness' | 'referral'
      budget,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      channels: channels || ['email', 'social', 'push'],
      targetAudience: targetAudience || 'all',
      status: 'draft',
      metrics: { impressions: 0, clicks: 0, conversions: 0, revenue: 0 },
      createdAt: new Date(),
    };
    this.campaigns.set(id, campaign);
    return campaign;
  }

  /**
   * 启动活动
   */
  launchCampaign(campaignId) {
    const campaign = this.campaigns.get(campaignId);
    if (!campaign) throw new Error(`Campaign ${campaignId} not found`);
    if (campaign.status !== 'draft') throw new Error(`Campaign must be in draft status to launch`);
    campaign.status = 'active';
    campaign.launchedAt = new Date();
    return campaign;
  }

  /**
   * 暂停活动
   */
  pauseCampaign(campaignId) {
    const campaign = this.campaigns.get(campaignId);
    if (!campaign) throw new Error(`Campaign ${campaignId} not found`);
    if (campaign.status !== 'active') throw new Error(`Campaign must be active to pause`);
    campaign.status = 'paused';
    return campaign;
  }

  /**
   * 结束活动
   */
  endCampaign(campaignId) {
    const campaign = this.campaigns.get(campaignId);
    if (!campaign) throw new Error(`Campaign ${campaignId} not found`);
    campaign.status = 'completed';
    campaign.completedAt = new Date();
    return campaign;
  }

  /**
   * 更新活动指标
   */
  updateMetrics(campaignId, metrics) {
    const campaign = this.campaigns.get(campaignId);
    if (!campaign) throw new Error(`Campaign ${campaignId} not found`);
    Object.assign(campaign.metrics, metrics);
    return campaign.metrics;
  }

  /**
   * 获取活动 ROI
   */
  getCampaignROI(campaignId) {
    const campaign = this.campaigns.get(campaignId);
    if (!campaign) throw new Error(`Campaign ${campaignId} not found`);
    const { revenue } = campaign.metrics;
    const roi = campaign.budget > 0 ? ((revenue - campaign.budget) / campaign.budget) * 100 : 0;
    return { campaignId, roi: Math.round(roi * 100) / 100, revenue, budget: campaign.budget };
  }

  /**
   * 获取所有活动
   */
  listCampaigns(filter = {}) {
    let results = Array.from(this.campaigns.values());
    if (filter.status) results = results.filter(c => c.status === filter.status);
    if (filter.type) results = results.filter(c => c.type === filter.type);
    if (filter.channel) results = results.filter(c => c.channels.includes(filter.channel));
    return results;
  }

  /**
   * 获取活动概览
   */
  getDashboard() {
    const all = Array.from(this.campaigns.values());
    return {
      total: all.length,
      active: all.filter(c => c.status === 'active').length,
      draft: all.filter(c => c.status === 'draft').length,
      completed: all.filter(c => c.status === 'completed').length,
      totalBudget: all.reduce((sum, c) => sum + (c.budget || 0), 0),
      totalRevenue: all.reduce((sum, c) => sum + (c.metrics.revenue || 0), 0),
      totalImpressions: all.reduce((sum, c) => sum + (c.metrics.impressions || 0), 0),
      totalConversions: all.reduce((sum, c) => sum + (c.metrics.conversions || 0), 0),
    };
  }
}

module.exports = { CampaignManager };
