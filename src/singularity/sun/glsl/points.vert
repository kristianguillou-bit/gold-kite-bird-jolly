// Recovered from the live Singularity Group B.V. site (singularitygroup.nl) by request of the site owner,
// who has given permission to reuse. Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL).
attribute float aSize; attribute vec3 aCol; attribute float aSeed;
uniform float uT, uOp, uEch;
varying vec3 vCol; varying float vPic;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  gl_Position = projectionMatrix * mv;
  float sc = .78 + .22 * sin(uT * (1.3 + aSeed * 2.) + aSeed * 40.);
  vPic = step(.993, aSeed);
  gl_PointSize = clamp(aSize * uEch / -mv.z * (1. + vPic * 5.), 1., 110.);
  vCol = aCol * uOp * mix(1., sc, step(.6, aSeed));
}
