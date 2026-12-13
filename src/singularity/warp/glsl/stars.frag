// Credit: CyberNovaLabs.io / Singularity Group B.V. (used with owner permission)
uniform vec3 uTeinte; varying float vA; void main(){ vec2 c = gl_PointCoord - .5; float d = length(c) * 2.; float v = exp(-d * d * 4.) * (1. - d); if (v * vA < .004) discard; gl_FragColor = vec4(uTeinte * v * vA * .55, 1.); }
