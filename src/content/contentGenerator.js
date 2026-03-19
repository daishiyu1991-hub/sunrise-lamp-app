/**
 * 营销内容生成器 - 为 Sunrise Lamp 生成各类营销文案
 */

const PRODUCT_KEYWORDS = ['sunrise lamp', 'wake-up light', 'natural light', 'sleep wellness', 'circadian rhythm'];

const TEMPLATES = {
  product_launch: {
    headline: [
      '全新 Sunrise Lamp — 用自然光唤醒每一天',
      'Sunrise Lamp 重新定义你的起床方式',
      '告别刺耳闹钟，拥抱自然日出',
    ],
    body: [
      '模拟自然日出的柔和光线，让你的每个清晨都从容优雅。Sunrise Lamp 采用先进光谱技术，在30分钟内逐渐提升亮度，帮助你的身体自然苏醒。',
      '科学研究表明，自然光唤醒比传统闹钟更健康。Sunrise Lamp 智能模拟日出过程，让起床成为一种享受。',
    ],
    cta: ['立即预订', '限时特惠', '抢先体验'],
  },
  seasonal: {
    headline: [
      '冬日暖阳 — Sunrise Lamp 陪你度过漫长黑夜',
      '春季焕新 — 从一盏好灯开始',
      '夏日清晨 — 和阳光一起醒来',
    ],
    body: [
      '在阳光稀少的季节，Sunrise Lamp 为你带来每日所需的自然光照，改善心情，提升活力。',
      '换季时分，调整你的生物钟。Sunrise Lamp 智能调节色温与亮度，助你平稳过渡每个季节。',
    ],
    cta: ['查看季节特惠', '了解更多', '开始体验'],
  },
  brand_awareness: {
    headline: [
      '好的一天，从好的光开始',
      '100,000+ 用户选择 Sunrise Lamp 的理由',
      '你的睡眠健康管家 — Sunrise Lamp',
    ],
    body: [
      'Sunrise Lamp 不仅是一盏灯，更是你的睡眠健康管家。加入全球超过10万用户的行列，体验科学照明带来的改变。',
      '由睡眠科学家参与设计，Sunrise Lamp 已帮助数万用户改善睡眠质量，提高白天的精力与专注力。',
    ],
    cta: ['了解我们的故事', '查看用户评价', '免费试用7天'],
  },
  flash_sale: {
    headline: [
      '限时闪购 — Sunrise Lamp 低至6折',
      '24小时特惠 — 错过不再有',
      '会员专属优惠 — Sunrise Lamp',
    ],
    body: [
      '机会难得！Sunrise Lamp 限时闪购，享受全年最低价。库存有限，先到先得。',
      '仅限今日，购买 Sunrise Lamp 即享专属折扣，还可获赠配件套装。',
    ],
    cta: ['立即抢购', '马上下单', '限时领券'],
  },
  referral: {
    headline: [
      '分享好光，共享好礼',
      '邀请好友，双方各得 ¥50',
      '好物要和好朋友分享',
    ],
    body: [
      '将 Sunrise Lamp 推荐给朋友，你和朋友各获得 ¥50 优惠券。好光值得被更多人看到。',
      '每成功邀请一位好友，即可解锁专属奖励。邀请越多，奖励越丰厚！',
    ],
    cta: ['立即邀请', '分享链接', '查看我的奖励'],
  },
};

class ContentGenerator {
  /**
   * 按活动类型生成营销文案
   */
  generateCopy(campaignType, options = {}) {
    const template = TEMPLATES[campaignType];
    if (!template) throw new Error(`Unknown campaign type: ${campaignType}`);

    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    return {
      headline: options.headline || pick(template.headline),
      body: options.body || pick(template.body),
      cta: options.cta || pick(template.cta),
      keywords: PRODUCT_KEYWORDS,
      generatedAt: new Date(),
    };
  }

  /**
   * 为社交媒体生成短文案
   */
  generateSocialPost(platform, campaignType) {
    const copy = this.generateCopy(campaignType);
    const maxLength = {
      weibo: 140,
      wechat: 500,
      xiaohongshu: 1000,
      douyin: 55,
      twitter: 280,
      instagram: 2200,
    };

    const limit = maxLength[platform] || 280;
    let post = `${copy.headline}\n\n${copy.body}`;
    if (post.length > limit) {
      post = post.slice(0, limit - 3) + '...';
    }

    return {
      platform,
      content: post,
      cta: copy.cta,
      hashtags: this.generateHashtags(campaignType),
      characterCount: post.length,
      maxAllowed: limit,
    };
  }

  /**
   * 生成话题标签
   */
  generateHashtags(campaignType) {
    const base = ['#SunriseLamp', '#自然唤醒', '#睡眠健康', '#智能家居'];
    const typeSpecific = {
      product_launch: ['#新品首发', '#科技新品'],
      seasonal: ['#季节好物', '#换季必备'],
      brand_awareness: ['#品牌故事', '#用户口碑'],
      flash_sale: ['#限时特惠', '#闪购'],
      referral: ['#好物分享', '#邀请有礼'],
    };
    return [...base, ...(typeSpecific[campaignType] || [])];
  }

  /**
   * 生成邮件营销内容
   */
  generateEmailContent(campaignType, recipientName = '用户') {
    const copy = this.generateCopy(campaignType);
    return {
      subject: copy.headline,
      preheader: copy.body.slice(0, 80) + '...',
      greeting: `亲爱的${recipientName}，`,
      body: copy.body,
      cta: { text: copy.cta, url: 'https://sunriselamp.com/shop' },
      footer: '如不想继续接收邮件，请点击退订。',
    };
  }

  /**
   * 获取所有可用模板类型
   */
  getAvailableTypes() {
    return Object.keys(TEMPLATES);
  }
}

module.exports = { ContentGenerator };
