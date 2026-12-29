import * as THREE from 'three';
import type { SmoothnessSceneId, SmoothnessSceneSpec } from '../utils/projectEstimator';

export type SmoothnessAnimateFn = (elapsed: number, dt: number, speed: number) => void;

export interface AmbientBackdropController {
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  setColors: (spec: SmoothnessSceneSpec) => void;
  update: (elapsed: number) => void;
}

/**
 * Creates a GPU-light screen-space shader backdrop rendering #000000 AMOLED black
 * with soft overhead key light and subtle floor reflection pools.
 */
export function createAmbientDepthBackdrop(
  initialSpec: SmoothnessSceneSpec
): AmbientBackdropController {
  const material = new THREE.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(initialSpec.bgPrimaryHex) },
      uColorB: { value: new THREE.Color(initialSpec.bgSecondaryHex) },
      uColorC: { value: new THREE.Color(initialSpec.bgAccentHex) },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.9999, 1.0);
      }
    `,
    fragmentShader: `
      precision mediump float;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform vec3 uColorC;

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float t = uTime * 0.35;

        vec2 c1 = vec2(cos(t * 0.8) * 0.45, sin(t * 0.6) * 0.35);
        vec2 c2 = vec2(cos(t * 0.5 + 2.0) * 0.55, sin(t * 0.7 + 1.2) * 0.4);

        float g1 = exp(-dot(p - c1, p - c1) * 2.4);
        float g2 = exp(-dot(p - c2, p - c2) * 2.8);

        // AMOLED #000000 base with soft overhead studio vignette & floor reflection
        float vignette = smoothstep(1.4, 0.1, length(p));
        vec3 glow = uColorA * (g1 * 0.28) + uColorB * (g2 * 0.24);
        vec3 col = glow * (0.4 + 0.6 * vignette);

        // Subtle reflection gradient on floor plane
        if (p.y < -0.2) {
          col += uColorC * ((-p.y - 0.2) * 0.12);
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const geo = new THREE.PlaneGeometry(2, 2);
  const mesh = new THREE.Mesh(geo, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  mesh.userData.isBackdrop = true;

  return {
    mesh,
    material,
    setColors: (spec) => {
      material.uniforms.uColorA.value.set(spec.bgPrimaryHex);
      material.uniforms.uColorB.value.set(spec.bgSecondaryHex);
      material.uniforms.uColorC.value.set(spec.bgAccentHex);
    },
    update: (elapsed) => {
      material.uniforms.uTime.value = elapsed;
    },
  };
}

function makeMetal(color: number, roughness = 0.18, metalness = 0.9): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    metalness,
    roughness,
  });
}

function makeDarkGlass(): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: 0x0e1018,
    metalness: 0.1,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    transparent: true,
    opacity: 0.92,
  });
}

// Helper to create crisp high-DPI canvas textures for hardware screens
function createScreenTexture(drawFn: (ctx: CanvasRenderingContext2D, w: number, h: number) => void, width = 512, height = 512): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    drawFn(ctx, width, height);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * 1. Flagship Phone UI: Thin anodized-titanium smartphone frame displaying a razor-sharp dark business app screen.
 */
function buildFlagshipPhone(): THREE.Group {
  const root = new THREE.Group();

  const bodyMat = makeMetal(0x1e293b, 0.22, 0.85); // titanium dark grey
  const bezelMat = makeMetal(0x0f172a, 0.15, 0.9);
  const glassMat = makeDarkGlass();

  // Phone chassis box
  const phoneGeo = new THREE.BoxGeometry(1.2, 2.4, 0.12);
  const phone = new THREE.Mesh(phoneGeo, bodyMat);

  // Screen texture
  const screenTex = createScreenTexture((ctx, w, h) => {
    ctx.fillStyle = '#03010a';
    ctx.fillRect(0, 0, w, h);

    // Header gradient banner
    const grad = ctx.createLinearGradient(0, 0, w, 120);
    grad.addColorStop(0, '#1e1b4b');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, 120);

    // Status bar
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText('9:41', 36, 44);
    ctx.fillStyle = '#34d399';
    ctx.fillText('5G • 100%', w - 130, 44);

    // Title
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 28px system-ui, sans-serif';
    ctx.fillText('RR Tech Labs Portal', 36, 92);

    // Service row 1
    ctx.fillStyle = '#111827';
    ctx.roundRect(30, 140, w - 60, 80, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText('Digital Business Card', 54, 180);
    ctx.fillStyle = '#9ca3af';
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillText('Shop info, map & direct WhatsApp', 54, 206);

    // Service row 2
    ctx.fillStyle = '#111827';
    ctx.roundRect(30, 236, w - 60, 80, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#c084fc';
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText('Catalog & Rate List', 54, 276);
    ctx.fillStyle = '#9ca3af';
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillText('Instant 2x2 grid & direct order', 54, 302);

    // Service row 3
    ctx.fillStyle = '#111827';
    ctx.roundRect(30, 332, w - 60, 80, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText('Appointment Kiosk', 54, 372);
    ctx.fillStyle = '#9ca3af';
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillText('Live slot booking & lead sync', 54, 398);

    // Action Button
    const btnGrad = ctx.createLinearGradient(30, 438, w - 30, 438);
    btnGrad.addColorStop(0, '#38bdf8');
    btnGrad.addColorStop(0.5, '#c084fc');
    btnGrad.addColorStop(1, '#fb923c');
    ctx.fillStyle = btnGrad;
    ctx.roundRect(30, 434, w - 60, 56, 18);
    ctx.fill();
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Request Custom Quote • 1 Tap', w / 2, 470);
    ctx.textAlign = 'left';
  }, 512, 540);

  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
  const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 2.3), screenMat);
  screenPlane.position.z = 0.062;

  // Rear camera bump
  const bumpMat = makeMetal(0x020617, 0.1, 0.95);
  const bump = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.02), bumpMat);
  bump.position.set(0.32, 0.94, -0.07);

  root.add(phone, screenPlane, bump);
  root.rotation.y = 0.3;

  root.userData.animate = ((elapsed: number, dt: number, speed: number) => {
    const s = Math.max(0.15, speed);
    root.rotation.y += dt * 0.6 * s;
    root.position.y = Math.sin(elapsed * 1.8 * s) * 0.06;
  }) as SmoothnessAnimateFn;

  return root;
}

/**
 * 2. NFC Smart Card: Realistic ISO-ratio matte-black brushed-metal card with gold chamfered edge and QR back.
 */
function buildNfcCard(): THREE.Group {
  const root = new THREE.Group();

  const cardGeo = new THREE.BoxGeometry(2.1, 1.34, 0.04);
  const cardMat = makeMetal(0x0b0f19, 0.25, 0.85);

  const frontTex = createScreenTexture((ctx, w, h) => {
    ctx.fillStyle = '#080c14';
    ctx.fillRect(0, 0, w, h);

    // Gold border chamfer
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, w - 24, h - 24);

    // Chip icon
    ctx.fillStyle = '#fbbf24';
    ctx.roundRect(50, 60, 72, 54, 8);
    ctx.fill();

    // NFC wave
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(w - 75, 87, 24, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();

    // Brand & Name
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.fillText('RR TECH LABS', 50, 165);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText('Royal Rajawat • Founder', 50, 198);

    ctx.fillStyle = '#9ca3af';
    ctx.font = '15px system-ui, sans-serif';
    ctx.fillText('Smart NFC Contact & Web App Hub', 50, 226);
  }, 512, 320);

  const backTex = createScreenTexture((ctx, w, h) => {
    ctx.fillStyle = '#080c14';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 4;
    ctx.strokeRect(12, 12, w - 24, h - 24);

    // QR Code simulation box
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(50, 45, 140, 140);
    ctx.fillStyle = '#000000';
    ctx.fillRect(65, 60, 45, 45);
    ctx.fillRect(130, 60, 45, 45);
    ctx.fillRect(65, 125, 45, 45);
    ctx.fillRect(120, 120, 25, 25);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillText('Scan to Open Hub', 215, 85);

    ctx.fillStyle = '#34d399';
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillText('royalrajawat247@gmail.com', 215, 125);

    ctx.fillStyle = '#fb923c';
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillText('instagram.com/rrtechlabs_official', 215, 155);
  }, 512, 320);

  const materials = [
    cardMat, // right
    cardMat, // left
    cardMat, // top
    cardMat, // bottom
    new THREE.MeshBasicMaterial({ map: frontTex }), // front
    new THREE.MeshBasicMaterial({ map: backTex }),  // back
  ];

  const cardMesh = new THREE.Mesh(cardGeo, materials);
  root.add(cardMesh);

  root.userData.animate = ((elapsed: number, dt: number, speed: number) => {
    const s = Math.max(0.15, speed);
    root.rotation.y += dt * 0.8 * s;
    root.rotation.x = Math.sin(elapsed * 1.5 * s) * 0.12;
  }) as SmoothnessAnimateFn;

  return root;
}

/**
 * 3. POS Billing Unit: Compact countertop thermal receipt printer with upright flat white GST receipt sheet.
 */
function buildPosPrinter(): THREE.Group {
  const root = new THREE.Group();

  const bodyMat = makeMetal(0x1e293b, 0.25, 0.8);
  const baseGeo = new THREE.BoxGeometry(1.4, 0.8, 1.2);
  const base = new THREE.Mesh(baseGeo, bodyMat);
  base.position.y = -0.3;

  // Receipt paper upright sheet
  const receiptTex = createScreenTexture((ctx, w, h) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#000000';
    ctx.font = 'bold 24px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('RR TECH LABS POS', w / 2, 45);

    ctx.font = '14px monospace';
    ctx.fillText('Bill #RR-2026-8849', w / 2, 75);
    ctx.fillText('--------------------------------', w / 2, 95);

    ctx.textAlign = 'left';
    ctx.fillText('1. Digital NFC Card     ₹1,299', 30, 130);
    ctx.fillText('2. Catalog Web App      ₹2,500', 30, 160);
    ctx.fillText('3. GST (18% Incl.)        ₹683', 30, 190);

    ctx.fillText('--------------------------------', 30, 215);
    ctx.font = 'bold 20px monospace';
    ctx.fillText('TOTAL PAID:           ₹4,482', 30, 250);

    ctx.textAlign = 'center';
    ctx.font = '14px monospace';
    ctx.fillText('Thank you for your business!', w / 2, 305);
  }, 400, 360);

  const receiptPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.9, 0.8),
    new THREE.MeshBasicMaterial({ map: receiptTex, side: THREE.DoubleSide })
  );
  receiptPlane.position.set(0, 0.48, -0.1);
  receiptPlane.rotation.x = -0.25;

  root.add(base, receiptPlane);

  root.userData.animate = ((elapsed: number, dt: number, speed: number) => {
    const s = Math.max(0.15, speed);
    root.rotation.y += dt * 0.5 * s;
  }) as SmoothnessAnimateFn;

  return root;
}

/**
 * 4. Studio Laptop View: Sleek hinged dark aluminum laptop showing a crisp live analytics & booking dashboard.
 */
function buildStudioLaptop(): THREE.Group {
  const root = new THREE.Group();

  const alumMat = makeMetal(0x334155, 0.2, 0.9);

  // Keyboard deck
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 1.2), alumMat);
  deck.position.y = -0.3;

  // Screen lid group hinged at back
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, -0.27, -0.6);
  lidGroup.rotation.x = -0.45;

  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.2, 0.05), alumMat);
  lid.position.set(0, 0.6, 0);

  const dashTex = createScreenTexture((ctx, w, h) => {
    ctx.fillStyle = '#03010a';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 24px system-ui, sans-serif';
    ctx.fillText('RR Tech Labs Analytics & Bookings', 36, 50);

    // Metric box 1
    ctx.fillStyle = '#111827';
    ctx.roundRect(36, 80, 200, 100, 12);
    ctx.fill();
    ctx.fillStyle = '#9ca3af';
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillText('Total App Downloads', 52, 115);
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 32px system-ui, sans-serif';
    ctx.fillText('1,480', 52, 158);

    // Metric box 2
    ctx.fillStyle = '#111827';
    ctx.roundRect(260, 80, 212, 100, 12);
    ctx.fill();
    ctx.fillStyle = '#9ca3af';
    ctx.font = '16px system-ui, sans-serif';
    ctx.fillText('WebGL Model Views', 276, 115);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 32px system-ui, sans-serif';
    ctx.fillText('3,920', 276, 158);

    // Chart mock
    ctx.fillStyle = '#111827';
    ctx.roundRect(36, 204, 436, 130, 12);
    ctx.fill();
    ctx.strokeStyle = '#c084fc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(60, 300);
    ctx.lineTo(140, 260);
    ctx.lineTo(220, 280);
    ctx.lineTo(300, 230);
    ctx.lineTo(380, 245);
    ctx.lineTo(440, 220);
    ctx.stroke();
  }, 512, 360);

  const screenPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.7, 1.1),
    new THREE.MeshBasicMaterial({ map: dashTex })
  );
  screenPlane.position.set(0, 0.6, 0.03);

  lidGroup.add(lid, screenPlane);
  root.add(deck, lidGroup);

  root.userData.animate = ((elapsed: number, dt: number, speed: number) => {
    const s = Math.max(0.15, speed);
    root.rotation.y += dt * 0.55 * s;
  }) as SmoothnessAnimateFn;

  return root;
}

/**
 * 5. Counter QR Stand: Thick smoked-acrylic tabletop display stand anchored in a brushed-brass base slot.
 */
function buildCounterQr(): THREE.Group {
  const root = new THREE.Group();

  const brassMat = makeMetal(0xd97706, 0.25, 0.9);
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.12, 0.6), brassMat);
  base.position.y = -0.55;

  const acrylicMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    transparent: true,
    opacity: 0.85,
    roughness: 0.1,
    metalness: 0.2,
  });
  const stand = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.1, 0.06), acrylicMat);

  const qrTex = createScreenTexture((ctx, w, h) => {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 28px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCAN TO OPEN WEB APP', w / 2, 60);

    // QR box
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(w / 2 - 90, 95, 180, 180);
    ctx.fillStyle = '#000000';
    ctx.fillRect(w / 2 - 75, 110, 55, 55);
    ctx.fillRect(w / 2 + 20, 110, 55, 55);
    ctx.fillRect(w / 2 - 75, 205, 55, 55);
    ctx.fillRect(w / 2 + 5, 190, 40, 40);

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.fillText('RR Tech Labs • Instant PWA', w / 2, 315);
  }, 400, 360);

  const qrPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.92, 1.0),
    new THREE.MeshBasicMaterial({ map: qrTex })
  );
  qrPlane.position.z = 0.035;

  root.add(base, stand, qrPlane);

  root.userData.animate = ((elapsed: number, dt: number, speed: number) => {
    const s = Math.max(0.15, speed);
    root.rotation.y += dt * 0.7 * s;
  }) as SmoothnessAnimateFn;

  return root;
}

/**
 * 6. Smart Kiosk Display: Slim vertical dark-steel digital rate-list / appointment kiosk screen.
 */
function buildSmartKiosk(): THREE.Group {
  const root = new THREE.Group();

  const steelMat = makeMetal(0x1e293b, 0.2, 0.9);
  const kioskGeo = new THREE.BoxGeometry(1.1, 2.3, 0.18);
  const kiosk = new THREE.Mesh(kioskGeo, steelMat);

  const kioskTex = createScreenTexture((ctx, w, h) => {
    ctx.fillStyle = '#03010a';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#c084fc';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.fillText('RR TECH LABS KIOSK', 36, 50);

    ctx.fillStyle = '#38bdf8';
    ctx.font = '18px system-ui, sans-serif';
    ctx.fillText('Live Appointment & Rate Terminal', 36, 80);

    // Rows
    const services = [
      { name: '1. Digital Business Card', price: '₹999' },
      { name: '2. Catalog Rate-List App', price: '₹2,500' },
      { name: '3. Custom Clinic Portal', price: '₹4,500' },
      { name: '4. AI Billing & Khata', price: '₹3,200' },
    ];

    let y = 130;
    for (const s of services) {
      ctx.fillStyle = '#111827';
      ctx.roundRect(30, y, w - 60, 65, 12);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 18px system-ui, sans-serif';
      ctx.fillText(s.name, 48, y + 38);

      ctx.fillStyle = '#34d399';
      ctx.font = 'bold 18px system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(s.price, w - 48, y + 38);
      ctx.textAlign = 'left';

      y += 80;
    }

    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Touch Screen to Book Visit', w / 2, 470);
    ctx.textAlign = 'left';
  }, 512, 540);

  const screenPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.0, 2.2),
    new THREE.MeshBasicMaterial({ map: kioskTex })
  );
  screenPlane.position.z = 0.095;

  root.add(kiosk, screenPlane);

  root.userData.animate = ((elapsed: number, dt: number, speed: number) => {
    const s = Math.max(0.15, speed);
    root.rotation.y += dt * 0.55 * s;
  }) as SmoothnessAnimateFn;

  return root;
}

export function buildSmoothnessScene(
  sceneId: SmoothnessSceneId,
  isSoftwareGl: boolean
): THREE.Group {
  switch (sceneId) {
    case 'flagship-phone':
      return buildFlagshipPhone();
    case 'nfc-card':
      return buildNfcCard();
    case 'pos-printer':
      return buildPosPrinter();
    case 'studio-laptop':
      return buildStudioLaptop();
    case 'counter-qr':
      return buildCounterQr();
    case 'smart-kiosk':
    default:
      return buildSmartKiosk();
  }
}
