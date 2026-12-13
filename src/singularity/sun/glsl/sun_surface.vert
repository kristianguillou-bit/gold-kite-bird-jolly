// Recovered from the live Singularity Group B.V. site (singularitygroup.nl) by request of the site owner,
// who has given permission to reuse. Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL).
varying vec3 vP, vN, vV;
void main(){ vP = position; vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }
