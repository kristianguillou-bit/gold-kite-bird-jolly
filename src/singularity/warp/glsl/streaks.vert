// Credit: CyberNovaLabs.io / Singularity Group B.V. (used with owner permission)
attribute float aQueue; attribute float aSeed; uniform float uDecal, uLong, uOp, uTors; varying float vA; varying float vS;
      void main(){ vec3 p = position; p.z = mod(p.z + uDecal * (.7 + aSeed * .6), 140.) - 140.; p.z -= aQueue * uLong * (.5 + aSeed); float tw = uTors * (-p.z) / 45.; p.xy = mat2(cos(tw), -sin(tw), sin(tw), cos(tw)) * p.xy;
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float d = -mv.z;
        vA = uOp * smoothstep(140., 70., d) * smoothstep(1., 9., d) * (1. - aQueue) * (.35 + .65 * aSeed); vS = aSeed; }
