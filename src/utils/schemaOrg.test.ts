import test from 'node:test';
import assert from 'node:assert/strict';
import { buildAboutArticleSchema, buildLegalFaqSchema } from './schemaOrg';

test('buildAboutArticleSchema outputs valid Article schema with author and publisher', () => {
  const schema = buildAboutArticleSchema({
    originUrl: 'https://rrtechlabs.web.app/',
    headline: 'About RR Tech Labs',
    description: 'Corporate engineering profile',
    authorName: 'Royal Rajawat',
    publisherName: 'RR Tech Labs',
    location: 'Digital-First Software Studio • India (Global Operations)',
  });
  assert.equal(schema['@type'], 'Article');
  assert.equal(schema.author.name, 'Royal Rajawat');
  assert.equal(schema.publisher.name, 'RR Tech Labs');
  assert.equal('streetAddress' in schema.publisher.address, false);
  assert.equal(schema.mainEntityOfPage['@id'], 'https://rrtechlabs.web.app/#about');
});

test('buildLegalFaqSchema outputs valid FAQPage schema with Question entries', () => {
  const schema = buildLegalFaqSchema([
    {
      question: 'Are RR Tech Labs apps offline?',
      answer: 'Yes, core tools operate 100% locally on your device.',
    },
  ]);
  assert.equal(schema['@type'], 'FAQPage');
  assert.equal(schema.mainEntity.length, 1);
  assert.equal(schema.mainEntity[0]['@type'], 'Question');
  assert.equal(schema.mainEntity[0].acceptedAnswer['@type'], 'Answer');
});
