import type * as THREE from 'three';
import {
  createOrbitingParticles,
  type StudioAnimateFn,
} from './materials';
import {
  createRrCrownCore,
  createDnaReactor,
  createCelestialAstrolabe,
  createHolographicEarth,
  createNeuralLotusCore,
} from './modelsPart1';
import {
  createWormholeVortex,
  createFusionReactor,
  createSriYantra,
  createSpiralNebula,
  createDiamondPrism,
} from './modelsPart2';

export type StudioModelId =
  | 'rr-crown'
  | 'quantum-dna'
  | 'celestial-astrolabe'
  | 'holo-earth'
  | 'neural-lotus'
  | 'wormhole-vortex'
  | 'fusion-reactor'
  | 'sri-yantra'
  | 'spiral-nebula'
  | 'diamond-prism';

export interface StudioModelMeta {
  id: StudioModelId;
  indexLabel: string;
  name: string;
  subtitle: string;
}

export const STUDIO_MODELS: StudioModelMeta[] = [
  {
    id: 'rr-crown',
    indexLabel: '01',
    name: 'RR Sovereign Crown Core',
    subtitle: 'Interlocking metallic gold & neon purple gyro rings around the 3D RR crown',
  },
  {
    id: 'quantum-dna',
    indexLabel: '02',
    name: 'Quantum DNA Double-Helix',
    subtitle: 'Luminous twisting purple & cyan energy strands inside a golden ring',
  },
  {
    id: 'celestial-astrolabe',
    indexLabel: '03',
    name: 'Celestial Astrolabe Sphere',
    subtitle: '5 Concentric rotating golden & cyan astronomical rings with glowing star nodes',
  },
  {
    id: 'holo-earth',
    indexLabel: '04',
    name: 'Holographic Earth & Orbital Satellites',
    subtitle: 'Glowing wireframe planet surrounded by multi-axis golden satellite orbits',
  },
  {
    id: 'neural-lotus',
    indexLabel: '05',
    name: 'Cybernetic Neural Lotus Core',
    subtitle: 'Layered glowing purple & gold geometric petals rotating in 3D space',
  },
  {
    id: 'wormhole-vortex',
    indexLabel: '06',
    name: 'Hyper-Space Wormhole Vortex',
    subtitle: 'Concentric glowing neon-cyan & gold energy rings tunneling in 3D',
  },
  {
    id: 'fusion-reactor',
    indexLabel: '07',
    name: 'Atomic Fusion Reactor',
    subtitle: 'High-speed orbiting electron rings around a glowing sapphire & gold core',
  },
  {
    id: 'sri-yantra',
    indexLabel: '08',
    name: 'Sacred Sri-Yantra 3D Geometry',
    subtitle: 'Intricate interlocking golden & neon-violet 3D sacred geometric pyramids',
  },
  {
    id: 'spiral-nebula',
    indexLabel: '09',
    name: 'Galactic Spiral Nebula Core',
    subtitle: '3D Swirling golden stardust arms orbiting a luminous purple core',
  },
  {
    id: 'diamond-prism',
    indexLabel: '10',
    name: 'Diamond Matrix Prism',
    subtitle: 'Faceted glowing cyan crystal suspended inside triple golden gimbal rings',
  },
];

const MODEL_PARTICLE_COLORS: Record<StudioModelId, number> = {
  'rr-crown': 0xc084fc,
  'quantum-dna': 0x2dd4bf,
  'celestial-astrolabe': 0xfbbf24,
  'holo-earth': 0x22d3ee,
  'neural-lotus': 0xa855f7,
  'wormhole-vortex': 0x38bdf8,
  'fusion-reactor': 0x22d3ee,
  'sri-yantra': 0xfbbf24,
  'spiral-nebula': 0xc084fc,
  'diamond-prism': 0x38bdf8,
};

export function buildStudioModel(
  modelId: StudioModelId,
  isSoftwareGl: boolean
): THREE.Group {
  let group: THREE.Group;
  switch (modelId) {
    case 'rr-crown':
      group = createRrCrownCore(isSoftwareGl);
      break;
    case 'quantum-dna':
      group = createDnaReactor(isSoftwareGl);
      break;
    case 'celestial-astrolabe':
      group = createCelestialAstrolabe(isSoftwareGl);
      break;
    case 'holo-earth':
      group = createHolographicEarth(isSoftwareGl);
      break;
    case 'neural-lotus':
      group = createNeuralLotusCore(isSoftwareGl);
      break;
    case 'wormhole-vortex':
      group = createWormholeVortex(isSoftwareGl);
      break;
    case 'fusion-reactor':
      group = createFusionReactor(isSoftwareGl);
      break;
    case 'sri-yantra':
      group = createSriYantra(isSoftwareGl);
      break;
    case 'spiral-nebula':
      group = createSpiralNebula(isSoftwareGl);
      break;
    case 'diamond-prism':
    default:
      group = createDiamondPrism(isSoftwareGl);
      break;
  }

  const particles = createOrbitingParticles(80, 1.75, 2.9, MODEL_PARTICLE_COLORS[modelId]);
  group.add(particles);

  const innerAnimate = group.userData.animate as StudioAnimateFn | undefined;
  group.userData.animate = ((elapsed, dt, speed) => {
    if (innerAnimate) {
      innerAnimate(elapsed, dt, speed);
    }
    particles.rotation.y += dt * (0.08 + speed * 0.08);
  }) as StudioAnimateFn;

  return group;
}

export { createDiamondPrism as createFuturisticCore };
export { disposeObject3D } from './materials';
