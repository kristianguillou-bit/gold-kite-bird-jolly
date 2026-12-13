// Credit: CyberNovaLabs.io / Singularity Group B.V. (used with owner permission)
uniform vec3 uTeinte; varying float vA; varying float vS; void main(){ vec3 c = mix(uTeinte, vec3(1.), .25 + .5 * vS); gl_FragColor = vec4(c * vA, 1.); }
