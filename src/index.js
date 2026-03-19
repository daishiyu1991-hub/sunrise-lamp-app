const { CampaignManager } = require('./campaigns/campaignManager');
const { ContentGenerator } = require('./content/contentGenerator');
const { AudienceSegmenter } = require('./audience/audienceSegmenter');
const { AnalyticsTracker } = require('./analytics/analyticsTracker');
const { SocialMediaScheduler } = require('./social/socialMediaScheduler');

module.exports = {
  CampaignManager,
  ContentGenerator,
  AudienceSegmenter,
  AnalyticsTracker,
  SocialMediaScheduler,
};
