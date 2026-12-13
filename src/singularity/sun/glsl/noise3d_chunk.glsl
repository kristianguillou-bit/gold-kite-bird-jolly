// Recovered from the live Singularity Group B.V. site (singularitygroup.nl) by request of the site owner,
// who has given permission to reuse. Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL).
float h31(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float b3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fb(vec3 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++){ s += a * b3(p); p = p * 2.03 + 3.1; a *= .5; } return s; }
