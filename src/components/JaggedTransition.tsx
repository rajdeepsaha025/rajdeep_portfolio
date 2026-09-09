import { useRef, useEffect, useState, useCallback } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─── Simplex 3D Noise GLSL (Ashima Arts) ──────────────────────────────────────
const noiseGLSL = `
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 0.142857142857;
    vec3  ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 105.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }
`;

// ─── Shaders ──────────────────────────────────────────────────────────────────

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  ${noiseGLSL}

  uniform float uProgress;
  uniform float uTime;
  uniform vec3 uTopColor;
  uniform vec3 uBottomColor;
  uniform float uTopAlpha;
  uniform float uNoiseScale;
  uniform float uEdgeThickness;
  uniform float uEdgeGlow;
  uniform vec2 uResolution;

  varying vec2 vUv;

  void main() {
    // Aspect-corrected UVs for consistent noise regardless of container shape
    vec2 uv = vUv;
    float aspect = uResolution.x / uResolution.y;

    // Multi-octave noise for organic torn-paper look
    float n1 = snoise(vec3(uv.x * uNoiseScale * aspect, uv.y * uNoiseScale * 0.5, uTime * 0.15)) * 0.6;
    float n2 = snoise(vec3(uv.x * uNoiseScale * 2.0 * aspect, uv.y * uNoiseScale, uTime * 0.25 + 100.0)) * 0.25;
    float n3 = snoise(vec3(uv.x * uNoiseScale * 4.5 * aspect, uv.y * uNoiseScale * 2.0, uTime * 0.4 + 200.0)) * 0.15;
    float noise = n1 + n2 + n3;

    // Map progress from [0,1] to [-edgeThickness, 1+edgeThickness] so tear fully enters/exits
    float mappedProgress = mix(-uEdgeThickness * 1.5, 1.0 + uEdgeThickness * 1.5, uProgress);

    // The tear line: vertical position where the rip occurs
    float tearLine = mappedProgress + noise * uEdgeThickness;

    // Sharp-ish mask (torn paper = not perfectly smooth)
    float mask = smoothstep(tearLine - 0.008, tearLine + 0.008, uv.y);

    // Edge highlight — a subtle luminous line along the tear
    float edgeDist = abs(uv.y - tearLine);
    float edgeHighlight = exp(-edgeDist * 40.0) * uEdgeGlow;

    // Fibre/texture along the edge (like paper fibres catching light)
    float fibreNoise = snoise(vec3(uv.x * 80.0 * aspect, uv.y * 80.0, uTime * 0.1)) * 0.5 + 0.5;
    float fibres = exp(-edgeDist * 120.0) * fibreNoise * uEdgeGlow * 0.5;

    // Slight shadow on the bottom section just below the tear
    float distBelowTear = max(0.0, tearLine - uv.y);
    float shadow = exp(-distBelowTear * 30.0) * (1.0 - mask) * 0.12;
    shadow *= (1.0 - step(1.0, uProgress)); // no shadow when fully torn

    // Compose final color — topColor is used unmodified so it matches the section above
    vec3 baseColor = mix(uBottomColor, uTopColor, mask);
    baseColor *= (1.0 - shadow);

    // Add edge glow (warm highlight along the tear)
    vec3 glowColor = mix(uTopColor, uBottomColor, 0.5) + vec3(0.15, 0.12, 0.08);
    baseColor += glowColor * edgeHighlight;
    baseColor += vec3(1.0, 0.95, 0.9) * fibres;

    float alpha = mix(1.0, uTopAlpha, mask);
    alpha = max(alpha, edgeHighlight);
    alpha = max(alpha, fibres * 0.5);

    gl_FragColor = vec4(baseColor, alpha);
  }
`;

// ─── Component ────────────────────────────────────────────────────────────────

export interface JaggedTransitionProps {
  /** Background color of the section above */
  topColor: string;
  /** Background color of the section below */
  bottomColor: string;
  /** Dark-mode background color of the section above */
  topColorDark?: string;
  /** Dark-mode background color of the section below */
  bottomColorDark?: string;
  /** CSS height of the transition zone. Default: "300px" */
  height?: string;
  /** Noise frequency — higher = more jagged. Default: 3.0 */
  noiseScale?: number;
  /** Width of the jagged edge band. Default: 0.12 */
  edgeThickness?: number;
  /** Intensity of the edge glow. Default: 0.35 */
  edgeGlow?: number;
  /** Additional CSS class */
  className?: string;
  /** Whether the top section should be transparent */
  transparentTop?: boolean;
}

function hexToVec3(hex: string): THREE.Vector3 {
  // Parse hex manually to get raw sRGB values (0–1).
  // THREE.Color converts to linear space internally, but our shader
  // outputs gl_FragColor directly without gamma correction, so we
  // need the original sRGB values to match CSS colors exactly.
  let h = hex.replace('#', '');
  if (h.length === 3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
  const r = parseInt(h.substring(0, 2), 16) / 255;
  const g = parseInt(h.substring(2, 4), 16) / 255;
  const b = parseInt(h.substring(4, 6), 16) / 255;
  return new THREE.Vector3(r, g, b);
}

function isDarkMode(): boolean {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

export default function JaggedTransition({
  topColor,
  bottomColor,
  topColorDark,
  bottomColorDark,
  height = '300px',
  noiseScale = 3.0,
  edgeThickness = 0.12,
  edgeGlow = 0.35,
  className = '',
  transparentTop = false,
}: JaggedTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const rafRef = useRef<number>(0);
  const clockRef = useRef(new THREE.Clock());
  const progressRef = useRef({ value: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  // Check reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Resolve colors based on dark mode
  const resolveColors = useCallback(() => {
    const dark = isDarkMode();
    return {
      top: dark && topColorDark ? topColorDark : topColor,
      bottom: dark && bottomColorDark ? bottomColorDark : bottomColor,
    };
  }, [topColor, bottomColor, topColorDark, bottomColorDark]);

  // Main Three.js setup
  useEffect(() => {
    if (reducedMotion) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    // ── Renderer ──
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: true,
    });
    // Cap DPR to 1.5 for performance on mobile devices with ultra-high density screens
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    rendererRef.current = renderer;

    // ── Scene & Camera ──
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // ── Geometry ──
    const geometry = new THREE.PlaneGeometry(2, 2);

    // ── Initial colors ──
    const colors = resolveColors();

    // ── Material ──
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uProgress: { value: 0.0 },
        uTime: { value: 0.0 },
        uTopColor: { value: hexToVec3(colors.top) },
        uBottomColor: { value: hexToVec3(colors.bottom) },
        uTopAlpha: { value: transparentTop ? 0.0 : 1.0 },
        uNoiseScale: { value: noiseScale },
        uEdgeThickness: { value: edgeThickness },
        uEdgeGlow: { value: edgeGlow },
        uResolution: { value: new THREE.Vector2(1, 1) },
      },
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    materialRef.current = material;

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // ── Sizing ──
    const resize = () => {
      const rect = container.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      renderer.setSize(w, h);
      material.uniforms.uResolution.value.set(w, h);
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    // ── ScrollTrigger ──
    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        progressRef.current.value = self.progress;
      },
    });

    // ── Dark mode observer ──
    const mutationObserver = new MutationObserver(() => {
      const c = resolveColors();
      material.uniforms.uTopColor.value.copy(hexToVec3(c.top));
      material.uniforms.uBottomColor.value.copy(hexToVec3(c.bottom));
    });
    mutationObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    // ── Intersection Observer ──
    let isVisible = false;
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    }, { rootMargin: "100px" });
    intersectionObserver.observe(container);

    // ── Render loop ──
    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);
      
      // Skip heavy GPU work when not in viewport
      if (!isVisible) return;

      material.uniforms.uProgress.value = progressRef.current.value;
      material.uniforms.uTime.value = clockRef.current.getElapsedTime();
      renderer.render(scene, camera);
    };
    animate();

    // ── Cleanup ──
    return () => {
      cancelAnimationFrame(rafRef.current);
      trigger.kill();
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      intersectionObserver.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      rendererRef.current = null;
      materialRef.current = null;
    };
  }, [reducedMotion, resolveColors, noiseScale, edgeThickness, edgeGlow]);

  // Reduced motion fallback
  if (reducedMotion) {
    const colors = resolveColors();
    return (
      <div
        className={className}
        style={{
          height,
          width: '100%',
          background: transparentTop ? `linear-gradient(to bottom, transparent, ${colors.bottom})` : `linear-gradient(to bottom, ${colors.top}, ${colors.bottom})`,
        }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        height,
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top fade to match the section above in transparentTop mode */}
      {transparentTop && (
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#FDFDFD]/80 via-[#FDFDFD] to-[#FDFDFD] dark:from-black/80 dark:via-black dark:to-black pointer-events-none z-0" />
      )}
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          position: 'relative',
          zIndex: 1,
        }}
      />
    </div>
  );
}
