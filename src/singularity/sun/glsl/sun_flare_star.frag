// Recovered from the live Singularity Group B.V. site (singularitygroup.nl) by request of the site owner,
// who has given permission to reuse. Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL).
uniform float uT, uOp; varying vec2 vUv; varying vec3 vCol; varying float vA; varying float vSeed;
void main(){ float d = length(vUv) * 2., an = atan(vUv.y, vUv.x), s = 0.;
  for (int k = 0; k < 3; k++){ float a0 = float(k) * 1.0472 + 1.5708; s += exp(-abs(sin(an - a0)) * d * 90.) * (1. - d); }
  gl_FragColor = vec4(vCol * s * vA * (.9 + .1 * sin(uT * 1.3)), 1.); }
