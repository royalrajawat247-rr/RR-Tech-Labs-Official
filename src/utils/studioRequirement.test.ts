import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUDGET_TIER_OPTIONS,
  buildStudioMailtoUrl,
  formatBudgetTierLabel,
  formatStudioBrief,
  resolveBudgetTier,
} from './studioRequirement';

test('BUDGET_TIER_OPTIONS defines Starter, Professional, and Enterprise tiers', () => {
  assert.deepEqual(
    BUDGET_TIER_OPTIONS.map((t) => t.id),
    ['starter', 'professional', 'enterprise']
  );
  assert.deepEqual(
    BUDGET_TIER_OPTIONS.map((t) => t.en),
    ['Starter', 'Professional', 'Enterprise']
  );
  assert.equal(resolveBudgetTier('enterprise').scopeEn, 'Custom Flagship');
  assert.equal(formatBudgetTierLabel('professional', 'en'), 'Professional (Full Suite + 3D)');
  assert.equal(formatBudgetTierLabel('starter', 'hi'), 'स्टार्टर (कोर लॉन्च)');
});

test('buildStudioMailtoUrl and formatStudioBrief include selected budget tier and omit fixed prices', () => {
  const input = {
    projectFor: 'Clinic / Service',
    budgetTier: 'professional' as const,
    timeline: 'This Week',
    idea: 'Interactive 3D clinic showcase',
    activeModelName: 'RR Crown Gyro Core',
  };

  const mailto = buildStudioMailtoUrl(input);
  assert.ok(mailto.startsWith('mailto:royalrajawat247@gmail.com?subject='));
  const decoded = decodeURIComponent(mailto);
  assert.match(decoded, /Professional/);
  assert.match(decoded, /Budget Tier: Professional \(Full Suite \+ 3D\)/);
  assert.match(decoded, /Clinic \/ Service/);
  assert.match(decoded, /Interactive 3D clinic showcase/);
  assert.match(decoded, /RR Crown Gyro Core/);
  assert.ok(!decoded.includes('₹'));

  const brief = formatStudioBrief(input);
  assert.match(brief, /• Budget Tier: Professional \(Full Suite \+ 3D\)/);
  assert.match(brief, /• Timeline: This Week/);
  assert.match(brief, /• Custom Idea: Interactive 3D clinic showcase/);
  assert.ok(!brief.includes('₹'));
});
