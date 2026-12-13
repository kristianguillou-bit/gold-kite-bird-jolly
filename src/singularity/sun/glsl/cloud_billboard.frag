// Recovered from the live Singularity Group B.V. site (singularitygroup.nl) by request of the site owner,
// who has given permission to reuse. Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL).
uniform sampler2D uBruit; uniform float uT, uDur, uRelief;
varying vec2 vUv; varying vec3 vCol; varying float vA; varying float vSeed;
void main(){
  float r = length(vUv) * 2.;
  float n = texture2D(uBruit, vUv * .55 + vec2(vSeed * 3.7, vSeed * 9.1) + uT * .003).r;
  float n2 = texture2D(uBruit, vUv * 1.6 + vec2(vSeed * 5.3, vSeed * 1.7) - uT * .002).r;
  float d = r + (n - .5) * 1.2 + (n2 - .5) * .4;
  float a = (1. - smoothstep(1. - uDur, 1., d)) * vA;
  if (a < .003) discard;
  vec3 c = vCol * mix(1., .55 + n * .9 + n2 * .3, uRelief);
  gl_FragColor = vec4(c * a, a);
}
