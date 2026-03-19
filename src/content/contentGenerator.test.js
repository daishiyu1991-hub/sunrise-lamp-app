const { describe, it } = require('node:test');
const assert = require('node:assert');
const { ContentGenerator } = require('./contentGenerator');

describe('ContentGenerator', () => {
  it('should generate copy for each campaign type', () => {
    const gen = new ContentGenerator();
    for (const type of gen.getAvailableTypes()) {
      const copy = gen.generateCopy(type);
      assert.ok(copy.headline);
      assert.ok(copy.body);
      assert.ok(copy.cta);
      assert.ok(copy.keywords.length > 0);
    }
  });

  it('should generate social posts within platform limits', () => {
    const gen = new ContentGenerator();
    const post = gen.generateSocialPost('douyin', 'product_launch');
    assert.ok(post.content.length <= post.maxAllowed);
    assert.strictEqual(post.platform, 'douyin');
  });

  it('should generate hashtags', () => {
    const gen = new ContentGenerator();
    const tags = gen.generateHashtags('flash_sale');
    assert.ok(tags.includes('#SunriseLamp'));
    assert.ok(tags.includes('#限时特惠'));
  });

  it('should generate email content', () => {
    const gen = new ContentGenerator();
    const email = gen.generateEmailContent('referral', '小明');
    assert.ok(email.greeting.includes('小明'));
    assert.ok(email.subject);
    assert.ok(email.cta.url);
  });

  it('should throw for unknown campaign type', () => {
    const gen = new ContentGenerator();
    assert.throws(() => gen.generateCopy('nonexistent'), /Unknown campaign type/);
  });
});
