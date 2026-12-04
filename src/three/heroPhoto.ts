import * as THREE from 'three';

/**
 * A restrained WebGL treatment for the hero photograph: the photo sits on a softly
 * curved plane, the camera eases with the pointer and scroll, and the image settles
 * with a slow push-in and a warm light falloff. Plain three.js, one draw call.
 */

const vert = /* glsl */ `
  varying vec2 vUv;
  uniform float uBend;
  void main() {
    vUv = uv;
    vec3 p = position;
    float x = uv.x - 0.5;
    p.z -= x * x * uBend;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const frag = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform vec2 uPlane;    // plane aspect (w, h)
  uniform vec2 uImage;    // image size (w, h)
  uniform float uFocusX;  // 0..1 horizontal subject position
  uniform float uZoom;
  uniform vec2 uShift;    // small parallax shift in uv units
  uniform float uReveal;  // 0..1

  void main() {
    // object-fit: cover, with a horizontal focus point
    float planeR = uPlane.x / uPlane.y;
    float imgR = uImage.x / uImage.y;
    vec2 scale = planeR < imgR ? vec2(planeR / imgR, 1.0) : vec2(1.0, imgR / planeR);
    scale /= uZoom;
    vec2 offset = (1.0 - scale) * vec2(uFocusX, 0.5);
    vec2 uv = vUv * scale + offset + uShift;

    vec3 col = texture2D(uTex, uv).rgb;

    // warm, gentle light falloff (no hard vignette)
    float d = distance(vUv, vec2(0.62, 0.38));
    col *= mix(1.04, 0.86, smoothstep(0.15, 0.95, d));
    col = mix(col, col * vec3(1.03, 1.0, 0.95), 0.6);

    // reveal: soft wipe from bottom
    float edge = smoothstep(uReveal - 0.08, uReveal, 1.0 - vUv.y);
    float a = 1.0 - edge;
    gl_FragColor = vec4(col, a);
  }
`;

export interface HeroPhotoHandle {
  dispose: () => void;
  setActive: (on: boolean) => void;
}

export async function mountHeroPhoto(container: HTMLElement, src: string, focusX: number): Promise<HeroPhotoHandle> {
  const tex = await new THREE.TextureLoader().loadAsync(src);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.className = 'hero-photo__canvas';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 4);

  const uniforms = {
    uTex: { value: tex },
    uPlane: { value: new THREE.Vector2(1, 1) },
    uImage: { value: new THREE.Vector2(tex.image.width, tex.image.height) },
    uFocusX: { value: focusX },
    uZoom: { value: 1.12 },
    uShift: { value: new THREE.Vector2() },
    uReveal: { value: 0 },
    uBend: { value: 0.18 },
  };
  const mat = new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms, transparent: true });
  const geo = new THREE.PlaneGeometry(1, 1, 48, 1);
  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);

  const pointer = new THREE.Vector2();
  const eased = new THREE.Vector2();
  let scrollY = window.scrollY;
  let raf = 0;
  let active = true;
  const t0 = performance.now();

  const resize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // fit the plane exactly to the view at z = 0
    const viewH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const viewW = viewH * camera.aspect;
    mesh.scale.set(viewW * 1.06, viewH * 1.06, 1);
    uniforms.uPlane.value.set(viewW, viewH);
    camera.updateProjectionMatrix();
  };

  const onPointer = (e: PointerEvent) => {
    const r = container.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
  };
  const onLeave = () => pointer.set(0, 0);
  const onScroll = () => (scrollY = window.scrollY);

  const tick = () => {
    raf = 0;
    if (!active) return;
    const t = (performance.now() - t0) / 1000;
    eased.lerp(pointer, 0.05);
    const reveal = Math.min(1, t / 1.6);
    uniforms.uReveal.value = 1 - Math.pow(1 - reveal, 3);
    // slow settle from 1.12 to 1.04, then breathe very slightly
    uniforms.uZoom.value = 1.04 + 0.08 * Math.exp(-t / 2.2) + Math.sin(t * 0.25) * 0.004;
    const s = Math.min(1, scrollY / 900);
    uniforms.uShift.value.set(eased.x * 0.008, eased.y * 0.006 - s * 0.03);
    mesh.rotation.y = eased.x * 0.06;
    mesh.rotation.x = -eased.y * 0.04;
    camera.position.y = -s * 0.15;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  };

  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();
  container.addEventListener('pointermove', onPointer);
  container.addEventListener('pointerleave', onLeave);
  window.addEventListener('scroll', onScroll, { passive: true });
  raf = requestAnimationFrame(tick);

  return {
    setActive(on: boolean) {
      active = on;
      if (on && !raf) raf = requestAnimationFrame(tick);
    },
    dispose() {
      active = false;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      container.removeEventListener('pointermove', onPointer);
      container.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      geo.dispose();
      mat.dispose();
      tex.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
