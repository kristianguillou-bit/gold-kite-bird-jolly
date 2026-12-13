// Recovered from the live Singularity Group B.V. site (singularitygroup.nl) by request of the site owner,
// who has given permission to reuse. Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL).
varying vec3 vCol; varying float vPic;
void main(){ vec2 c = gl_PointCoord - .5; float d = length(c) * 2.; float v = exp(-d * d * 3.5) * (1. - d);
  if (v < .01) discard; gl_FragColor = vec4(vCol * v, 1.); }
