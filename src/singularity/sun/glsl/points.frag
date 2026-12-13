// Recovered from the live Singularity Group B.V. site (singularitygroup.nl) by request of the site owner,
// who has given permission to reuse. Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL).
varying vec3 vCol; varying float vPic;
void main(){
  vec2 c = gl_PointCoord - .5; float d = length(c) * 2.;
  float v = exp(-d * d * 9.);
  if (vPic > .5){ float an = atan(c.y, c.x), s = 0.;
    for (int k = 0; k < 3; k++){ float a0 = float(k) * 1.0472 + 1.5708; s += exp(-abs(sin(an - a0)) * d * 34.) * (1. - d); }
    v = exp(-d * d * 70.) * 1.6 + exp(-d * 7.) * .2 + s * .9; }
  if (v < .01) discard;
  gl_FragColor = vec4(vCol * v, 1.);
}
