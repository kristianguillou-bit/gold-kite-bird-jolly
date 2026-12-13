// Recovered from the live Singularity Group B.V. site (singularitygroup.nl) by request of the site owner,
// who has given permission to reuse. Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL).
//
// Light-speed / hyperspace "voyage" effect (style 0, "lumiere" = light) as a standalone ES module.
// Source: univers3d.js -> objects gt (star field), J (streaks + glow overlay), the per-frame block driven by X (voyage intensity),
//         and the "o-voyage" handler. Shaders are copied verbatim; the class/API around them is a clean rewrite.
//
// Layers drawn (all additive, depthTest off):
//   1. stars    : 900 (360 mobile) point sprites that stream toward the camera (uDecal scrolls z)
//   2. streaks  : 1500 (650 mobile) 2-vertex line segments; the tail is stretched by uLong = 1 + 46*X^2 and scrolls at 8 + 320*X units/s
//   3. glow     : full-screen additive radial bloom, opacity X^2 * 0.9 (tinted)
// Also exposes fovPlus = 24*X^2 (degrees) which the original adds to the world camera FOV while jumping.

export const WARP_STYLE = { lig: 1, tors: 0, lon: 46, vit: 320, lueur: 0.9 }; // original STY[0] "lumiere"

const STAR_VERT = `attribute float aSize; attribute float aSeed; uniform float uT, uOp, uEch, uDecal; varying float vA;
      void main(){ vec3 p = position; p.z = mod(p.z + uDecal + aSeed * 7., 60.) - 60.; p.x += sin(uT * .3 + aSeed * 40.) * .6; p.y += cos(uT * .25 + aSeed * 30.) * .4;
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float d = -mv.z;
        gl_PointSize = clamp(aSize * uEch / max(d, .5), 1., 34.); vA = uOp * smoothstep(60., 38., d) * smoothstep(.8, 5., d) * (.55 + .45 * sin(uT * 1.4 + aSeed * 31.)); }`;
const STAR_FRAG = "uniform vec3 uTeinte; varying float vA; void main(){ vec2 c = gl_PointCoord - .5; float d = length(c) * 2.; float v = exp(-d * d * 4.) * (1. - d); if (v * vA < .004) discard; gl_FragColor = vec4(uTeinte * v * vA * .55, 1.); }";

const STREAK_VERT = `attribute float aQueue; attribute float aSeed; uniform float uDecal, uLong, uOp, uTors; varying float vA; varying float vS;
      void main(){ vec3 p = position; p.z = mod(p.z + uDecal * (.7 + aSeed * .6), 140.) - 140.; p.z -= aQueue * uLong * (.5 + aSeed); float tw = uTors * (-p.z) / 45.; p.xy = mat2(cos(tw), -sin(tw), sin(tw), cos(tw)) * p.xy;
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float d = -mv.z;
        vA = uOp * smoothstep(140., 70., d) * smoothstep(1., 9., d) * (1. - aQueue) * (.35 + .65 * aSeed); vS = aSeed; }`;
const STREAK_FRAG = "uniform vec3 uTeinte; varying float vA; varying float vS; void main(){ vec3 c = mix(uTeinte, vec3(1.), .25 + .5 * vS); gl_FragColor = vec4(c * vA, 1.); }";

const GLOW_VERT = "varying vec2 vU; void main(){ vU = position.xy; gl_Position = vec4(position.xy, 0., 1.); }";
const GLOW_FRAG = `uniform float uOp, uAsp; uniform vec3 uTeinte; varying vec2 vU; void main(){ vec2 p = vU * vec2(uAsp, 1.); float r = length(p);
      vec3 c = uTeinte * (exp(-r * r * 22.) * .85 + exp(-r * r * 3.) * .12) + vec3(1.) * exp(-r * r * 90.) * .6; gl_FragColor = vec4(c * uOp, 1.); }`;

const smooth01 = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };

/**
 * createWarp(THREE, renderer, { mobile })
 *   warp.start({ duration = 2600, mode = 'hump' | 'arrive', tint, onDone })
 *        'hump'   = original envelope: 0 -> 1 -> 0 (sin^0.75 over the duration)  [ORIGINAL]
 *        'arrive' = starts at full light speed and decelerates to 0              [ADDED here for page-arrival use]
 *   warp.update(dtSeconds, { aspect })   // advance envelope + uniforms (call every frame)
 *   warp.render()                        // draws stars + streaks + glow on top of whatever is in the framebuffer (no clear)
 *   warp.intensity                       // X in 0..1 (smoothed)
 *   warp.fovPlus                         // 24 * X^2, add to your main camera FOV while warping (original behaviour)
 *   warp.setIntensity(x)                 // manual control (cancels start() animation)
 *   warp.tint                            // THREE.Color-ish [r,g,b] base colour 0..1 (default cool blue-white [.75,.85,1])
 *   warp.resize()                        // call on renderer resize
 */
export function createWarp(THREE, renderer, { mobile = false, starsOpacity = 1 } = {}) {
  const t = THREE;
  const add = { transparent: true, depthWrite: false, depthTest: false, blending: t.AdditiveBlending };
  const tintColor = new t.Color(0.75, 0.85, 1);
  const uDecal = { value: 0 };

  // ---- stars
  const nStars = mobile ? 360 : 900;
  const sp = new Float32Array(nStars * 3), ss = new Float32Array(nStars), sd = new Float32Array(nStars);
  for (let i = 0; i < nStars; i++) {
    sp[i * 3] = (Math.random() - 0.5) * 64; sp[i * 3 + 1] = (Math.random() - 0.5) * 40; sp[i * 3 + 2] = -Math.random() * 60;
    ss[i] = 0.5 + Math.random() * Math.random() * 2.4; sd[i] = Math.random();
  }
  const sg = new t.BufferGeometry();
  sg.setAttribute('position', new t.BufferAttribute(sp, 3)); sg.setAttribute('aSize', new t.BufferAttribute(ss, 1)); sg.setAttribute('aSeed', new t.BufferAttribute(sd, 1));
  const starU = { uT: { value: 0 }, uOp: { value: 0 }, uEch: { value: 1 }, uDecal: { value: 0 }, uTeinte: { value: new t.Color(1, 0.85, 0.7) } };
  const stars = new t.Points(sg, new t.ShaderMaterial({ uniforms: starU, vertexShader: STAR_VERT, fragmentShader: STAR_FRAG, ...add }));
  stars.frustumCulled = false;
  const starScene = new t.Scene(); starScene.add(stars);
  const starCam = new t.PerspectiveCamera(55, 1, 0.1, 200);

  // ---- streaks
  const nStreak = mobile ? 650 : 1500;
  const stp = new Float32Array(nStreak * 6), stq = new Float32Array(nStreak * 2), stseed = new Float32Array(nStreak * 2);
  for (let c = 0; c < nStreak; c++) {
    const ang = Math.random() * Math.PI * 2, rad = 1.3 + Math.pow(Math.random(), 0.55) * 15, z = -Math.random() * 140, seed = Math.random();
    for (let k = 0; k < 2; k++) {
      const o = (c * 2 + k) * 3;
      stp[o] = Math.cos(ang) * rad; stp[o + 1] = Math.sin(ang) * rad; stp[o + 2] = z; stq[c * 2 + k] = k; stseed[c * 2 + k] = seed;
    }
  }
  const stg = new t.BufferGeometry();
  stg.setAttribute('position', new t.BufferAttribute(stp, 3)); stg.setAttribute('aQueue', new t.BufferAttribute(stq, 1)); stg.setAttribute('aSeed', new t.BufferAttribute(stseed, 1));
  const streakU = { uDecal, uLong: { value: 1 }, uOp: { value: 0 }, uTors: { value: 0 }, uTeinte: { value: tintColor } };
  const streaks = new t.LineSegments(stg, new t.ShaderMaterial({ uniforms: streakU, vertexShader: STREAK_VERT, fragmentShader: STREAK_FRAG, ...add }));
  streaks.frustumCulled = false;
  const streakScene = new t.Scene(); streakScene.add(streaks);
  const streakCam = new t.PerspectiveCamera(70, 1, 0.1, 300);

  // ---- glow overlay (clip-space quad, any camera)
  const glowU = { uOp: { value: 0 }, uAsp: { value: 1 }, uTeinte: { value: tintColor } };
  const glow = new t.Mesh(new t.PlaneGeometry(2, 2), new t.ShaderMaterial({ uniforms: glowU, vertexShader: GLOW_VERT, fragmentShader: GLOW_FRAG, ...add }));
  const glowScene = new t.Scene(); glowScene.add(glow);
  const dummyCam = new t.PerspectiveCamera();

  const api = {
    intensity: 0, fovPlus: 0, tint: [0.75, 0.85, 1], active: false, time: 0,
    _anim: null, aspect: 1,
    start({ duration = 2600, mode = 'hump', tint, onDone } = {}) {
      if (tint) api.tint = tint;
      api._anim = { t0: performance.now(), D: Math.max(1200, duration), mode, onDone };
      if (mode === 'arrive') api.intensity = 1;
      api.active = true;
    },
    setIntensity(x) { api._anim = null; api.intensity = x; api.active = x > 0.001; },
    resize() { starU.uEch.value = renderer.domElement.height * 0.05; },
    update(dt, { aspect = renderer.domElement.width / renderer.domElement.height } = {}) {
      dt = Math.min(0.05, dt); api.time += dt; api.aspect = aspect;
      if (api._anim) {
        const a = api._anim, f = Math.min(1, (performance.now() - a.t0) / a.D);
        const target = a.mode === 'arrive' ? 1 - smooth01((f - 0.12) / 0.88) : Math.pow(Math.sin(Math.PI * f), 0.75);
        api.intensity += (target - api.intensity) * Math.min(1, dt * 9);
        if (f >= 1) { api._anim = null; api.intensity = 0; api.active = false; a.onDone && a.onDone(); }
      }
      const X = api.intensity, S = WARP_STYLE;
      api.fovPlus = 24 * X * X;
      const k = api.tint;
      tintColor.setRGB(0.55 + 0.45 * k[0], 0.55 + 0.45 * k[1], 0.55 + 0.45 * k[2]);
      // stars: ambient drift (1.2) + scroll speed grows with X*90
      starU.uT.value = api.time; starU.uOp.value = starsOpacity; starU.uEch.value = renderer.domElement.height * 0.05;
      starU.uDecal.value += (1.2 + X * 90) * dt; starU.uTeinte.value.setRGB(k[0], k[1], k[2]);
      starCam.aspect = aspect; starCam.fov = aspect < 1 ? 68 : 55; starCam.updateProjectionMatrix();
      // streaks
      uDecal.value += (8 + S.vit * X) * dt;
      streakU.uLong.value = 1 + S.lon * X * X; streakU.uOp.value = Math.min(1, X * 1.4) * S.lig; streakU.uTors.value = S.tors * X;
      streaks.rotation.z += dt * (0.04 + (0.5 + S.tors * 0.5) * X);
      streakCam.aspect = aspect; streakCam.fov = (aspect < 1 ? 80 : 68) + 26 * X; streakCam.updateProjectionMatrix();
      // glow
      glowU.uOp.value = X * X * S.lueur; glowU.uAsp.value = aspect;
    },
    render() {
      const X = api.intensity, prev = renderer.autoClear;
      renderer.autoClear = false;
      if (starU.uOp.value > 0.001) renderer.render(starScene, starCam);
      if (X > 0.01) { renderer.render(streakScene, streakCam); renderer.render(glowScene, dummyCam); }
      renderer.autoClear = prev;
    },
    dispose() { [sg, stg, glow.geometry].forEach(g => g.dispose()); [stars, streaks, glow].forEach(m => m.material.dispose()); },
  };
  api.resize();
  return api;
}
