// Recovered from the live Singularity Group B.V. site (singularitygroup.nl) by request of the site owner,
// who has given permission to reuse. Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL).
uniform sampler2D uBruit; uniform float uT, uOp, uR0; varying vec2 vUv; varying vec3 vCol; varying float vA; varying float vSeed;
void main(){
  float d = length(vUv) * 2., an = atan(vUv.y, vUv.x), x = max(d - uR0, 0.);
  float rayons = texture2D(uBruit, vec2(an * .477, x * .9 - uT * .012)).r, fins = texture2D(uBruit, vec2(an * 1.6, x * 2. - uT * .02)).r;
  float poils = pow(texture2D(uBruit, vec2(an * 6.4, x * 3. - uT * .05)).r, 5.) * exp(-x * 30.) * 3.;
  float g = exp(-x * 11.) * 1.4 + exp(-x * 3.2) * .35 * (.4 + rayons * 1.3) + exp(-x * 7.) * fins * .4 + poils;
  g *= smoothstep(uR0 * .9, uR0, d) * (1. - smoothstep(.85, 1., d));
  gl_FragColor = vec4(vCol * g * vA, 1.);
}
