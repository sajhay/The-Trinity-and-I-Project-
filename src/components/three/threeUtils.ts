import * as THREE from 'three';

export function shouldDisableHeavy3D(): boolean {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return true;
  }
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.connection?.saveData) return true;
  if (
    nav.connection?.effectiveType === '2g' ||
    nav.connection?.effectiveType === 'slow-2g'
  ) {
    return true;
  }
  return false;
}

export function probeSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

export function createManagedRenderer(
  container: HTMLElement,
  options?: { alpha?: boolean; clearColor?: number; clearAlpha?: number }
): {
  renderer: THREE.WebGLRenderer;
  isSoftware: boolean;
} {
  const isSoftware = probeSoftwareWebGL();
  const width = Math.max(container.clientWidth, 1);
  const height = Math.max(container.clientHeight, 1);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftware,
    alpha: options?.alpha ?? false,
    powerPreference: 'high-performance',
  });

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setPixelRatio(
    isSoftware ? 1 : Math.min(window.devicePixelRatio || 1, 2)
  );
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = !isSoftware;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  if (options?.clearColor !== undefined) {
    renderer.setClearColor(options.clearColor, options.clearAlpha ?? 1);
  }

  container.innerHTML = '';
  container.appendChild(renderer.domElement);
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';

  return { renderer, isSoftware };
}

export function startPacedLoop(
  renderer: THREE.WebGLRenderer,
  isSoftware: boolean,
  onFrame: (dt: number, elapsed: number) => void
): () => void {
  let active = true;
  let rafId = 0;
  let timerId = 0;
  let lastTime = performance.now();
  let elapsed = 0;

  const afterDraw = (cb: () => void) => {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync !== 'function') {
      timerId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (!active) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        timerId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        timerId = window.setTimeout(cb, 80);
      }
    };
    timerId = window.setTimeout(poll, 5);
  };

  const tick = () => {
    if (!active) return;
    if (document.visibilityState === 'hidden') {
      timerId = window.setTimeout(tick, 250);
      return;
    }

    const now = performance.now();
    const rawDt = (now - lastTime) / 1000;
    lastTime = now;
    const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
    elapsed += dt;

    onFrame(dt, elapsed);

    if (isSoftware) {
      afterDraw(tick);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }
  };

  if (isSoftware) {
    timerId = window.setTimeout(tick, 20);
  } else {
    rafId = window.requestAnimationFrame(tick);
  }

  return () => {
    active = false;
    window.cancelAnimationFrame(rafId);
    window.clearTimeout(timerId);
  };
}

export function disposeThreeScene(
  scene: THREE.Scene,
  renderer: THREE.WebGLRenderer,
  pmrem?: THREE.PMREMGenerator,
  envRT?: THREE.WebGLRenderTarget
) {
  const disposedTextures = new Set<THREE.Texture>();
  scene.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mats = Array.isArray(mesh.material)
      ? mesh.material
      : mesh.material
      ? [mesh.material]
      : [];
    mats.forEach((m) => {
      const std = m as THREE.MeshStandardMaterial;
      [std.map, std.bumpMap, std.normalMap, std.roughnessMap, std.alphaMap].forEach((tex) => {
        if (tex && !disposedTextures.has(tex)) {
          disposedTextures.add(tex);
          tex.dispose();
        }
      });
      m.dispose();
    });
  });
  envRT?.dispose();
  pmrem?.dispose();
  renderer.dispose();
}
