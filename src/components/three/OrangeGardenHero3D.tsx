import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  createManagedRenderer,
  disposeThreeScene,
  shouldDisableHeavy3D,
  startPacedLoop,
} from './threeUtils';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();
const _targetVec = new THREE.Vector3();

interface MoteSpec {
  baseX: number;
  baseY: number;
  baseZ: number;
  speed: number;
  phase: number;
  radius: number;
}

interface ButterflyActor {
  group: THREE.Group;
  leftFore: THREE.Mesh;
  rightFore: THREE.Mesh;
  leftHind: THREE.Mesh;
  rightHind: THREE.Mesh;
  origin: THREE.Vector3;
  phase: number;
  speed: number;
  flapSpeed: number;
  orbitX: number;
  orbitY: number;
  orbitZ: number;
}

interface DeerActor {
  group: THREE.Group;
  neckPivot: THREE.Group;
  headPivot: THREE.Group;
  leftEar: THREE.Mesh;
  rightEar: THREE.Mesh;
  tail: THREE.Mesh;
  upperLegs: THREE.Group[];
  lowerLegs: THREE.Group[];
  baseX: number;
  baseZ: number;
  baseRotY: number;
  phase: number;
  walks: boolean;
  walkRadius: number;
  walkSpeed: number;
}

interface RabbitActor {
  group: THREE.Group;
  headGroup: THREE.Group;
  leftEar: THREE.Mesh;
  rightEar: THREE.Mesh;
  baseX: number;
  baseZ: number;
  baseRotY: number;
  phase: number;
  hops: boolean;
  hopRadius: number;
  hopSpeed: number;
}

function createSeededRand(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Soft radial shadow disc placed flush beneath each geometric actor */
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    4,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, 'rgba(20, 6, 1, 0.5)');
  grad.addColorStop(0.55, 'rgba(20, 6, 1, 0.2)');
  grad.addColorStop(1, 'rgba(20, 6, 1, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function flatMat(color: string, roughness = 0.62, metalness = 0.08): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    flatShading: true,
  });
}

/**
 * Minimalist geometric faceted deer (low-poly origami aesthetic).
 * Head faces +X in local space; legs pivot cleanly so hooves sit flush on y = 0.
 */
function createGeometricDeer(
  config: {
    bodyHex: string;
    accentHex: string;
    bellyHex: string;
    hasAntlers: boolean;
    scale: number;
  },
  shadowTex: THREE.CanvasTexture
): DeerActor {
  const group = new THREE.Group();
  group.scale.setScalar(config.scale);

  const bodyMat = flatMat(config.bodyHex, 0.58, 0.08);
  const accentMat = flatMat(config.accentHex, 0.52, 0.12);
  const bellyMat = flatMat(config.bellyHex, 0.72, 0.02);
  const hoofMat = flatMat('#2B160C', 0.48, 0.18);
  const antlerMat = flatMat('#F2DEC3', 0.5, 0.12);

  // Subtle grounded contact shadow
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 1.05),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.7,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0.05, 0.008, 0);
  group.add(shadow);

  // Faceted angular torso (center chest + hip blocks)
  const chest = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), bodyMat);
  chest.scale.set(1.05, 0.92, 0.72);
  chest.position.set(0.32, 1.15, 0);
  chest.castShadow = true;
  group.add(chest);

  const midBody = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.34, 0.85, 6), bodyMat);
  midBody.rotation.z = Math.PI / 2;
  midBody.scale.set(1, 1, 0.82);
  midBody.position.set(0.0, 1.14, 0);
  midBody.castShadow = true;
  group.add(midBody);

  const hip = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 0), accentMat);
  hip.scale.set(0.95, 0.88, 0.72);
  hip.position.set(-0.42, 1.13, 0);
  hip.castShadow = true;
  group.add(hip);

  // Clean belly diamond underside
  const belly = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), bellyMat);
  belly.scale.set(1.6, 0.45, 0.72);
  belly.position.set(-0.02, 0.96, 0);
  group.add(belly);

  // Minimal triangular tail
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.28, 4), bellyMat);
  tail.position.set(-0.74, 1.14, 0);
  tail.rotation.z = 1.9;
  group.add(tail);

  // Geometric articulated legs (4-sided tapered prisms resting on y = 0)
  const legSpecs: [number, number, boolean][] = [
    [0.44, 0.17, true],
    [0.44, -0.17, true],
    [-0.44, 0.17, false],
    [-0.44, -0.17, false],
  ];
  const upperLegs: THREE.Group[] = [];
  const lowerLegs: THREE.Group[] = [];

  for (const [lx, lz, isFront] of legSpecs) {
    const upperPivot = new THREE.Group();
    upperPivot.position.set(lx, 1.0, lz);

    const upperLen = 0.5;
    const upperMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(isFront ? 0.085 : 0.105, 0.058, upperLen, 4),
      isFront ? bodyMat : accentMat
    );
    upperMesh.position.y = -upperLen / 2;
    upperMesh.rotation.y = Math.PI / 4;
    upperMesh.castShadow = true;
    upperPivot.add(upperMesh);

    const lowerPivot = new THREE.Group();
    lowerPivot.position.set(0, -upperLen, 0);

    const lowerLen = 0.46;
    const lowerMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.036, lowerLen, 4),
      bodyMat
    );
    lowerMesh.position.y = -lowerLen / 2;
    lowerMesh.rotation.y = Math.PI / 4;
    lowerMesh.castShadow = true;
    lowerPivot.add(lowerMesh);

    const hoof = new THREE.Mesh(
      new THREE.CylinderGeometry(0.044, 0.054, 0.06, 4),
      hoofMat
    );
    hoof.position.y = -lowerLen - 0.01;
    hoof.rotation.y = Math.PI / 4;
    lowerPivot.add(hoof);

    upperPivot.add(lowerPivot);
    group.add(upperPivot);
    upperLegs.push(upperPivot);
    lowerLegs.push(lowerPivot);
  }

  // Faceted neck pivot
  const neckPivot = new THREE.Group();
  neckPivot.position.set(0.54, 1.24, 0);
  const neckMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.24, 0.72, 5),
    bodyMat
  );
  neckMesh.position.set(0.15, 0.28, 0);
  neckMesh.rotation.z = -0.45;
  neckMesh.castShadow = true;
  neckPivot.add(neckMesh);

  // Geometric diamond head & snout
  const headPivot = new THREE.Group();
  headPivot.position.set(0.32, 0.56, 0);

  const cranium = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), accentMat);
  cranium.scale.set(1.25, 0.92, 0.78);
  cranium.castShadow = true;
  headPivot.add(cranium);

  const snout = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.34, 4), bodyMat);
  snout.rotation.z = -Math.PI / 2 - 0.14;
  snout.rotation.x = Math.PI / 4;
  snout.position.set(0.24, -0.04, 0);
  headPivot.add(snout);

  const nose = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), hoofMat);
  nose.position.set(0.4, -0.06, 0);
  headPivot.add(nose);

  // Minimal triangular geometric ears
  const earGeo = new THREE.ConeGeometry(0.06, 0.24, 4);
  const leftEar = new THREE.Mesh(earGeo, bellyMat);
  leftEar.position.set(-0.08, 0.2, 0.14);
  leftEar.rotation.set(0.48, 0, 0.42);
  headPivot.add(leftEar);

  const rightEar = new THREE.Mesh(earGeo, bellyMat);
  rightEar.position.set(-0.08, 0.2, -0.14);
  rightEar.rotation.set(-0.48, 0, 0.42);
  headPivot.add(rightEar);

  // Sculptural minimalist geometric antlers (stag only)
  if (config.hasAntlers) {
    for (const side of [-1, 1]) {
      const antlerGroup = new THREE.Group();
      antlerGroup.position.set(-0.02, 0.14, side * 0.09);

      const mainBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.032, 0.56, 4),
        antlerMat
      );
      mainBeam.position.set(-0.05, 0.25, side * 0.1);
      mainBeam.rotation.set(side * 0.36, 0, 0.26);
      mainBeam.castShadow = true;
      antlerGroup.add(mainBeam);

      const tineA = new THREE.Mesh(
        new THREE.CylinderGeometry(0.011, 0.022, 0.26, 4),
        antlerMat
      );
      tineA.position.set(0.07, 0.26, side * 0.15);
      tineA.rotation.set(side * 0.22, 0, -0.62);
      antlerGroup.add(tineA);

      const tineB = new THREE.Mesh(
        new THREE.CylinderGeometry(0.011, 0.022, 0.3, 4),
        antlerMat
      );
      tineB.position.set(-0.08, 0.46, side * 0.22);
      tineB.rotation.set(side * 0.16, 0, -0.35);
      antlerGroup.add(tineB);

      const tineC = new THREE.Mesh(
        new THREE.CylinderGeometry(0.01, 0.018, 0.22, 4),
        antlerMat
      );
      tineC.position.set(-0.18, 0.38, side * 0.16);
      tineC.rotation.set(side * 0.45, 0, 0.72);
      antlerGroup.add(tineC);

      headPivot.add(antlerGroup);
    }
  }

  neckPivot.add(headPivot);
  group.add(neckPivot);

  return {
    group,
    neckPivot,
    headPivot,
    leftEar,
    rightEar,
    tail,
    upperLegs,
    lowerLegs,
    baseX: 0,
    baseZ: 0,
    baseRotY: 0,
    phase: 0,
    walks: false,
    walkRadius: 0,
    walkSpeed: 0,
  };
}

/**
 * Minimalist geometric faceted rabbit (low-poly origami aesthetic).
 * Faces +X in local space; rests flush on y = 0.
 */
function createGeometricRabbit(
  bodyHex: string,
  accentHex: string,
  scale: number,
  shadowTex: THREE.CanvasTexture
): RabbitActor {
  const group = new THREE.Group();
  group.scale.setScalar(scale);

  const bodyMat = flatMat(bodyHex, 0.62, 0.06);
  const accentMat = flatMat(accentHex, 0.68, 0.04);
  const noseMat = flatMat('#D97E6A', 0.45, 0.08);
  const tailMat = flatMat('#FFF6EC', 0.75, 0.02);

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 0.65),
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, 0.006, 0);
  group.add(shadow);

  // Crisp faceted body
  const torso = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 0), bodyMat);
  torso.scale.set(1.22, 0.88, 0.82);
  torso.position.set(-0.02, 0.28, 0);
  torso.castShadow = true;
  group.add(torso);

  // Faceted haunch for distinct seated rabbit silhouette
  const haunch = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), accentMat);
  haunch.scale.set(1.0, 0.9, 0.85);
  haunch.position.set(-0.18, 0.22, 0);
  haunch.castShadow = true;
  group.add(haunch);

  // Geometric cream cottontail
  const tail = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 0), tailMat);
  tail.position.set(-0.37, 0.24, 0);
  group.add(tail);

  // Minimal geometric paws sitting flush on y = 0
  const hindFootGeo = new THREE.BoxGeometry(0.22, 0.08, 0.09);
  for (const side of [-1, 1]) {
    const hind = new THREE.Mesh(hindFootGeo, accentMat);
    hind.position.set(-0.08, 0.04, side * 0.14);
    hind.castShadow = true;
    group.add(hind);
  }

  const frontFootGeo = new THREE.BoxGeometry(0.11, 0.1, 0.075);
  for (const side of [-1, 1]) {
    const front = new THREE.Mesh(frontFootGeo, bodyMat);
    front.position.set(0.2, 0.05, side * 0.09);
    front.castShadow = true;
    group.add(front);
  }

  // Faceted head group
  const headGroup = new THREE.Group();
  headGroup.position.set(0.24, 0.45, 0);

  const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.175, 0), bodyMat);
  head.scale.set(1.12, 0.95, 0.9);
  head.castShadow = true;
  headGroup.add(head);

  const nose = new THREE.Mesh(new THREE.OctahedronGeometry(0.032, 0), noseMat);
  nose.position.set(0.19, -0.02, 0);
  headGroup.add(nose);

  // Sharp angular origami ears
  const earGeo = new THREE.ConeGeometry(0.06, 0.42, 4);
  const leftEar = new THREE.Mesh(earGeo, accentMat);
  leftEar.position.set(-0.04, 0.27, 0.085);
  leftEar.rotation.set(0.18, Math.PI / 4, 0.24);
  leftEar.castShadow = true;
  headGroup.add(leftEar);

  const rightEar = new THREE.Mesh(earGeo, accentMat);
  rightEar.position.set(-0.04, 0.27, -0.085);
  rightEar.rotation.set(-0.18, Math.PI / 4, 0.24);
  rightEar.castShadow = true;
  headGroup.add(rightEar);

  group.add(headGroup);

  return {
    group,
    headGroup,
    leftEar,
    rightEar,
    baseX: 0,
    baseZ: 0,
    baseRotY: 0,
    phase: 0,
    hops: false,
    hopRadius: 0,
    hopSpeed: 0,
  };
}

/**
 * Minimalist completely flat 2D oval-winged butterfly using zero-thickness
 * smooth ShapeGeometry and unlit MeshBasicMaterial (no 3D depth, shading, or shadows).
 */
function createGeometricButterfly(
  foreHex: string,
  hindHex: string,
  accentHex: string
): Omit<
  ButterflyActor,
  'origin' | 'phase' | 'speed' | 'flapSpeed' | 'orbitX' | 'orbitY' | 'orbitZ'
> {
  const group = new THREE.Group();

  const foreMat = new THREE.MeshBasicMaterial({
    color: foreHex,
    side: THREE.DoubleSide,
  });

  const hindMat = new THREE.MeshBasicMaterial({
    color: hindHex,
    side: THREE.DoubleSide,
  });

  const bodyMat = new THREE.MeshBasicMaterial({
    color: accentHex,
    side: THREE.DoubleSide,
  });

  // Slim smooth flat oval body along +Z
  const bodyShape = new THREE.Shape();
  bodyShape.absellipse(0, 0, 0.022, 0.16, 0, Math.PI * 2, false, 0);
  const bodyGeo = new THREE.ShapeGeometry(bodyShape, 16);
  bodyGeo.rotateX(Math.PI / 2);
  const thorax = new THREE.Mesh(bodyGeo, bodyMat);
  thorax.position.y = 0.002;
  group.add(thorax);

  // Soft flat oval upper forewing (rounded classic butterfly lobe, leading edge toward +Z)
  const foreShape = new THREE.Shape();
  foreShape.moveTo(0, 0.03);
  foreShape.bezierCurveTo(0.14, 0.24, 0.44, 0.3, 0.46, 0.1);
  foreShape.bezierCurveTo(0.48, -0.05, 0.22, -0.1, 0, -0.04);
  foreShape.closePath();

  const foreGeo = new THREE.ShapeGeometry(foreShape, 20);
  foreGeo.rotateX(Math.PI / 2);

  // Soft smaller flat oval lower hindwing (rounded teardrop swept back along -Z)
  const hindShape = new THREE.Shape();
  hindShape.moveTo(0, -0.01);
  hindShape.bezierCurveTo(0.18, -0.03, 0.32, -0.14, 0.24, -0.27);
  hindShape.bezierCurveTo(0.16, -0.36, 0.03, -0.26, 0, -0.1);
  hindShape.closePath();

  const hindGeo = new THREE.ShapeGeometry(hindShape, 20);
  hindGeo.rotateX(Math.PI / 2);

  const rightFore = new THREE.Mesh(foreGeo, foreMat);
  rightFore.position.set(0.01, 0.001, 0.02);
  group.add(rightFore);

  const leftFore = new THREE.Mesh(foreGeo, foreMat);
  leftFore.scale.x = -1;
  leftFore.position.set(-0.01, 0.001, 0.02);
  group.add(leftFore);

  const rightHind = new THREE.Mesh(hindGeo, hindMat);
  rightHind.position.set(0.01, 0.0, 0.0);
  group.add(rightHind);

  const leftHind = new THREE.Mesh(hindGeo, hindMat);
  leftHind.scale.x = -1;
  leftHind.position.set(-0.01, 0.0, 0.0);
  group.add(leftHind);

  // Soft delicate curved flat antennae lines
  const antMat = new THREE.LineBasicMaterial({ color: accentHex });
  for (const side of [-1, 1]) {
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(side * 0.008, 0.002, 0.13),
      new THREE.Vector3(side * 0.04, 0.002, 0.22),
      new THREE.Vector3(side * 0.085, 0.002, 0.25)
    );
    const antGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(8));
    group.add(new THREE.Line(antGeo, antMat));
  }

  return { group, leftFore, rightFore, leftHind, rightHind };
}

/**
 * Plain dark burnt-orange minimalist geometric 3D stage with faceted
 * butterflies, deer (stag & doe), gentle rabbits, and drifting crystal motes.
 */
export function OrangeGardenHero3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(() => shouldDisableHeavy3D());

  useEffect(() => {
    if (fallbackMode) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    let isSoftware = false;
    try {
      const res = createManagedRenderer(container, {
        alpha: false,
        clearColor: 0x561905,
        clearAlpha: 1,
      });
      renderer = res.renderer;
      isSoftware = res.isSoftware;
    } catch {
      setFallbackMode(true);
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#561905');
    scene.fog = new THREE.FogExp2('#561905', 0.042);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.45;

    const camera = new THREE.PerspectiveCamera(
      40,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      65
    );
    camera.position.set(-0.4, 2.05, 10.6);
    camera.lookAt(1.3, 1.05, -0.5);

    // Crisp studio lighting that brings out clean geometric facets
    const hemi = new THREE.HemisphereLight('#FFD19E', '#1E4630', 0.95);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#FFE4BF', 1.9);
    keyLight.position.set(7, 10, 8);
    if (!isSoftware) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 28;
      keyLight.shadow.camera.left = -8;
      keyLight.shadow.camera.right = 10;
      keyLight.shadow.camera.top = 7;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#93D3A3', 0.9);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    const warmBackLight = new THREE.DirectionalLight('#FF9D42', 1.15);
    warmBackLight.position.set(5, 3.5, -8);
    scene.add(warmBackLight);

    // Plain smooth dark-orange ground plane seamlessly dissolving into fog
    const groundMat = new THREE.MeshStandardMaterial({
      color: '#471504',
      roughness: 0.94,
      metalness: 0,
    });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(70, 70), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    ground.receiveShadow = true;
    scene.add(ground);

    const shadowTex = createContactShadowTexture();

    // Minimalist Geometric Deer Pair on the right side so headline copy remains crisp
    const deerActors: DeerActor[] = [];

    const stag = createGeometricDeer(
      {
        bodyHex: '#B86A35',
        accentHex: '#8E491E',
        bellyHex: '#F3DFC8',
        hasAntlers: true,
        scale: 1.18,
      },
      shadowTex
    );
    stag.baseX = 3.5;
    stag.baseZ = -0.7;
    stag.baseRotY = -2.42;
    stag.phase = 0.25;
    stag.group.position.set(stag.baseX, 0, stag.baseZ);
    stag.group.rotation.y = stag.baseRotY;
    scene.add(stag.group);
    deerActors.push(stag);

    const doe = createGeometricDeer(
      {
        bodyHex: '#CC7E44',
        accentHex: '#A65B29',
        bellyHex: '#F9E9D6',
        hasAntlers: false,
        scale: 0.96,
      },
      shadowTex
    );
    doe.baseX = 5.4;
    doe.baseZ = -2.9;
    doe.baseRotY = -1.9;
    doe.phase = 1.9;
    doe.walks = true;
    doe.walkRadius = 1.45;
    doe.walkSpeed = 0.26;
    doe.group.position.set(doe.baseX, 0, doe.baseZ);
    scene.add(doe.group);
    deerActors.push(doe);

    // 3 Minimalist Geometric Rabbits in the lower foreground
    const rabbitActors: RabbitActor[] = [];
    const rabbitSpecs = [
      { x: 1.8, z: 1.7, rotY: -0.75, body: '#D4B497', accent: '#EBD7C3', scale: 1.05, hops: false, r: 0, sp: 0 },
      { x: 3.1, z: 2.3, rotY: -2.2, body: '#EBD5BE', accent: '#FFF3E4', scale: 0.95, hops: true, r: 0.65, sp: 1.1 },
      { x: 4.8, z: 1.2, rotY: -1.6, body: '#AE896B', accent: '#CBB097', scale: 0.9, hops: false, r: 0, sp: 0 },
    ];
    rabbitSpecs.forEach((rs, idx) => {
      const rActor = createGeometricRabbit(rs.body, rs.accent, rs.scale, shadowTex);
      rActor.baseX = rs.x;
      rActor.baseZ = rs.z;
      rActor.baseRotY = rs.rotY;
      rActor.phase = idx * 1.4;
      rActor.hops = rs.hops;
      rActor.hopRadius = rs.r;
      rActor.hopSpeed = rs.sp;
      rActor.group.position.set(rs.x, 0, rs.z);
      rActor.group.rotation.y = rs.rotY;
      scene.add(rActor.group);
      rabbitActors.push(rActor);
    });

    // Just two flat oval butterflies: one medium and one tiny
    const butterflyConfigs: {
      fore: string;
      hind: string;
      accent: string;
      pos: [number, number, number];
      scale: number;
      orbit: [number, number, number];
      speed: number;
      flap: number;
    }[] = [
      { fore: '#F5A33B', hind: '#D96B27', accent: '#FFF6EC', pos: [2.4, 2.35, 2.2], scale: 0.85, orbit: [0.85, 0.3, 0.5], speed: 0.38, flap: 8.2 },
      { fore: '#93D3A3', hind: '#529B6B', accent: '#FFF6EC', pos: [3.9, 2.85, 1.4], scale: 0.42, orbit: [0.7, 0.26, 0.45], speed: 0.48, flap: 9.8 },
    ];

    const butterflies: ButterflyActor[] = butterflyConfigs.map((cfg, idx) => {
      const b = createGeometricButterfly(cfg.fore, cfg.hind, cfg.accent);
      b.group.position.set(...cfg.pos);
      b.group.scale.setScalar(cfg.scale);
      scene.add(b.group);
      return {
        ...b,
        origin: new THREE.Vector3(...cfg.pos),
        phase: idx * 1.15,
        speed: cfg.speed,
        flapSpeed: cfg.flap,
        orbitX: cfg.orbit[0],
        orbitY: cfg.orbit[1],
        orbitZ: cfg.orbit[2],
      };
    });

    // Sparse minimalist faceted diamond motes
    const moteCount = 52;
    const moteGeo = new THREE.OctahedronGeometry(0.036, 0);
    const moteMat = new THREE.MeshBasicMaterial({
      color: '#FFFFFF',
      transparent: true,
      opacity: 0.52,
    });
    const moteMesh = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    const moteSpecs: MoteSpec[] = [];
    const rand = createSeededRand(999);
    for (let i = 0; i < moteCount; i++) {
      moteSpecs.push({
        baseX: (rand() - 0.35) * 14,
        baseY: 0.4 + rand() * 4.4,
        baseZ: 5.5 - rand() * 12,
        speed: 0.22 + rand() * 0.34,
        phase: rand() * Math.PI * 2,
        radius: 0.2 + rand() * 0.38,
      });
      _color.set(i % 3 === 0 ? '#FFB866' : i % 3 === 1 ? '#93D3A3' : '#FFF1D4');
      moteMesh.setColorAt(i, _color);
    }
    if (moteMesh.instanceColor) moteMesh.instanceColor.needsUpdate = true;
    moteMesh.computeBoundingSphere();
    scene.add(moteMesh);

    if (!isSoftware) {
      renderer.compile(scene, camera);
    }

    let targetPtrX = 0;
    let targetPtrY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetPtrX = THREE.MathUtils.clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1);
      targetPtrY = THREE.MathUtils.clamp(-(e.clientY / window.innerHeight) * 2 + 1, -1, 1);
    };

    const handleScroll = () => {
      const maxH = Math.max(window.innerHeight, 600);
      scrollFactor = THREE.MathUtils.clamp(window.scrollY / maxH, 0, 1);
    };

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackMode(true);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const stopLoop = startPacedLoop(renderer, isSoftware, (dt, elapsed) => {
      smoothPtrX += (targetPtrX - smoothPtrX) * Math.min(1, dt * 3.0);
      smoothPtrY += (targetPtrY - smoothPtrY) * Math.min(1, dt * 3.0);

      camera.position.z = 10.6 - scrollFactor * 2.0;
      camera.position.x = -0.4 + smoothPtrX * 0.55;
      camera.position.y = 2.05 + smoothPtrY * 0.2 + Math.sin(elapsed * 0.38) * 0.04;
      _targetVec.set(1.3 + smoothPtrX * 0.32, 1.05 + smoothPtrY * 0.14, -0.5);
      camera.lookAt(_targetVec);

      // Geometric deer gentle gait & alert gaze
      for (let i = 0; i < deerActors.length; i++) {
        const d = deerActors[i];
        const t = elapsed + d.phase;
        if (d.walks) {
          const angle = t * d.walkSpeed;
          const nx = d.baseX + Math.cos(angle) * d.walkRadius;
          const nz = d.baseZ + Math.sin(angle) * (d.walkRadius * 0.65);
          d.group.position.set(nx, 0, nz);
          d.group.rotation.y = -angle - Math.PI / 2;

          const cycle = t * 2.6;
          const s0 = Math.sin(cycle);
          const s1 = Math.sin(cycle + Math.PI);
          d.upperLegs[0].rotation.z = s0 * 0.25;
          d.lowerLegs[0].rotation.z = Math.max(0, -Math.cos(cycle)) * -0.32;
          d.upperLegs[1].rotation.z = s1 * 0.25;
          d.lowerLegs[1].rotation.z = Math.max(0, -Math.cos(cycle + Math.PI)) * -0.32;
          d.upperLegs[2].rotation.z = s1 * 0.23;
          d.lowerLegs[2].rotation.z = Math.max(0, Math.cos(cycle + Math.PI)) * 0.26;
          d.upperLegs[3].rotation.z = s0 * 0.23;
          d.lowerLegs[3].rotation.z = Math.max(0, Math.cos(cycle)) * 0.26;

          d.neckPivot.rotation.z = -0.1 + Math.sin(cycle * 0.5) * 0.05;
          d.headPivot.rotation.y = Math.sin(t * 0.55) * 0.16;
        } else {
          const grazeCycle = Math.max(0, Math.sin(t * 0.42));
          d.neckPivot.rotation.z = -0.02 - grazeCycle * 0.32;
          d.headPivot.rotation.z = 0.06 + grazeCycle * 0.18;
          d.headPivot.rotation.y = Math.sin(t * 0.62) * 0.2;
        }
        d.leftEar.rotation.z = 0.42 + Math.sin(t * 2.6) * 0.07;
        d.rightEar.rotation.z = 0.42 - Math.sin(t * 2.2) * 0.07;
        d.tail.rotation.x = Math.sin(t * 3.4) * 0.09;
      }

      // Geometric rabbits gentle head tilt & hop
      for (let i = 0; i < rabbitActors.length; i++) {
        const r = rabbitActors[i];
        const t = elapsed + r.phase;
        if (r.hops) {
          const orbit = t * r.hopSpeed * 0.35;
          const nx = r.baseX + Math.cos(orbit) * r.hopRadius;
          const nz = r.baseZ + Math.sin(orbit) * (r.hopRadius * 0.72);
          const hopWave = Math.sin(t * 3.2);
          const hopHeight = Math.max(0, hopWave) * 0.24;
          r.group.position.set(nx, hopHeight, nz);
          r.group.rotation.y = -orbit - Math.PI / 2;
          r.group.rotation.z = hopWave > 0 ? Math.cos(t * 3.2) * 0.16 : 0;
        } else {
          r.headGroup.rotation.y = Math.sin(t * 0.9) * 0.18;
          r.headGroup.rotation.z = -0.06 + Math.sin(t * 3.2) * 0.04;
        }
        r.leftEar.rotation.z = 0.24 + Math.sin(t * 2.9) * 0.09;
        r.rightEar.rotation.z = 0.24 - Math.sin(t * 2.5) * 0.08;
      }

      // Crisp geometric fluttering butterflies facing +Z forward
      for (let i = 0; i < butterflies.length; i++) {
        const b = butterflies[i];
        const t = elapsed * b.speed + b.phase;
        const px = b.origin.x + Math.sin(t) * b.orbitX + smoothPtrX * 0.28;
        const py = b.origin.y + Math.sin(t * 1.55) * b.orbitY + smoothPtrY * 0.18;
        const pz = b.origin.z + Math.cos(t * 0.92) * b.orbitZ;

        const vx = Math.cos(t) * b.orbitX;
        const vz = -Math.sin(t * 0.92) * 0.92 * b.orbitZ;
        b.group.position.set(px, py, pz);
        b.group.rotation.y = Math.atan2(vx, vz);
        b.group.rotation.x = 0.2 + Math.sin(t * 1.55) * 0.12;
        b.group.rotation.z = -Math.cos(t) * 0.15;

        const flapFore = Math.sin(elapsed * b.flapSpeed + b.phase) * 0.95 + 0.08;
        const flapHind = Math.sin(elapsed * b.flapSpeed + b.phase - 0.35) * 0.85 + 0.08;
        b.rightFore.rotation.z = flapFore;
        b.leftFore.rotation.z = -flapFore;
        b.rightHind.rotation.z = flapHind;
        b.leftHind.rotation.z = -flapHind;
      }

      // Drifting diamond motes
      for (let i = 0; i < moteCount; i++) {
        const p = moteSpecs[i];
        _dummy.position.set(
          p.baseX + Math.sin(elapsed * p.speed + p.phase) * p.radius,
          p.baseY + Math.cos(elapsed * p.speed * 0.78 + p.phase) * (p.radius * 0.55),
          p.baseZ + Math.sin(elapsed * 0.3 + p.phase) * 0.25
        );
        _dummy.rotation.set(elapsed * 0.6 + p.phase, elapsed * 0.8 + p.phase, 0);
        _dummy.scale.setScalar(0.8 + Math.sin(elapsed * 1.4 + p.phase) * 0.25);
        _dummy.updateMatrix();
        moteMesh.setMatrixAt(i, _dummy.matrix);
      }
      moteMesh.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
    });

    return () => {
      stopLoop();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      disposeThreeScene(scene, renderer, pmrem, envRT);
    };
  }, [fallbackMode]);

  if (fallbackMode) {
    return (
      <div
        className="absolute inset-0 bg-[#561905] pointer-events-none"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
