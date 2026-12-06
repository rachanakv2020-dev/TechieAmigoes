import { useEffect, useRef } from 'react';

const COUNT = 15000;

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

export default function CrownSplashBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'high-performance' });
    if (!gl) return undefined;

    const vsSource = `
      attribute vec3 aPosition;
      attribute vec3 aColor;
      attribute vec2 aMeta; // [scale, opacity]
      uniform float uAspect;
      uniform float uPixelRatio;
      uniform float uYaw;
      uniform float uPitch;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec3 p = aPosition;
        float cy = cos(uYaw);
        float sy = sin(uYaw);
        vec3 rotY = vec3(p.x * cy - p.z * sy, p.y, p.x * sy + p.z * cy);

        float cp = cos(uPitch);
        float sp = sin(uPitch);
        vec3 rot = vec3(rotY.x, rotY.y * cp - rotY.z * sp, rotY.y * sp + rotY.z * cp);

        float camZ = 104.0;
        float depth = camZ - rot.z;
        float proj = 1.732 / max(depth, 12.0);

        gl_Position = vec4(rot.x * proj / uAspect, rot.y * proj, clamp(depth / 380.0, -0.99, 0.99), 1.0);
        gl_PointSize = clamp(aMeta.x * 2.15 * uPixelRatio * (92.0 / max(depth, 20.0)), 1.1, 18.0);

        vColor = aColor;
        vAlpha = aMeta.y;
      }
    `;

    const fsSource = `
      precision mediump float;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec2 c = gl_PointCoord - vec2(0.5);
        float d = length(c) * 2.0;
        if (d > 1.0) discard;
        float glow = exp(-d * d * 4.4) * (1.0 - d * 0.25);
        vec3 col = vColor + vec3(0.14) * pow(max(0.0, 1.0 - d), 3.0);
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

    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const meta = new Float32Array(COUNT * 2);

    const h1Arr = new Float32Array(COUNT);
    const h2Arr = new Float32Array(COUNT);
    const h3Arr = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      h1Arr[i] = (((i * 2654435761) >>> 0) / 4294967296);
      h2Arr[i] = (((i * 1664525 + 1013904223) >>> 0) / 4294967296);
      h3Arr[i] = (((i * 22695477 + 1) >>> 0) / 4294967296);
    }

    const posBuf = gl.createBuffer();
    const colBuf = gl.createBuffer();
    const metaBuf = gl.createBuffer();

    const aPosition = gl.getAttribLocation(program, 'aPosition');
    const aColor = gl.getAttribLocation(program, 'aColor');
    const aMeta = gl.getAttribLocation(program, 'aMeta');

    const uAspect = gl.getUniformLocation(program, 'uAspect');
    const uPixelRatio = gl.getUniformLocation(program, 'uPixelRatio');
    const uYaw = gl.getUniformLocation(program, 'uYaw');
    const uPitch = gl.getUniformLocation(program, 'uPitch');

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    gl.clearColor(5 / 255, 5 / 255, 8 / 255, 1);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      width = Math.max(320, window.innerWidth);
      height = Math.max(320, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    const poolRadius = 65;
    const dropHeight = 58;
    const splashForce = 1.25;
    const waveDamping = 1.15;
    const cycleSpeed = 1.0;
    const period = 4.2;
    const tImpact = 0.95;
    const poolY = -18.0;
    const poolCount = Math.floor(COUNT * 0.68);
    const dropCount = Math.floor(COUNT * 0.08);
    const splashCount = COUNT - poolCount - dropCount;

    const start = performance.now();
    let rafId = 0;

    const stepSimulation = (time) => {
      const localTime = (time * cycleSpeed) % period;

      for (let i = 0; i < COUNT; i++) {
        const h1 = h1Arr[i];
        const h2 = h2Arr[i];
        const h3 = h3Arr[i];

        let px = 0.0;
        let py = poolY;
        let pz = 0.0;
        let hue = 0.56;
        let sat = 0.85;
        let light = 0.45;
        let pScale = 1.0;
        let pOpacity = 0.85;

        if (i < poolCount) {
          const u = (i + 0.5) / poolCount;
          const r = Math.sqrt(u) * poolRadius;
          const theta = i * 2.399963229728653 + (time * 0.06) / (1.0 + r * 0.08);

          px = Math.cos(theta) * r;
          pz = Math.sin(theta) * r;

          let waveH = 0.0;
          let foam = 0.0;

          for (let k = 0; k < 2; k++) {
            const dt = localTime - tImpact + k * period;
            if (dt > 0.0) {
              const waveSpeed = 24.0;
              const front = dt * waveSpeed;
              const dist = r - front;

              const envelope = Math.exp(-dist * dist * 0.018) * Math.exp(-dt * waveDamping) * Math.exp(-r * 0.015);
              const ripple = Math.sin(dist * 0.68 - dt * 3.5) * envelope * 6.5 * splashForce;

              const wakeEnv = r < front ? Math.exp(-dt * 1.35 * waveDamping) * Math.exp(-r * 0.035) : 0.0;
              const wake = Math.cos(r * 0.38 - dt * 11.0) * wakeEnv * 2.8 * splashForce;

              let cavity = 0.0;
              if (dt < 0.7) {
                const cavT = dt / 0.7;
                cavity = -Math.sin(cavT * 3.14159265) * Math.exp(-r * r * 0.045) * 9.5 * splashForce;
              }

              waveH += ripple + wake + cavity;
              foam += Math.abs(ripple) * 0.16 + Math.abs(wake) * 0.12;
            }
          }

          const ambientWave = Math.sin(px * 0.15 + time * 1.8) * Math.cos(pz * 0.15 - time * 1.4) * 0.35;
          const depthLayer = (h1 - 0.5) * 1.4;
          py = poolY + waveH + ambientWave + depthLayer;

          const edgeFade = 1.0 - Math.pow(r / poolRadius, 3.5);
          hue = 0.57 - Math.min(0.12, foam * 0.06) + waveH * 0.004;
          sat = 0.88 - Math.min(0.45, foam * 0.25);
          light = 0.22 + 0.25 * edgeFade + Math.min(0.48, foam * 0.28 + Math.max(0.0, waveH) * 0.035);
          pScale = (0.85 + Math.min(1.1, foam * 0.45)) * (0.6 + 0.4 * edgeFade);
          pOpacity = Math.max(0.1, (0.45 + Math.min(0.5, foam * 0.3)) * edgeFade);
        } else if (i < poolCount + dropCount) {
          const di = i - poolCount;
          const du = (di + 0.5) / dropCount;

          const phi = Math.acos(1.0 - 2.0 * du);
          const theta = di * 2.399963229728653;
          const rad = 2.6 * Math.cbrt(h1);

          const sx = Math.sin(phi) * Math.cos(theta) * rad;
          const sy = Math.cos(phi) * rad;
          const sz = Math.sin(phi) * Math.sin(theta) * rad;

          if (localTime < tImpact) {
            const f = localTime / tImpact;
            const curY = poolY + dropHeight * (1.0 - f * f);

            const stretch = 1.0 + f * 1.15;
            const pinch = sy > 0.0 ? 1.0 - sy * 0.18 * f : 1.0;

            px = (sx * pinch) / Math.sqrt(stretch);
            py = curY + sy * stretch;
            pz = (sz * pinch) / Math.sqrt(stretch);

            hue = 0.53;
            sat = 0.75;
            light = 0.68 + 0.22 * (1.0 - Math.cbrt(h1));
            pScale = 1.35;
            pOpacity = 0.95;
          } else {
            const dt = localTime - tImpact;
            const coalesceStart = period - 0.65;

            if (localTime > coalesceStart) {
              const cf = (localTime - coalesceStart) / 0.65;
              const gather = 1.0 - cf * cf * (3.0 - 2.0 * cf);
              px = sx * (1.0 + gather * 5.0);
              py = poolY + dropHeight + sy + gather * 8.0;
              pz = sz * (1.0 + gather * 5.0);

              hue = 0.54;
              sat = 0.8;
              light = 0.65 * cf;
              pScale = 1.25 * cf;
              pOpacity = cf * 0.9;
            } else {
              const subR = rad * (1.0 + dt * 10.0);
              const subAng = theta + dt * 2.5;
              px = Math.cos(subAng) * subR;
              pz = Math.sin(subAng) * subR;
              py = poolY - 0.8 * Math.sin(Math.min(3.14159, dt * 3.5)) * Math.exp(-dt * 1.5);

              const fade = Math.exp(-dt * 1.2);
              hue = 0.55;
              sat = 0.75;
              light = 0.35 + 0.35 * fade;
              pScale = 1.0;
              pOpacity = 0.35 + 0.5 * fade;
            }
          }
        } else {
          const si = i - poolCount - dropCount;
          const su = (si + 0.5) / splashCount;

          if (localTime < tImpact) {
            const idleR = 2.0 + h1 * (poolRadius * 0.85);
            const idleA = h2 * 6.2831853 + time * 0.05;
            px = Math.cos(idleA) * idleR;
            pz = Math.sin(idleA) * idleR;
            py = poolY - 0.6;

            hue = 0.58;
            sat = 0.85;
            light = 0.24;
            pScale = 0.7;
            pOpacity = 0.3;
          } else {
            const dt = localTime - tImpact;
            const isCrown = su < 0.68;

            if (isCrown) {
              const cu = su / 0.68;
              const spikes = 14.0;
              const baseAngle = cu * 6.2831853 * 13.0 + (h1 - 0.5) * 0.25;
              const spikeMod = 0.5 + 0.5 * Math.cos(baseAngle * spikes);

              const sheetPos = h2;
              const launchDelay = sheetPos * 0.07;
              const tFlight = Math.max(0.0, dt - launchDelay);

              const vRad = (10.5 + 8.5 * sheetPos + 4.5 * spikeMod * sheetPos) * Math.sqrt(splashForce);
              const vUp = (15.0 + 14.5 * sheetPos + 9.0 * spikeMod * Math.pow(sheetPos, 1.4)) * splashForce;
              const grav = 36.0;

              let curR = 2.2 + vRad * tFlight;
              let curY = poolY + vUp * tFlight - 0.5 * grav * tFlight * tFlight;

              const tFlightEnd = (vUp + Math.sqrt(vUp * vUp + 0.001)) / grav;

              if (tFlight > tFlightEnd && tFlightEnd > 0.01) {
                const dtHit = tFlight - tFlightEnd;
                const hitR = 2.2 + vRad * tFlightEnd;
                curR = hitR + dtHit * 3.5;

                const secBounce = Math.abs(Math.sin(dtHit * 9.0)) * Math.exp(-dtHit * 3.8) * (1.8 * spikeMod);
                curY = poolY + secBounce;

                const settle = Math.exp(-dtHit * 1.8);
                hue = 0.55;
                sat = 0.75 - 0.25 * settle;
                light = 0.32 + 0.48 * settle;
                pScale = 0.8 + 0.7 * settle;
                pOpacity = 0.4 + 0.5 * settle;
              } else {
                const apexFactor = Math.min(1.0, Math.abs(vUp - grav * tFlight) / 25.0);
                const isDropletTip = sheetPos > 0.78 && spikeMod > 0.55;

                hue = 0.52 + 0.04 * (1.0 - sheetPos);
                sat = isDropletTip ? 0.35 : 0.65 - 0.25 * sheetPos;
                light = isDropletTip ? 0.92 : 0.55 + 0.35 * (1.0 - apexFactor);
                pScale = isDropletTip ? 1.65 : 1.05 + 0.4 * sheetPos;
                pOpacity = 0.88;
              }

              px = Math.cos(baseAngle) * curR;
              pz = Math.sin(baseAngle) * curR;
              py = curY;
            } else {
              const ju = (su - 0.68) / 0.32;
              const jetDelay = 0.26;

              if (dt < jetDelay) {
                const colR = (1.0 - dt / jetDelay) * 4.5 * h1 + 0.5;
                const colA = h2 * 6.2831853 + dt * 6.0;
                px = Math.cos(colA) * colR;
                pz = Math.sin(colA) * colR;
                py = poolY - 4.0 * Math.sin((dt / jetDelay) * 3.14159) * (1.0 - h1 * 0.5);

                hue = 0.54;
                sat = 0.6;
                light = 0.65;
                pScale = 1.2;
                pOpacity = 0.85;
              } else {
                const jt = dt - jetDelay;
                const jetH = ju;

                const vJet = (14.0 + 27.0 * Math.pow(jetH, 1.15)) * splashForce;
                const grav = 38.0;
                const curY = poolY + vJet * jt - 0.5 * grav * jt * jt;

                const bead1 = Math.exp(-Math.pow(jetH - 0.92, 2.0) * 90.0);
                const bead2 = Math.exp(-Math.pow(jetH - 0.66, 2.0) * 65.0);
                const column = (1.0 - jetH * 0.75) * 0.65;

                const radiusProfile = 1.6 * (column + bead1 * 1.35 + bead2 * 0.95);
                const spread = jetH > 0.75 ? jt * 1.4 * (h1 - 0.5) : 0.0;
                const rJet = Math.sqrt(h3) * radiusProfile + Math.abs(spread);
                const aJet = h2 * 6.2831853;

                if (curY < poolY) {
                  const tJetEnd = (2.0 * vJet) / grav;
                  const dtSub = Math.max(0.0, jt - tJetEnd);
                  const subRingR = rJet + dtSub * 14.0;
                  const subWave = Math.sin(dtSub * 10.0 - subRingR * 0.5) * Math.exp(-dtSub * 2.5) * 2.2 * splashForce;

                  px = Math.cos(aJet) * subRingR;
                  pz = Math.sin(aJet) * subRingR;
                  py = poolY + subWave;

                  const fade = Math.exp(-dtSub * 1.6);
                  hue = 0.55;
                  sat = 0.75;
                  light = 0.35 + 0.45 * fade;
                  pScale = 0.9 + 0.6 * fade;
                  pOpacity = 0.45 + 0.45 * fade;
                } else {
                  px = Math.cos(aJet) * rJet;
                  pz = Math.sin(aJet) * rJet;
                  py = curY;

                  const isBead = bead1 > 0.3 || bead2 > 0.3;
                  hue = 0.51 + (1.0 - jetH) * 0.04;
                  sat = isBead ? 0.35 : 0.6;
                  light = isBead ? 0.94 : 0.65 + 0.25 * jetH;
                  pScale = isBead ? 1.75 : 1.25;
                  pOpacity = 0.95;
                }
              }
            }
          }
        }

        const pIdx = i * 3;
        positions[pIdx] = px;
        positions[pIdx + 1] = py;
        positions[pIdx + 2] = pz;

        const [cr, cg, cb] = hslToRgb(
          hue,
          Math.max(0.0, Math.min(1.0, sat)),
          Math.max(0.0, Math.min(0.98, light))
        );
        colors[pIdx] = cr;
        colors[pIdx + 1] = cg;
        colors[pIdx + 2] = cb;

        const mIdx = i * 2;
        meta[mIdx] = pScale;
        meta[mIdx + 1] = pOpacity;
      }
    };

    const render = (now) => {
      const elapsed = reducedMotion ? 1.55 : (now - start) / 1000;
      stepSimulation(elapsed);

      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
      gl.bufferData(gl.ARRAY_BUFFER, positions, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(aPosition);
      gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, colBuf);
      gl.bufferData(gl.ARRAY_BUFFER, colors, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(aColor);
      gl.vertexAttribPointer(aColor, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, metaBuf);
      gl.bufferData(gl.ARRAY_BUFFER, meta, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(aMeta);
      gl.vertexAttribPointer(aMeta, 2, gl.FLOAT, false, 0, 0);

      gl.uniform1f(uAspect, width / height);
      gl.uniform1f(uPixelRatio, dpr);
      gl.uniform1f(uYaw, elapsed * 0.18);
      gl.uniform1f(uPitch, 0.22);

      gl.drawArrays(gl.POINTS, 0, COUNT);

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
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(posBuf);
      gl.deleteBuffer(colBuf);
      gl.deleteBuffer(metaBuf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div className="splash-bg-layer" aria-hidden="true">
      <canvas ref={canvasRef} className="splash-bg-canvas" />
      <div className="splash-bg-vignette" />
    </div>
  );
}
