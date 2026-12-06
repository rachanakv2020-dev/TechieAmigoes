import { useEffect, useRef } from 'react';
import Icon from './Icon';

const PARTICLE_COUNT = 20000;

function rnd(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function gaussian(n) {
  return (rnd(n) + rnd(n + 11.3) + rnd(n + 27.9) - 1.5) * 1.33;
}

function hslToRgb(h, s, l) {
  const hue = ((h % 1) + 1) % 1;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((hue * 6) % 2) - 1));
  const m = l - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;
  const sector = hue * 6;
  if (sector < 1) { r = c; g = x; }
  else if (sector < 2) { r = x; g = c; }
  else if (sector < 3) { g = c; b = x; }
  else if (sector < 4) { g = x; b = c; }
  else if (sector < 5) { r = x; b = c; }
  else { r = c; b = x; }
  return [r + m, g + m, b + m];
}

function createNebulaBuffers() {
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const colors = new Float32Array(PARTICLE_COUNT * 3);
  const meta = new Float32Array(PARTICLE_COUNT * 3); // [size, isStar, phase]

  const cxs = [-45, 40, 0, -20, 55];
  const cys = [10, -15, 25, -30, 20];
  const czs = [-30, 35, 0, 40, -40];
  const hues = [0.92, 0.72, 0.58, 0.07, 0.78];
  const spread = 40;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const idx = i * 3;
    const isStar = i % 8 === 0;

    if (isStar) {
      const u = rnd(i * 1.7) * Math.PI * 2;
      const v = Math.acos(2 * rnd(i * 2.9) - 1);
      const r = 160 + rnd(i * 4.1) * 90;
      positions[idx] = r * Math.sin(v) * Math.cos(u);
      positions[idx + 1] = r * Math.sin(v) * Math.sin(u);
      positions[idx + 2] = r * Math.cos(v);

      const [cr, cg, cb] = hslToRgb(0.6, 0.25, 0.72);
      colors[idx] = cr;
      colors[idx + 1] = cg;
      colors[idx + 2] = cb;
      meta[idx] = 1.6 + rnd(i * 3.3) * 2.0;
      meta[idx + 1] = 1.0;
      meta[idx + 2] = i;
    } else {
      const c = i % 5;
      positions[idx] = cxs[c] + gaussian(i) * spread * 1.4;
      positions[idx + 1] = cys[c] + gaussian(i + 100) * spread * 0.7;
      positions[idx + 2] = czs[c] + gaussian(i + 200) * spread * 1.4;

      const [cr, cg, cb] = hslToRgb(
        hues[c] + (rnd(i * 5.1) - 0.5) * 0.08,
        0.92,
        0.34 + 0.30 * rnd(i * 7.7)
      );
      colors[idx] = cr;
      colors[idx + 1] = cg;
      colors[idx + 2] = cb;
      meta[idx] = 2.6 + rnd(i * 6.7) * 3.8;
      meta[idx + 1] = 0.0;
      meta[idx + 2] = i * 0.01;
    }
  }

  return { positions, colors, meta };
}

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function NebulaHero() {
  const canvasRef = useRef(null);
  const interactionRef = useRef({
    yawOffset: 0,
    pitchOffset: 0.08,
    targetYaw: 0,
    targetPitch: 0.08,
    dragging: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'high-performance' });
    if (!gl) return undefined;

    const vsSource = `
      attribute vec3 aPosition;
      attribute vec3 aColor;
      attribute vec3 aMeta;
      uniform float uTime;
      uniform float uAspect;
      uniform float uPixelRatio;
      uniform float uYaw;
      uniform float uPitch;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vIsStar;

      void main() {
        vec3 p = aPosition;
        float isStar = aMeta.y;
        float phase = aMeta.z;

        if (isStar < 0.5) {
          p.y += sin(uTime * 0.4 + phase) * 2.2;
          p.x += cos(uTime * 0.3 + phase * 2.0) * 2.2;
        }

        float cy = cos(uYaw);
        float sy = sin(uYaw);
        vec3 rotY = vec3(p.x * cy - p.z * sy, p.y, p.x * sy + p.z * cy);

        float cp = cos(uPitch);
        float sp = sin(uPitch);
        vec3 rot = vec3(rotY.x, rotY.y * cp - rotY.z * sp, rotY.y * sp + rotY.z * cp);

        float camZ = 112.0;
        float depth = camZ - rot.z;
        float scale = 1.732 / max(depth, 10.0);

        gl_Position = vec4(rot.x * scale / uAspect, rot.y * scale, clamp(depth / 450.0, -0.99, 0.99), 1.0);
        gl_PointSize = clamp(aMeta.x * uPixelRatio * (105.0 / max(depth, 20.0)), 1.2, 26.0);

        float twinkle = isStar > 0.5 ? (0.58 + 0.42 * sin(uTime * 2.0 + phase)) : 0.72;
        float depthFade = smoothstep(320.0, 40.0, depth);
        vColor = aColor;
        vAlpha = twinkle * (0.35 + 0.65 * depthFade);
        vIsStar = isStar;
      }
    `;

    const fsSource = `
      precision mediump float;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vIsStar;

      void main() {
        vec2 c = gl_PointCoord - vec2(0.5);
        float d = length(c) * 2.0;
        if (d > 1.0) discard;

        float glow = vIsStar > 0.5
          ? pow(1.0 - d, 2.4)
          : exp(-d * d * 4.2) * (1.0 - d * 0.25);

        vec3 col = vColor + vec3(0.18) * pow(max(0.0, 1.0 - d), 3.0);
        gl_FragColor = vec4(col * glow * vAlpha, glow * vAlpha);
      }
    `;

    const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return undefined;

    const program = gl.createProgram();
    if (!program) return undefined;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;
    gl.useProgram(program);

    const { positions, colors, meta } = createNebulaBuffers();

    const bindBuffer = (data, attribName, size) => {
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(program, attribName);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
      return buf;
    };

    const posBuf = bindBuffer(positions, 'aPosition', 3);
    const colBuf = bindBuffer(colors, 'aColor', 3);
    const metaBuf = bindBuffer(meta, 'aMeta', 3);

    const uTime = gl.getUniformLocation(program, 'uTime');
    const uAspect = gl.getUniformLocation(program, 'uAspect');
    const uPixelRatio = gl.getUniformLocation(program, 'uPixelRatio');
    const uYaw = gl.getUniformLocation(program, 'uYaw');
    const uPitch = gl.getUniformLocation(program, 'uPitch');

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.clearColor(4 / 255, 1 / 255, 10 / 255, 1);

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 1200;
    let height = 760;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(400, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const start = performance.now();
    let rafId = 0;

    const render = (now) => {
      const elapsed = reducedMotion ? 0 : (now - start) / 1000;
      const state = interactionRef.current;
      state.yawOffset += (state.targetYaw - state.yawOffset) * 0.06;
      state.pitchOffset += (state.targetPitch - state.pitchOffset) * 0.06;

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uAspect, width / height);
      gl.uniform1f(uPixelRatio, dpr);
      gl.uniform1f(uYaw, elapsed * 0.14 + state.yawOffset);
      gl.uniform1f(uPitch, state.pitchOffset);
      gl.drawArrays(gl.POINTS, 0, PARTICLE_COUNT);

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    if (reducedMotion) {
      render(start);
    } else {
      rafId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      gl.deleteBuffer(posBuf);
      gl.deleteBuffer(colBuf);
      gl.deleteBuffer(metaBuf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  const onPointerDown = (e) => {
    interactionRef.current.dragging = true;
    interactionRef.current.lastX = e.clientX;
    interactionRef.current.lastY = e.clientY;
  };

  const onPointerMove = (e) => {
    const state = interactionRef.current;
    if (state.dragging) {
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.targetYaw += dx * 0.0045;
      state.targetPitch = Math.max(-0.55, Math.min(0.55, state.targetPitch + dy * 0.0035));
    } else {
      const nx = (e.clientX / window.innerWidth - 0.5) * 0.25;
      const ny = (e.clientY / window.innerHeight - 0.5) * 0.18;
      state.targetPitch = 0.08 + ny;
      state.targetYaw += nx * 0.015;
    }
  };

  const onPointerUp = () => {
    interactionRef.current.dragging = false;
  };

  return (
    <section
      className="nebula-hero"
      aria-label="Techie Amigoes cosmic particle opening"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <canvas ref={canvasRef} className="nebula-canvas" aria-hidden="true" />
      <div className="nebula-vignette" aria-hidden="true" />
      <div className="container nebula-content">
        <p className="eyebrow nebula-eyebrow">
          <span className="status-dot" /> TECHIE AMIGOES · DIGITAL GROWTH PARTNER
        </p>
        <h1>
          Websites, Stores &amp; Web Apps Built to <span>Move Your Business Forward.</span>
        </h1>
        <p className="nebula-lead">
          We partner with ambitious businesses and founders to design and build fast, accessible websites, e-commerce storefronts, and custom web applications—scoped clearly before a line of code is written.
        </p>
        <div className="actions nebula-actions">
          <a className="button" href="/services">
            Explore Services <Icon name="arrow-up-right" size={16} />
          </a>
          <a className="nebula-secondary" href="/contact">
            Start Your Project <Icon name="arrow-up-right" size={16} />
          </a>
        </div>
        <div className="hero-principles nebula-principles">
          <span>Free discovery call</span>
          <span>Written scope upfront</span>
          <span>Reply within 1 business day</span>
        </div>
      </div>
      <a className="nebula-scroll-cue" href="/services" aria-label="Go to Services page">
        <span>Next: Services &amp; Capabilities</span>
        <Icon name="arrow-up-right" size={15} />
      </a>
    </section>
  );
}
