import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildStudioEmbedSnippet,
  buildStudioInquiryTransferDraft,
  CAMERA_ANGLE_PRESETS,
  computeKeyLightPosition,
  kelvinToStudioColors,
  MATERIAL_FINISHES,
  parseSavedLook,
  pickSupportedVideoMimeType,
  serializeSavedLook,
} from './studioFeatures';

test('MATERIAL_FINISHES defines all 4 metallic/glass/neon presets', () => {
  assert.deepEqual(
    MATERIAL_FINISHES.map((f) => f.labelEn),
    ['Royal Gold', 'Cyber Titanium', 'Emerald Glass', 'Obsidian Neon']
  );
});

test('kelvinToStudioColors clamps 3200K warm gold to 9000K icy cyan', () => {
  const warm = kelvinToStudioColors(2000);
  const cool = kelvinToStudioColors(12000);
  assert.equal(warm.clampedK, 3200);
  assert.equal(cool.clampedK, 9000);
  assert.equal(warm.keyHex, '#ffbe76');
  assert.equal(cool.rimHex, '#22d3ee');
});

test('computeKeyLightPosition computes 360 degree coordinates accurately', () => {
  const deg0 = computeKeyLightPosition(0, 5, 4);
  const deg90 = computeKeyLightPosition(90, 5, 4);
  assert.equal(deg0.x, 5);
  assert.equal(deg0.z, 0);
  assert.equal(deg0.y, 4);
  assert.ok(Math.abs(deg90.x) < 0.01);
  assert.equal(deg90.z, 5);
});

test('CAMERA_ANGLE_PRESETS defines Front, Top, Hero 45°, and Auto Orbit', () => {
  assert.deepEqual(
    CAMERA_ANGLE_PRESETS.map((p) => p.labelEn),
    ['Front', 'Top', 'Hero 45°', 'Auto Orbit']
  );
  assert.equal(CAMERA_ANGLE_PRESETS[3].autoRotate, true);
});

test('serializeSavedLook and parseSavedLook round-trip studio state cleanly', () => {
  const sampleThumb = 'data:image/jpeg;base64,/9j/4AAQSkZJRg==';
  const raw = serializeSavedLook({
    modelId: 'quantum-dna',
    brandName: 'Verma Studio',
    finishId: 'cyber-titanium',
    colorTempK: 7600,
    keyLightDeg: 135,
    cameraPreset: 'hero-45',
    explodedPct: 40,
    savedAt: '2026-12-28',
    thumbnailDataUrl: sampleThumb,
  });
  const parsed = parseSavedLook(raw);
  assert.ok(parsed);
  assert.equal(parsed.modelId, 'quantum-dna');
  assert.equal(parsed.brandName, 'Verma Studio');
  assert.equal(parsed.colorTempK, 7600);
  assert.equal(parsed.thumbnailDataUrl, sampleThumb);

  const sanitized = parseSavedLook(
    JSON.stringify({
      modelId: 'rr-crown',
      thumbnailDataUrl: 'javascript:alert(1)',
    })
  );
  assert.ok(sanitized);
  assert.equal(sanitized.thumbnailDataUrl, undefined);

  assert.equal(parseSavedLook('invalid-json'), null);
});

test('buildStudioEmbedSnippet escapes HTML and includes brand & finish', () => {
  const html = buildStudioEmbedSnippet({
    modelId: 'rr-crown',
    modelName: 'RR Sovereign Crown Core',
    brandName: 'Aarav <Studio>',
    finishLabel: 'Royal Gold',
    colorTempK: 4200,
  });
  assert.ok(html.includes('Aarav &lt;Studio&gt;'));
  assert.ok(html.includes('Royal Gold'));
  assert.ok(html.includes('4200K'));
});

test('buildStudioInquiryTransferDraft formats email, WhatsApp URL, and requirement copy', () => {
  const draft = buildStudioInquiryTransferDraft(
    {
      modelId: 'rr-crown',
      modelName: 'RR Sovereign Crown Core',
      brandName: 'Raj Jewellers',
      finishLabel: 'Royal Gold',
      colorTempK: 3600,
    },
    'en'
  );
  assert.ok(draft.mailtoHref.startsWith('mailto:royalrajawat247@gmail.com?subject='));
  assert.ok(draft.whatsappHref.includes('https%3A%2F%2Fwhatsapp.com%2Fchannel%2F0029VbAJ6Hf7j6gE2eUF6a2Z'));
  assert.ok(draft.requirementText.includes('Raj Jewellers'));
  assert.ok(draft.requirementText.includes('Royal Gold'));
});

test('pickSupportedVideoMimeType selects best available webm codec', () => {
  assert.equal(
    pickSupportedVideoMimeType((m) => m === 'video/webm;codecs=vp8'),
    'video/webm;codecs=vp8'
  );
  assert.equal(pickSupportedVideoMimeType(() => false), '');
});
