/**
 * Book Light（智能阅读灯）产品营销策划方案
 * 基于 Sunrise Lamp 营销技能模块
 */

const { CampaignManager } = require('../src/campaigns/campaignManager');
const { ContentGenerator } = require('../src/content/contentGenerator');
const { AudienceSegmenter } = require('../src/audience/audienceSegmenter');
const { AnalyticsTracker } = require('../src/analytics/analyticsTracker');
const { SocialMediaScheduler } = require('../src/social/socialMediaScheduler');

// ========== 初始化所有模块 ==========
const campaignMgr = new CampaignManager();
const contentGen = new ContentGenerator();
const segmenter = new AudienceSegmenter();
const tracker = new AnalyticsTracker();
const scheduler = new SocialMediaScheduler();

console.log('='.repeat(60));
console.log('  Book Light 智能阅读灯 — 全渠道营销策划方案');
console.log('='.repeat(60));

// ========== 第一阶段：产品发布活动 ==========
console.log('\n📋 第一阶段：产品发布（4月1日 - 4月30日）');
console.log('-'.repeat(50));

const launchCampaign = campaignMgr.createCampaign({
  name: 'Book Light 新品首发',
  type: 'product_launch',
  budget: 50000,
  startDate: '2026-04-01',
  endDate: '2026-04-30',
  channels: ['wechat', 'weibo', 'xiaohongshu', 'douyin'],
  targetAudience: 'book_lovers',
});
campaignMgr.launchCampaign(launchCampaign.id);

console.log(`活动名称: ${launchCampaign.name}`);
console.log(`活动预算: ¥${launchCampaign.budget}`);
console.log(`投放渠道: ${launchCampaign.channels.join(', ')}`);
console.log(`活动状态: ${launchCampaign.status}`);

// ========== 第二阶段：品牌推广活动 ==========
console.log('\n📋 第二阶段：品牌推广（5月1日 - 6月30日）');
console.log('-'.repeat(50));

const brandCampaign = campaignMgr.createCampaign({
  name: 'Book Light 品牌种草',
  type: 'brand_awareness',
  budget: 30000,
  startDate: '2026-05-01',
  endDate: '2026-06-30',
  channels: ['xiaohongshu', 'douyin', 'weibo'],
  targetAudience: 'young_professionals',
});

console.log(`活动名称: ${brandCampaign.name}`);
console.log(`活动预算: ¥${brandCampaign.budget}`);
console.log(`投放渠道: ${brandCampaign.channels.join(', ')}`);

// ========== 第三阶段：618 闪购活动 ==========
console.log('\n📋 第三阶段：618 大促闪购（6月16日 - 6月20日）');
console.log('-'.repeat(50));

const flashSale = campaignMgr.createCampaign({
  name: 'Book Light 618限时抢购',
  type: 'flash_sale',
  budget: 20000,
  startDate: '2026-06-16',
  endDate: '2026-06-20',
  channels: ['wechat', 'weibo', 'xiaohongshu', 'douyin'],
  targetAudience: 'all',
});

console.log(`活动名称: ${flashSale.name}`);
console.log(`活动预算: ¥${flashSale.budget}`);

// ========== 第四阶段：裂变拉新 ==========
console.log('\n📋 第四阶段：老带新裂变（7月1日 - 7月31日）');
console.log('-'.repeat(50));

const referralCampaign = campaignMgr.createCampaign({
  name: 'Book Light 邀请好友享好礼',
  type: 'referral',
  budget: 15000,
  startDate: '2026-07-01',
  endDate: '2026-07-31',
  channels: ['wechat', 'weibo'],
  targetAudience: 'existing_buyers',
});

console.log(`活动名称: ${referralCampaign.name}`);
console.log(`活动预算: ¥${referralCampaign.budget}`);

// ========== 营销文案生成 ==========
console.log('\n\n' + '='.repeat(60));
console.log('  各阶段营销文案');
console.log('='.repeat(60));

const campaignTypes = ['product_launch', 'brand_awareness', 'flash_sale', 'referral'];
const typeLabels = { product_launch: '新品首发', brand_awareness: '品牌种草', flash_sale: '618闪购', referral: '裂变拉新' };

for (const type of campaignTypes) {
  const copy = contentGen.generateCopy(type);
  console.log(`\n🔖 【${typeLabels[type]}】`);
  console.log(`   标题: ${copy.headline}`);
  console.log(`   正文: ${copy.body}`);
  console.log(`   行动号召: ${copy.cta}`);
}

// ========== 社交媒体内容 ==========
console.log('\n\n' + '='.repeat(60));
console.log('  社交媒体内容计划');
console.log('='.repeat(60));

const platforms = ['xiaohongshu', 'weibo', 'douyin', 'wechat'];
for (const platform of platforms) {
  const post = contentGen.generateSocialPost(platform, 'product_launch');
  const timing = scheduler.getBestPostingTimes(platform);
  console.log(`\n📱 ${timing.name}`);
  console.log(`   内容: ${post.content.slice(0, 60)}...`);
  console.log(`   标签: ${post.hashtags.join(' ')}`);
  console.log(`   最佳发布时间: ${timing.bestTimes.join(', ')}`);
  console.log(`   每日最多发布: ${timing.maxPostsPerDay} 条`);
}

// ========== 邮件营销 ==========
console.log('\n\n' + '='.repeat(60));
console.log('  邮件营销模板');
console.log('='.repeat(60));

const email = contentGen.generateEmailContent('product_launch', '读书爱好者');
console.log(`\n📧 邮件主题: ${email.subject}`);
console.log(`   预览文字: ${email.preheader}`);
console.log(`   称呼: ${email.greeting}`);
console.log(`   正文: ${email.body}`);
console.log(`   CTA按钮: ${email.cta.text}`);

// ========== 用户分群 ==========
console.log('\n\n' + '='.repeat(60));
console.log('  目标用户分群');
console.log('='.repeat(60));

// 模拟用户数据
const mockUsers = [
  { id: 'u01', name: '爱读书的小王', visits: 1, purchases: 0, totalSpend: 0, lastActiveAt: '2026-03-18' },
  { id: 'u02', name: '文艺青年小李', visits: 5, purchases: 0, totalSpend: 0, lastActiveAt: '2026-03-17' },
  { id: 'u03', name: '设计师小张', visits: 3, purchases: 1, totalSpend: 299, lastActiveAt: '2026-03-15' },
  { id: 'u04', name: '程序员老陈', visits: 8, purchases: 2, totalSpend: 598, lastActiveAt: '2026-03-19' },
  { id: 'u05', name: 'VIP用户小刘', visits: 20, purchases: 5, totalSpend: 3500, lastActiveAt: '2026-03-19' },
  { id: 'u06', name: '沉睡用户老赵', visits: 3, purchases: 1, totalSpend: 299, lastActiveAt: '2025-10-01' },
  { id: 'u07', name: '学生小周', visits: 2, purchases: 0, totalSpend: 0, lastActiveAt: '2026-03-10' },
  { id: 'u08', name: '家长用户小吴', visits: 6, purchases: 3, totalSpend: 1200, lastActiveAt: '2026-03-12', activityTrend: -0.7 },
  { id: 'u09', name: '新访客小孙', visits: 1, purchases: 0, totalSpend: 0, lastActiveAt: '2026-03-19' },
  { id: 'u10', name: '忠实粉丝老何', visits: 15, purchases: 4, totalSpend: 2800, lastActiveAt: '2026-03-18' },
];

segmenter.importUsers(mockUsers);
const segmentResult = segmenter.segmentUsers();

console.log('\n用户分群结果:');
for (const [key, info] of Object.entries(segmentResult)) {
  if (info.userCount > 0) {
    console.log(`   ${info.name}（${key}）: ${info.userCount} 人`);
  }
}

// 各活动推荐受众
console.log('\n各活动推荐目标受众:');
for (const type of campaignTypes) {
  const recommended = segmenter.recommendAudience(type);
  const names = recommended.map(r => `${r.name}(${r.userCount}人)`).join(', ');
  console.log(`   ${typeLabels[type]}: ${names}`);
}

// ========== 模拟数据追踪 ==========
console.log('\n\n' + '='.repeat(60));
console.log('  营销效果模拟追踪');
console.log('='.repeat(60));

// 模拟新品首发活动的用户行为数据
const sources = ['weibo', 'wechat', 'xiaohongshu', 'douyin'];
for (let i = 0; i < 500; i++) {
  const src = sources[Math.floor(Math.random() * sources.length)];
  tracker.trackPageView('/book-light', src, launchCampaign.id);
}
for (let i = 0; i < 80; i++) {
  const src = sources[Math.floor(Math.random() * sources.length)];
  tracker.trackConversion('purchase', 299, launchCampaign.id, `user_${i}`);
}

// 更新活动指标
campaignMgr.updateMetrics(launchCampaign.id, {
  impressions: 100000,
  clicks: 8000,
  conversions: 80,
  revenue: 23920,
});

// 漏斗分析
tracker.defineFunnel('Book Light 购买漏斗', ['visit', 'view_product', 'add_to_cart', 'purchase']);
for (let i = 0; i < 1000; i++) tracker.trackEvent('visit');
for (let i = 0; i < 400; i++) tracker.trackEvent('view_product');
for (let i = 0; i < 120; i++) tracker.trackEvent('add_to_cart');
for (let i = 0; i < 80; i++) tracker.trackEvent('purchase');

const funnelResult = tracker.analyzeFunnel('Book Light 购买漏斗');
console.log('\n🔄 购买漏斗分析:');
for (const step of funnelResult.steps) {
  const bar = '█'.repeat(Math.round(step.count / 20));
  console.log(`   ${step.step.padEnd(15)} ${String(step.count).padStart(5)} 人  ${bar}  转化率: ${step.conversionRate}%`);
}
console.log(`   整体转化率: ${funnelResult.overallConversionRate}%`);

// 渠道归因
const attribution = tracker.getChannelAttribution();
console.log('\n📊 渠道归因分析:');
for (const [channel, data] of Object.entries(attribution)) {
  console.log(`   ${channel.padEnd(14)} 浏览: ${String(data.views).padStart(4)}  转化: ${String(data.conversions).padStart(3)}  收入: ¥${String(data.revenue).padStart(6)}  转化率: ${data.conversionRate}%`);
}

// 活动ROI
const roi = campaignMgr.getCampaignROI(launchCampaign.id);
console.log(`\n💰 新品首发活动 ROI: ${roi.roi}%`);
console.log(`   投入: ¥${roi.budget}  收入: ¥${roi.revenue}`);

// 活动报告
const report = tracker.getCampaignReport(launchCampaign.id);
console.log(`\n📈 活动效果报告:`);
console.log(`   总事件数: ${report.totalEvents}`);
console.log(`   页面浏览: ${report.views}`);
console.log(`   转化次数: ${report.conversions}`);
console.log(`   总收入: ¥${report.revenue}`);
console.log(`   转化率: ${report.conversionRate}%`);
console.log(`   平均客单价: ¥${report.avgOrderValue}`);

// ========== 内容排期 ==========
console.log('\n\n' + '='.repeat(60));
console.log('  一周内容发布日历');
console.log('='.repeat(60));

const calendar = scheduler.generateWeeklyCalendar(['weibo', 'xiaohongshu', 'douyin'], launchCampaign.id);
for (const day of calendar) {
  console.log(`\n📅 ${day.date} (${day.dayName})`);
  for (const slot of day.slots) {
    console.log(`   ${slot.time}  ${slot.platformName}`);
  }
}

// 排期具体内容
console.log('\n\n已排期的帖子:');
const scheduledPosts = [
  { platform: 'xiaohongshu', content: 'Book Light 智能阅读灯 | 护眼不打扰，深夜阅读的最佳伴侣', time: '2026-04-01T12:00:00' },
  { platform: 'weibo', content: '新品首发！Book Light 智能阅读灯，重新定义睡前阅读体验', time: '2026-04-01T08:00:00' },
  { platform: 'douyin', content: 'Book Light 开箱！这盏灯让我的阅读时间翻倍了', time: '2026-04-01T19:00:00' },
  { platform: 'wechat', content: '为什么10万读书人都在用这盏灯？Book Light 深度评测', time: '2026-04-02T20:00:00' },
];

for (const p of scheduledPosts) {
  const post = scheduler.schedulePost({ ...p, campaignId: launchCampaign.id });
  const platformName = scheduler.getPlatforms()[p.platform].name;
  console.log(`   ✅ [${platformName}] ${p.time.slice(5, 16)} — ${p.content.slice(0, 30)}...`);
}

// ========== 总览面板 ==========
console.log('\n\n' + '='.repeat(60));
console.log('  营销策划总览');
console.log('='.repeat(60));

const dashboard = campaignMgr.getDashboard();
console.log(`\n   总活动数: ${dashboard.total}`);
console.log(`   进行中: ${dashboard.active}`);
console.log(`   草稿: ${dashboard.draft}`);
console.log(`   总预算: ¥${dashboard.totalBudget}`);
console.log(`   总曝光: ${dashboard.totalImpressions}`);
console.log(`   总转化: ${dashboard.totalConversions}`);
console.log(`   总收入: ¥${dashboard.totalRevenue}`);

const scheduleOverview = scheduler.getScheduleOverview();
console.log(`\n   已排期帖子: ${scheduleOverview.totalScheduled}`);
console.log(`   已发布帖子: ${scheduleOverview.totalPublished}`);

console.log('\n' + '='.repeat(60));
console.log('  Book Light 营销策划方案生成完毕！');
console.log('='.repeat(60));
