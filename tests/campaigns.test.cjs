'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { articles, types, topics, japanDate, status } = require('../campaigns.js');
const find = id => articles.find(article => article.id === id);

test('all articles have one or more official sources, unique IDs, and valid question choices', () => {
  const ids = new Set(articles.map(a => a.id));
  assert.equal(ids.size, articles.length);
  for (const article of articles) {
    assert.ok(article.sources.length > 0, article.id);
    for (const [, url] of article.sources) assert.equal(new URL(url).protocol, 'https:');
    for (const id of article.related || []) assert.ok(ids.has(id), id);
    for (const [question, choices, correct, explanation] of article.quiz || []) {
      assert.ok(question && explanation, article.id);
      assert.ok(choices[correct], article.id);
      assert.equal(new Set(choices).size, choices.length, article.id);
    }
  }
});

test('campaigns and guides have valid categories, including material relevant to multiple themes', () => {
  for (const article of articles) {
    assert.ok(Object.hasOwn(types, article.type), article.id);
    assert.ok(article.topics.length > 0, article.id);
    assert.equal(new Set(article.topics).size, article.topics.length, article.id);
    for (const topic of article.topics) assert.ok(Object.hasOwn(topics, topic), article.id);
  }
  assert.equal(find('ahamo').type, 'plan');
  assert.equal(find('ahamo-november').type, 'campaign');
  assert.deepEqual(find('uq-gold').topics, ['uq', 'card']);
  assert.deepEqual(find('energy-support').topics, ['electricity', 'gas']);
});

test('campaigns close after the final date in Japan and before the next day elsewhere', () => {
  assert.equal(japanDate(new Date('2027-03-31T14:59:59.999Z')), '2027-03-31');
  const nextDay = japanDate(new Date('2027-03-31T15:00:00Z'));
  assert.equal(nextDay, '2027-04-01');
  assert.equal(status(find('netflix'), '2027-03-31'), 'active');
  assert.equal(status(find('netflix'), nextDay), 'expired');
  assert.equal(status(find('au-thanks'), nextDay), 'expired');
  assert.equal(status(find('au-5g-archive'), '2026-12-01'), 'expired');
  assert.equal(status(find('ahamo-november'), '2026-12-01'), 'expired');
  assert.equal(status(find('ahamo'), '2026-11-30'), 'upcoming');
  assert.equal(status(find('ahamo'), '2026-12-01'), 'active');
  assert.equal(status(find('uq-intro'), nextDay), 'active');
});

test('every versioned script and stylesheet needed for offline use is precached', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  const worker = fs.readFileSync(path.join(__dirname, '../service-worker.js'), 'utf8');
  const assets = [...html.matchAll(/(?:href|src)="\.\/([^"]+\?v=[^"]+)"/g)].map(match => match[1]);
  assert.equal(assets.length, 3);
  for (const asset of assets) assert.ok(worker.includes("'" + asset + "'"), asset);
});
