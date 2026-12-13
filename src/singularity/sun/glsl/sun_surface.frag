// Recovered from the live Singularity Group B.V. site (singularitygroup.nl) by request of the site owner,
// who has given permission to reuse. Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL).
// NOTE: sun_surface.frag = noise3d_chunk.glsl prepended to the code below (already concatenated in this file).
float h31(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float b3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fb(vec3 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++){ s += a * b3(p); p = p * 2.03 + 3.1; a *= .5; } return s; }
uniform float uT, uOp; varying vec3 vP, vN, vV;
void main(){
  vec3 p = normalize(vP); float t = uT * .02;
  vec3 w = vec3(fb(p * 6. + t), fb(p * 6. - t + 4.), fb(p * 6. + 9.)) - .5;
  float g = fb(p * 34. + w * 1.6 + vec3(t * 3., -t * 2., t)); g = mix(g, pow(1. - abs(g * 2. - 1.), 1.6), .45);
  float g2 = fb(p * 70. + vec3(-t * 5., t * 4., 0.));
  float act = fb(p * 3.2 + vec3(t * .5, 0., -t * .4));
  float tache = smoothstep(.69, .76, act) * smoothstep(.55, .9, fb(p * 11. + 2.));
  float facule = smoothstep(.58, .7, act) * (1. - tache);
  float mu = clamp(dot(vN, vV), 0., 1.), bord = pow(mu, .5);
  float res = smoothstep(.62, .7, fb(p * 9. + w * 2.)) * .35;
  float I = .38 + g * .8 + g2 * .28 + res;
  vec3 c = mix(vec3(.95, .25, .03), vec3(1., .72, .3), clamp(I - .2, 0., 1.)) * (.3 + 1.15 * bord);
  c += vec3(1., .85, .55) * facule * .45 * bord;
  c *= 1. - tache * .88;
  c += vec3(1., .5, .15) * pow(1. - mu, 3.) * .5;

  vec3 o = c * 1.3; float mx = max(o.r, max(o.g, o.b)); if (mx > .82) o *= (.82 + .18 * (1. - exp(-(mx - .82) * 3.))) / mx;
  gl_FragColor = vec4(o * uOp, uOp);
}
