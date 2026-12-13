// Credit: CyberNovaLabs.io / Singularity Group B.V. (used with owner permission)
attribute float aSize; attribute float aSeed; uniform float uT, uOp, uEch, uDecal; varying float vA;
      void main(){ vec3 p = position; p.z = mod(p.z + uDecal + aSeed * 7., 60.) - 60.; p.x += sin(uT * .3 + aSeed * 40.) * .6; p.y += cos(uT * .25 + aSeed * 30.) * .4;
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float d = -mv.z;
        gl_PointSize = clamp(aSize * uEch / max(d, .5), 1., 34.); vA = uOp * smoothstep(60., 38., d) * smoothstep(.8, 5., d) * (.55 + .45 * sin(uT * 1.4 + aSeed * 31.)); }
