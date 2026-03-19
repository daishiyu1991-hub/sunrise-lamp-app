/**
 * 营销分析追踪模块 - 追踪和分析 Sunrise Lamp 营销效果
 */
class AnalyticsTracker {
  constructor() {
    this.events = [];
    this.funnels = new Map();
  }

  /**
   * 记录营销事件
   */
  trackEvent(eventName, properties = {}) {
    const event = {
      id: `evt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name: eventName,
      properties,
      timestamp: new Date(),
    };
    this.events.push(event);
    return event;
  }

  /**
   * 追踪页面浏览
   */
  trackPageView(page, source, campaignId) {
    return this.trackEvent('page_view', { page, source, campaignId });
  }

  /**
   * 追踪转化
   */
  trackConversion(type, value, campaignId, userId) {
    return this.trackEvent('conversion', { type, value, campaignId, userId });
  }

  /**
   * 定义转化漏斗
   */
  defineFunnel(name, steps) {
    const funnel = {
      name,
      steps, // e.g. ['visit', 'view_product', 'add_to_cart', 'checkout', 'purchase']
      createdAt: new Date(),
    };
    this.funnels.set(name, funnel);
    return funnel;
  }

  /**
   * 分析漏斗转化率
   */
  analyzeFunnel(funnelName, dateRange = {}) {
    const funnel = this.funnels.get(funnelName);
    if (!funnel) throw new Error(`Funnel ${funnelName} not found`);

    let filteredEvents = this.events;
    if (dateRange.start) {
      filteredEvents = filteredEvents.filter(e => e.timestamp >= new Date(dateRange.start));
    }
    if (dateRange.end) {
      filteredEvents = filteredEvents.filter(e => e.timestamp <= new Date(dateRange.end));
    }

    const stepCounts = funnel.steps.map(step => ({
      step,
      count: filteredEvents.filter(e => e.name === step || e.properties.type === step).length,
    }));

    const analysis = stepCounts.map((item, index) => {
      const prevCount = index === 0 ? item.count : stepCounts[index - 1].count;
      const conversionRate = prevCount > 0 ? (item.count / prevCount) * 100 : 0;
      return {
        ...item,
        conversionRate: Math.round(conversionRate * 100) / 100,
        dropOff: index === 0 ? 0 : prevCount - item.count,
      };
    });

    const overallRate = stepCounts[0].count > 0
      ? (stepCounts[stepCounts.length - 1].count / stepCounts[0].count) * 100
      : 0;

    return {
      funnel: funnelName,
      steps: analysis,
      overallConversionRate: Math.round(overallRate * 100) / 100,
    };
  }

  /**
   * 渠道归因分析
   */
  getChannelAttribution() {
    const channels = {};
    for (const event of this.events) {
      const source = event.properties.source || 'direct';
      if (!channels[source]) {
        channels[source] = { views: 0, conversions: 0, revenue: 0 };
      }
      if (event.name === 'page_view') channels[source].views++;
      if (event.name === 'conversion') {
        channels[source].conversions++;
        channels[source].revenue += event.properties.value || 0;
      }
    }

    for (const source of Object.keys(channels)) {
      const ch = channels[source];
      ch.conversionRate = ch.views > 0 ? Math.round((ch.conversions / ch.views) * 10000) / 100 : 0;
    }

    return channels;
  }

  /**
   * 活动效果报告
   */
  getCampaignReport(campaignId) {
    const campaignEvents = this.events.filter(e => e.properties.campaignId === campaignId);
    const views = campaignEvents.filter(e => e.name === 'page_view').length;
    const conversions = campaignEvents.filter(e => e.name === 'conversion');
    const revenue = conversions.reduce((sum, e) => sum + (e.properties.value || 0), 0);

    return {
      campaignId,
      totalEvents: campaignEvents.length,
      views,
      conversions: conversions.length,
      revenue,
      conversionRate: views > 0 ? Math.round((conversions.length / views) * 10000) / 100 : 0,
      avgOrderValue: conversions.length > 0 ? Math.round(revenue / conversions.length) : 0,
    };
  }

  /**
   * 获取事件时间趋势
   */
  getTimeSeries(eventName, interval = 'day') {
    const filtered = eventName ? this.events.filter(e => e.name === eventName) : this.events;
    const buckets = {};

    for (const event of filtered) {
      const date = event.timestamp;
      let key;
      if (interval === 'hour') {
        key = `${date.toISOString().slice(0, 13)}:00`;
      } else if (interval === 'day') {
        key = date.toISOString().slice(0, 10);
      } else if (interval === 'week') {
        const d = new Date(date);
        d.setDate(d.getDate() - d.getDay());
        key = d.toISOString().slice(0, 10);
      }
      buckets[key] = (buckets[key] || 0) + 1;
    }

    return Object.entries(buckets)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([time, count]) => ({ time, count }));
  }
}

module.exports = { AnalyticsTracker };
