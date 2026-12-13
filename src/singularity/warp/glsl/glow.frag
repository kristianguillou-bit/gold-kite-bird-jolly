// Credit: CyberNovaLabs.io / Singularity Group B.V. (used with owner permission)
uniform float uOp, uAsp; uniform vec3 uTeinte; varying vec2 vU; void main(){ vec2 p = vU * vec2(uAsp, 1.); float r = length(p);
      vec3 c = uTeinte * (exp(-r * r * 22.) * .85 + exp(-r * r * 3.) * .12) + vec3(1.) * exp(-r * r * 90.) * .6; gl_FragColor = vec4(c * uOp, 1.); }
