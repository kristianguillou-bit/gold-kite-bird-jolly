// Recovered from the live Singularity Group B.V. site (singularitygroup.nl) by request of the site owner,
// who has given permission to reuse. Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL).
attribute vec3 iPos; attribute float iSize; attribute vec3 iCol; attribute float iAlpha; attribute float iSeed; attribute vec4 iFlux;
uniform float uT, uOp, uBoug;
varying vec2 vUv; varying vec3 vCol; varying float vA; varying float vSeed;
void main(){
  vec3 p = iPos; float a = iAlpha * uOp, s = iSize;
  if (iFlux.w > 0.){ float ph = fract(uT / iFlux.w + iSeed * 7.31); p += iFlux.xyz * ph; a *= sin(ph * 3.14159); s *= .45 + ph * 1.6; }
  p += vec3(sin(uT * .13 + iSeed * 40.), sin(uT * .11 + iSeed * 23.) * .6, cos(uT * .1 + iSeed * 17.)) * s * uBoug;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  float ro = iSeed * 6.2832 + uT * (fract(iSeed * 7.3) - .5) * .1;
  mv.xy += mat2(cos(ro), -sin(ro), sin(ro), cos(ro)) * position.xy * s;
  gl_Position = projectionMatrix * mv;
  vUv = position.xy; vCol = iCol; vA = a; vSeed = iSeed;
}
