const { describe, it } = require('node:test');
const assert = require('node:assert');
const { AnalyticsTracker } = require('./analyticsTracker');

describe('AnalyticsTracker', () => {
  it('should track events', () => {
    const tracker = new AnalyticsTracker();
    const event = tracker.trackEvent('page_view', { page: '/home' });
    assert.ok(event.id.startsWith('evt_'));
    assert.strictEqual(event.name, 'page_view');
  });

  it('should generate campaign report', () => {
    const tracker = new AnalyticsTracker();
    tracker.trackPageView('/product', 'weibo', 'camp_1');
    tracker.trackPageView('/product', 'wechat', 'camp_1');
    tracker.trackConversion('purchase', 299, 'camp_1', 'user_1');

    const report = tracker.getCampaignReport('camp_1');
    assert.strictEqual(report.views, 2);
    assert.strictEqual(report.conversions, 1);
    assert.strictEqual(report.revenue, 299);
  });

  it('should do channel attribution', () => {
    const tracker = new AnalyticsTracker();
    tracker.trackPageView('/home', 'weibo', 'c1');
    tracker.trackPageView('/home', 'weibo', 'c1');
    tracker.trackConversion('purchase', 100, 'c1', 'u1');
    tracker.trackPageView('/home', 'wechat', 'c1');

    const attribution = tracker.getChannelAttribution();
    assert.strictEqual(attribution.weibo.views, 2);
    assert.strictEqual(attribution.wechat.views, 1);
  });

  it('should define and analyze funnels', () => {
    const tracker = new AnalyticsTracker();
    tracker.defineFunnel('purchase', ['visit', 'view_product', 'add_to_cart', 'purchase']);

    for (let i = 0; i < 100; i++) tracker.trackEvent('visit');
    for (let i = 0; i < 60; i++) tracker.trackEvent('view_product');
    for (let i = 0; i < 20; i++) tracker.trackEvent('add_to_cart');
    for (let i = 0; i < 5; i++) tracker.trackEvent('purchase');

    const analysis = tracker.analyzeFunnel('purchase');
    assert.strictEqual(analysis.steps[0].count, 100);
    assert.strictEqual(analysis.steps[3].count, 5);
    assert.strictEqual(analysis.overallConversionRate, 5);
  });
});
