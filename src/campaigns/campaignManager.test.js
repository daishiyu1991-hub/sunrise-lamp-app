const { describe, it } = require('node:test');
const assert = require('node:assert');
const { CampaignManager } = require('./campaignManager');

describe('CampaignManager', () => {
  it('should create a campaign', () => {
    const manager = new CampaignManager();
    const campaign = manager.createCampaign({
      name: 'Spring Launch',
      type: 'product_launch',
      budget: 10000,
      startDate: '2026-04-01',
      endDate: '2026-04-30',
    });
    assert.ok(campaign.id.startsWith('camp_'));
    assert.strictEqual(campaign.name, 'Spring Launch');
    assert.strictEqual(campaign.status, 'draft');
  });

  it('should launch and pause a campaign', () => {
    const manager = new CampaignManager();
    const campaign = manager.createCampaign({
      name: 'Test',
      type: 'flash_sale',
      budget: 5000,
      startDate: '2026-04-01',
      endDate: '2026-04-07',
    });
    manager.launchCampaign(campaign.id);
    assert.strictEqual(campaign.status, 'active');

    manager.pauseCampaign(campaign.id);
    assert.strictEqual(campaign.status, 'paused');
  });

  it('should calculate ROI', () => {
    const manager = new CampaignManager();
    const campaign = manager.createCampaign({
      name: 'ROI Test',
      type: 'brand_awareness',
      budget: 1000,
      startDate: '2026-04-01',
      endDate: '2026-04-30',
    });
    manager.updateMetrics(campaign.id, { revenue: 3000 });
    const roi = manager.getCampaignROI(campaign.id);
    assert.strictEqual(roi.roi, 200);
  });

  it('should list campaigns by filter', () => {
    const manager = new CampaignManager();
    manager.createCampaign({ name: 'A', type: 'flash_sale', budget: 100, startDate: '2026-04-01', endDate: '2026-04-07' });
    manager.createCampaign({ name: 'B', type: 'referral', budget: 200, startDate: '2026-04-01', endDate: '2026-04-07' });

    assert.strictEqual(manager.listCampaigns({ type: 'flash_sale' }).length, 1);
    assert.strictEqual(manager.listCampaigns().length, 2);
  });

  it('should return dashboard summary', () => {
    const manager = new CampaignManager();
    manager.createCampaign({ name: 'A', type: 'flash_sale', budget: 500, startDate: '2026-04-01', endDate: '2026-04-07' });
    const dashboard = manager.getDashboard();
    assert.strictEqual(dashboard.total, 1);
    assert.strictEqual(dashboard.totalBudget, 500);
  });
});
