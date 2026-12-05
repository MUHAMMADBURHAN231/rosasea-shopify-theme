/*
  <stats-aura>: stat cards whose background turns into a slow, flowing colour field while a card is
  hovered (mouse/pen) or tapped (touch, toggles). Decorative only: the canvas is aria-hidden and
  the numbers stay plain text. The WebGL context is created on a card's first activation, frames
  only render while a card is active or fading out, and reduced motion gets a single still frame.
  Colours come from the theme's CSS tokens, so the shader stays on palette.
*/
(() => {
  if (customElements.get('stats-aura')) return;

  const VERT = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`;

  const FRAG = `
precision mediump float;
varying vec2 v_uv;
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_hover;
uniform vec3 u_baseColor;
uniform vec3 u_midColor;
uniform vec3 u_cloudColor;
uniform vec3 u_accentColor;
uniform float u_seed;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.52;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    value += amp * noise(p);
    p = rot * p * 2.02 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return value;
}
void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  vec2 m = vec2((u_mouse.x - 0.5) * aspect, u_mouse.y - 0.5);
  float t = u_time * 0.22;

  vec2 delta = p - m;
  float dist = length(delta);
  float influence = exp(-dist * dist * 5.2) * u_hover;
  float angle = influence * 0.85;
  float s = sin(angle);
  float c = cos(angle);
  vec2 swirled = mat2(c, -s, s, c) * delta + m;
  vec2 flowCoord = mix(p, swirled, 0.65) * 1.85 + vec2(u_seed, u_seed * 0.63);

  vec2 q = vec2(
    fbm(flowCoord + vec2(t * 0.55, -t * 0.35)),
    fbm(flowCoord + vec2(-t * 0.42 + 4.2, t * 0.48 + 1.8))
  );
  vec2 r = vec2(
    fbm(flowCoord + 2.35 * q + vec2(1.7, 9.2) + vec2(t * 0.28, t * 0.18)),
    fbm(flowCoord + 2.35 * q + vec2(8.3, 2.8) + vec2(-t * 0.24, t * 0.31))
  );
  float f = fbm(flowCoord + 2.15 * r);

  vec3 col = mix(u_baseColor, u_midColor, smoothstep(0.18, 0.72, f));
  float cloudMask = smoothstep(0.46, 0.88, f * 0.72 + q.x * 0.42);
  float rightBias = smoothstep(-0.35, 0.85, uv.x * 0.75 + (1.0 - uv.y) * 0.25);
  float finalCloud = clamp(cloudMask * mix(0.42, 0.96, rightBias), 0.0, 0.92);
  col = mix(col, u_cloudColor, finalCloud * 0.82);

  float pointerBloom = exp(-dist * dist * 11.5) * u_hover;
  float caustic = smoothstep(0.35, 0.85, r.x) * pointerBloom;
  col = mix(col, u_accentColor, clamp(pointerBloom * 0.45 + caustic * 0.38, 0.0, 0.72));

  // Keep the left reading column dark so light text stays legible.
  float textGuard = (1.0 - smoothstep(0.0, 0.8, uv.x)) * 0.4;
  col = mix(col, u_baseColor * 0.86, textGuard);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

  // Palettes map to theme tokens: [base, cloud, accent]. Mid is a mix of base and cloud.
  const PALETTES = {
    sage: ['--color-brand-deep', '--color-surface-mint', '--color-sand', 1.37],
    meadow: ['--color-brand', '--color-surface-butter-50', '--color-accent', 4.19],
    ink: ['--color-primary', '--color-surface-alt', '--color-brand', 7.83],
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function tokenRgb(name) {
    const probe = document.createElement('span');
    probe.style.color = `var(${name})`;
    probe.style.display = 'none';
    document.body.appendChild(probe);
    const rgb = getComputedStyle(probe).color.match(/[\d.]+/g) || ['0', '0', '0'];
    probe.remove();
    return rgb.slice(0, 3).map((v) => Number(v) / 255);
  }

  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

  function paletteFor(name) {
    const [baseVar, cloudVar, accentVar, seed] = PALETTES[name] || PALETTES.sage;
    const base = tokenRgb(baseVar);
    const cloudToken = tokenRgb(cloudVar);
    // Clouds stop short of the light token so light text keeps contrast over them.
    const cloud = mix(base, cloudToken, 0.5);
    return { base, mid: mix(base, cloudToken, 0.22), cloud, accent: mix(base, tokenRgb(accentVar), 0.55), seed };
  }

  class AuraCard {
    constructor(card) {
      this.card = card;
      this.canvas = card.querySelector('canvas');
      this.palette = card.dataset.palette || 'sage';
      this.active = false;
      this.pointer = { x: 0.72, y: 0.68, inside: false };
      this.smooth = { x: 0.72, y: 0.68, hover: 0 };
      this.elapsed = 0;
      this.lastTs = 0;
      this.raf = null;
      this.fadeUntil = 0;
      this.gl = null;
      this.failed = false;
    }

    init() {
      if (this.gl || this.failed) return !this.failed;
      const gl = this.canvas.getContext('webgl', { alpha: false, antialias: true, depth: false, stencil: false });
      if (!gl) return this.fail();
      const compile = (type, src) => {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
      };
      const vs = compile(gl.VERTEX_SHADER, VERT);
      const fs = compile(gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) return this.fail();
      const program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return this.fail();
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
      const pos = gl.getAttribLocation(program, 'a_position');
      gl.enableVertexAttribArray(pos);
      gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
      gl.useProgram(program);
      const u = (n) => gl.getUniformLocation(program, n);
      this.u = {
        time: u('u_time'), res: u('u_resolution'), mouse: u('u_mouse'), hover: u('u_hover'),
        base: u('u_baseColor'), mid: u('u_midColor'), cloud: u('u_cloudColor'), accent: u('u_accentColor'), seed: u('u_seed'),
      };
      const spec = paletteFor(this.palette);
      gl.uniform3fv(this.u.base, spec.base);
      gl.uniform3fv(this.u.mid, spec.mid);
      gl.uniform3fv(this.u.cloud, spec.cloud);
      gl.uniform3fv(this.u.accent, spec.accent);
      gl.uniform1f(this.u.seed, spec.seed);
      this.gl = gl;
      this.card.classList.add('is-gl');
      return true;
    }

    fail() {
      this.failed = true;
      this.card.classList.add('is-fallback');
      return false;
    }

    draw() {
      const gl = this.gl;
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2) * 0.75;
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (this.canvas.width !== w || this.canvas.height !== h) {
        this.canvas.width = w;
        this.canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform1f(this.u.time, this.elapsed);
      gl.uniform2f(this.u.res, w, h);
      gl.uniform2f(this.u.mouse, this.smooth.x, this.smooth.y);
      gl.uniform1f(this.u.hover, this.smooth.hover);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    tick = (now) => {
      if (!this.lastTs) this.lastTs = now;
      const dt = Math.min((now - this.lastTs) / 1000, 0.05);
      this.lastTs = now;
      this.elapsed += dt;
      const inside = this.pointer.inside;
      const k = 1 - Math.exp(-dt * 7.5);
      this.smooth.x += ((inside ? this.pointer.x : 0.72) - this.smooth.x) * k;
      this.smooth.y += ((inside ? this.pointer.y : 0.68) - this.smooth.y) * k;
      this.smooth.hover += ((this.active && inside ? 1 : 0) - this.smooth.hover) * k;
      this.draw();
      if (this.active || now < this.fadeUntil || this.smooth.hover > 0.01) {
        this.raf = requestAnimationFrame(this.tick);
      } else {
        this.raf = null;
        this.lastTs = 0;
      }
    };

    setActive(on) {
      if (this.active === on) return;
      this.active = on;
      this.card.classList.toggle('is-active', on);
      if (!this.init()) return;
      if (reduceMotion.matches) {
        this.smooth.hover = 0;
        this.draw();
        return;
      }
      this.fadeUntil = performance.now() + 700;
      if (this.raf === null) this.raf = requestAnimationFrame(this.tick);
    }

    track(e) {
      const rect = this.card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      this.pointer.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      this.pointer.y = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
      this.pointer.inside = true;
    }
  }

  class StatsAura extends HTMLElement {
    connectedCallback() {
      this.cards = [...this.querySelectorAll('.stats-aura__card')].map((el) => new AuraCard(el));
      this.cards.forEach((c) => {
        const el = c.card;
        el.addEventListener('pointerenter', (e) => {
          if (e.pointerType === 'touch') return;
          c.track(e);
          c.setActive(true);
        });
        el.addEventListener('pointermove', (e) => c.track(e));
        el.addEventListener('pointerleave', (e) => {
          if (e.pointerType === 'touch') return;
          c.pointer.inside = false;
          c.setActive(false);
        });
        el.addEventListener('pointerup', (e) => {
          if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
          c.track(e);
          const next = !c.active;
          this.cards.forEach((o) => o !== c && o.setActive(false));
          c.setActive(next);
        });
      });
    }

    disconnectedCallback() {
      (this.cards || []).forEach((c) => c.raf && cancelAnimationFrame(c.raf));
    }
  }

  customElements.define('stats-aura', StatsAura);
})();
