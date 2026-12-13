// Recovered from the live Singularity Group B.V. site (singularitygroup.nl) by request of the site owner,
// who has given permission to reuse. Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL).
uniform float uT, uOp; varying vec2 vUv; varying vec3 vCol; varying float vA; varying float vSeed;
void main(){ float v = exp(-abs(vUv.y) * 90.) * exp(-abs(vUv.x) * 3.2) * (.85 + .15 * sin(uT * .9));
  gl_FragColor = vec4(vCol * v * vA, 1.); }
