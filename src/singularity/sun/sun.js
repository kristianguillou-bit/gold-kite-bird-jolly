// Recovered from the live Singularity Group B.V. site (singularitygroup.nl) by request of the site owner,
// who has given permission to reuse. Original work: CyberNovaLabs.io / Singularity Group B.V. (three.js r170, GLSL).
//
// Sun (the "soleil" world of the Singularity Group site) as a standalone ES module.
// Original identifiers are the minified ones from mondes3d.js (see NOTES.md for a legend):
//   Xt=rng(seed)  Z=mixColor  m=gaussian  Ye=makeNoiseTexture  _=cloud billboards  Mt=points  Jt=skyStars  Zt=newWorld  Qt=aimCamera
import { V_CLOUD as _e, F_CLOUD as be, V_POINTS as ie, F_POINTS as ye, F_DUST as oe, NOISE3 as Ne,
         V_SURFACE as Xe, F_SURFACE as $e, F_CORONA as Je, F_FLARE_STREAK as Ze, F_FLARE_STAR as Qe } from './shaders.js';

function Xt(o) {
    let gt = o >>> 0;
    return () => {
        gt = gt + 1831565813 >>> 0;
        let V = gt;
        return V = Math.imul(V ^ V >>> 15, V | 1), V ^= V + Math.imul(V ^ V >>> 7, V | 61), ((V ^ V >>> 14) >>> 0) / 4294967296
    }
}

function m(o) {
    let gt = 0,
        V = 0;
    for (; !gt;) gt = o();
    return V = o(), Math.sqrt(-2 * Math.log(gt)) * Math.cos(2 * Math.PI * V)
}
const Z = (o, gt, V) => [o[0] + (gt[0] - o[0]) * V, o[1] + (gt[1] - o[1]) * V, o[2] + (gt[2] - o[2]) * V];

function Ye(o) {
    const V = new Uint8Array(65536),
        W = Xt(7),
        ne = [
            [8, .5],
            [16, .25],
            [32, .13],
            [64, .07],
            [128, .05]
        ],
        Tt = ne.map(([Ot]) => {
            const Bt = new Float32Array(Ot * Ot);
            for (let Dt = 0; Dt < Ot * Ot; Dt++) Bt[Dt] = W();
            return Bt
        });
    for (let Ot = 0; Ot < 256; Ot++)
        for (let Bt = 0; Bt < 256; Bt++) {
            let Dt = 0;
            for (let le = 0; le < ne.length; le++) {
                const [_, Mt] = ne[le], Jt = Tt[le], Zt = Bt / 256 * _, Qt = Ot / 256 * _, Me = Math.floor(Zt), Nt = Math.floor(Qt);
                let kt = Zt - Me,
                    ue = Qt - Nt;
                kt = kt * kt * (3 - 2 * kt), ue = ue * ue * (3 - 2 * ue);
                const pe = Me % _,
                    fe = (Me + 1) % _,
                    ce = Nt % _,
                    Kt = (Nt + 1) % _,
                    de = Jt[ce * _ + pe] + (Jt[ce * _ + fe] - Jt[ce * _ + pe]) * kt,
                    we = Jt[Kt * _ + pe] + (Jt[Kt * _ + fe] - Jt[Kt * _ + pe]) * kt;
                Dt += (de + (we - de) * ue) * Mt
            }
            V[Ot * 256 + Bt] = Math.max(0, Math.min(255, Dt * 255))
        }
    const $t = new o.DataTexture(V, 256, 256, o.RedFormat);
    return $t.wrapS = $t.wrapT = o.RepeatWrapping, $t.magFilter = $t.minFilter = o.LinearFilter, $t.needsUpdate = !0, $t
}

/**
 * createSun(THREE, renderer, { mobile })
 * returns { scene, camera, uniforms:{uT,uOp}, interaction, update(time, opts), resize(), dispose() }
 *  - Draw with: renderer.render(sun.scene, sun.camera)  (renderer.autoClear = false; clear to black yourself)
 *  - update(timeSeconds, { approach: 0..1, pointerX: -1..1, pointerY: -1..1, aspect })
 *      approach 0..1 dollies the camera in (distance 64 -> 38 units); original ramps it over 12 s after arrival.
 *  - interaction.fovPlus (0..5 effective) widens the FOV: the original ties it to the warp intensity (24*X^2).
 *  - call resize() whenever the renderer size / pixel ratio changes (updates point-size scale uEch).
 */
export function createSun(THREE, renderer, { mobile = false } = {}) {
  const o = THREE, gt = renderer, V = !!mobile;
  const W = { yaw: 0, pitch: 0, zoom: 1, entree: 1, fovPlus: 0, gyroY: 0, gyroP: 0 }; // 'interaction' state (drag / zoom / warp FOV push)
    const ne = new o.Vector3(0, 1, 0),
        Tt = new o.Vector3,
        $t = new o.Vector3,
        Ot = Ye(o),
        Bt = V ? .45 : 1,
        Dt = {
            value: 1
        };

    function le() {
        Dt.value = gt.domElement.height * .11
    }

    function _(e, t) {
        const u = e.length,
            h = new o.InstancedBufferGeometry,
            B = new o.PlaneGeometry(1, 1);
        h.setIndex(B.index), h.setAttribute("position", B.attributes.position);
        const R = new Float32Array(u * 3),
            K = new Float32Array(u),
            H = new Float32Array(u * 3),
            L = new Float32Array(u),
            G = new Float32Array(u),
            I = new Float32Array(u * 4);
        e.forEach((Q, N) => {
            R.set(Q.p, N * 3), K[N] = Q.s, H.set(Q.c, N * 3), L[N] = Q.a, G[N] = Q.e, I.set(Q.f || [0, 0, 0, 0], N * 4)
        }), h.setAttribute("iPos", new o.InstancedBufferAttribute(R, 3)), h.setAttribute("iSize", new o.InstancedBufferAttribute(K, 1)), h.setAttribute("iCol", new o.InstancedBufferAttribute(H, 3)), h.setAttribute("iAlpha", new o.InstancedBufferAttribute(L, 1)), h.setAttribute("iSeed", new o.InstancedBufferAttribute(G, 1)), h.setAttribute("iFlux", new o.InstancedBufferAttribute(I, 4)), h.instanceCount = u;
        const E = t.additif,
            nt = new o.ShaderMaterial({
                uniforms: Object.assign({
                    uBruit: {
                        value: Ot
                    },
                    uDur: {
                        value: t.dur || .45
                    },
                    uRelief: {
                        value: t.relief == null ? 1 : t.relief
                    },
                    uBoug: {
                        value: t.boug == null ? .05 : t.boug
                    }
                }, t.U),
                vertexShader: _e,
                fragmentShader: t.frag || be,
                transparent: !0,
                depthWrite: !1,
                depthTest: !1,
                blending: E ? o.AdditiveBlending : o.NormalBlending,
                premultipliedAlpha: !E
            }),
            it = new o.Mesh(h, nt);
        return it.frustumCulled = !1, it
    }

    function Mt(e, t) {
        const u = e.length,
            h = new o.BufferGeometry,
            B = new Float32Array(u * 3),
            R = new Float32Array(u),
            K = new Float32Array(u * 3),
            H = new Float32Array(u);
        e.forEach((I, E) => {
            B.set(I.p, E * 3), R[E] = I.s, K.set(I.c, E * 3), H[E] = I.e
        }), h.setAttribute("position", new o.BufferAttribute(B, 3)), h.setAttribute("aSize", new o.BufferAttribute(R, 1)), h.setAttribute("aCol", new o.BufferAttribute(K, 3)), h.setAttribute("aSeed", new o.BufferAttribute(H, 1));
        const L = new o.ShaderMaterial({
                uniforms: Object.assign({
                    uEch: Dt
                }, t.U),
                vertexShader: ie,
                fragmentShader: t.frag || ye,
                transparent: !0,
                depthWrite: !1,
                depthTest: !1,
                blending: o.AdditiveBlending
            }),
            G = new o.Points(h, L);
        return G.frustumCulled = !1, G
    }

    function Jt(e, t, u, h) {
        const B = [];
        for (let R = 0; R < u * Bt; R++) {
            const K = e() * 6.283,
                H = Math.acos(2 * e() - 1),
                L = h * (.35 + e() * .65),
                G = e(),
                I = G < .3 ? [.7, .8, 1] : G < .8 ? [1, .92, .8] : [1, .7, .45],
                E = .25 + e() * e() * 1.2;
            B.push({
                p: [Math.sin(H) * Math.cos(K) * L, Math.cos(H) * L, Math.sin(H) * Math.sin(K) * L],
                s: (.8 + e() * 1.6) * L / 60,
                c: I.map(nt => nt * E),
                e: e()
            })
        }
        return Mt(B, {
            U: t
        })
    }

    function Zt(e) {
        const t = {
                uT: {
                    value: 0
                },
                uOp: {
                    value: 1
                }
            },
            u = new o.Scene,
            h = new o.PerspectiveCamera(50, 1, .1, 4e3);
        return {
            nom: e,
            U: t,
            sc: u,
            cam: h,
            maj: null
        }
    }

    function Qt(e, t, u, h) {
        if (e.cam.aspect = h, e.cam.fov = (h < 1 ? 68 : 50) + (e.tour ? Math.min(W.fovPlus || 0, 5) : W.fovPlus || 0), e.cam.updateProjectionMatrix(), Tt.set(t[0] - u[0], t[1] - u[1], t[2] - u[2]), W) {
            let B = W.yaw + (W.gyroY || 0),
                R = W.pitch + (W.gyroP || 0);
            if (!e.tour) {
                const G = e.plat || .55;
                B = G * Math.tanh(B / G), R = G * .6 * Math.tanh(R / (G * .6))
            }
            W.zmin = e.tour ? e.zmin || .15 : .45, W.zmax = e.tour ? e.zmax || 2.2 : 1.8, Tt.applyAxisAngle(ne, B), $t.crossVectors(Tt, ne).normalize();
            const K = Tt.angleTo(ne);
            Tt.applyAxisAngle($t, Math.max(.12 - K, Math.min(Math.PI - .12 - K, R)));
            const H = e.tour ? Math.min(W.entree || 1, 1.04) : W.entree || 1,
                L = (W.zoom || 1) * H;
            Tt.multiplyScalar(!e.tour && e.plat && e.plat < .5 ? Math.min(L, 1.12) : L)
        }
        e.cam.position.set(u[0] + Tt.x, u[1] + Tt.y, u[2] + Tt.z), e.cam.lookAt(...u)
    }

  const Nt = {}, kt = {};
    kt.soleil = () => {
        const e = Zt("soleil"),
            t = Xt(97),
            u = 10,
            h = new o.Group;
        e.sc.add(Jt(t, e.U, 2200, 900));
        const B = _([{
            p: [0, 0, -1],
            s: u * 9,
            c: [1, .55, .18],
            a: 1,
            e: .2
        }], {
            U: Object.assign({
                uR0: {
                    value: u / (u * 9) * 2
                }
            }, e.U),
            additif: !0,
            frag: Je,
            boug: 0
        });
        e.sc.add(B);
        const R = B.geometry.attributes.iAlpha,
            K = new o.Mesh(new o.SphereGeometry(u, V ? 96 : 160, V ? 64 : 120), new o.ShaderMaterial({
                uniforms: e.U,
                vertexShader: Xe,
                fragmentShader: $e.replace("float t = uT * .02;", "float t = uT * .034;"),
                depthTest: !1,
                depthWrite: !1,
                transparent: !0
            }));
        h.add(K);
        const H = V ? 14 : 26,
            L = V ? 200 : 320,
            G = [];
        for (let x = 0; x < H; x++) {
            const s = (t() < .5 ? 1 : -1) * (.15 + t() * .45),
                i = t() * 6.283,
                d = [Math.cos(s) * Math.cos(i), Math.sin(s), Math.cos(s) * Math.sin(i)],
                g = .12 + t() * .3,
                C = t() * 6.283,
                O = [Math.cos(s + Math.sin(C) * g) * Math.cos(i + Math.cos(C) * g), Math.sin(s + Math.sin(C) * g), Math.cos(s + Math.sin(C) * g) * Math.sin(i + Math.cos(C) * g)],
                k = d[1] * O[2] - d[2] * O[1],
                b = d[2] * O[0] - d[0] * O[2],
                F = d[0] * O[1] - d[1] * O[0],
                D = Math.hypot(k, b, F) || 1;
            G.push({
                A: d,
                B: O,
                N: [k / D, b / D, F / D],
                h: u * (.12 + t() * .5),
                v: (.04 + t() * .08) * (t() < .5 ? 1 : -1)
            })
        }
        const I = H * L,
            E = new Float32Array(I * 3),
            nt = new Float32Array(I),
            it = new Float32Array(I * 3),
            Q = new Float32Array(I),
            N = [];
        for (let x = 0; x < I; x++) {
            N.push({
                a: Math.floor(x / L),
                s0: t(),
                w: m(t) * .6,
                k: t()
            }), nt[x] = 3 + t() * 5, Q[x] = t() * .9;
            const s = (x / L | 0) % 2 === 1,
                i = s ? Z([1, .6, .26], [1, .78, .45], t()) : Z([1, .3, .06], [1, .72, .35], t());
            s && (nt[x] = 1.4 + t() * 1.8), it.set(i.map(d => d * (s ? .28 : .55)), x * 3)
        }
        const J = new o.BufferGeometry;
        J.setAttribute("position", new o.BufferAttribute(E, 3)), J.setAttribute("aSize", new o.BufferAttribute(nt, 1));
        const Y = new o.BufferAttribute(it, 3),
            X = it.slice();
        J.setAttribute("aCol", Y), J.setAttribute("aSeed", new o.BufferAttribute(Q, 1));
        const bt = new o.Points(J, new o.ShaderMaterial({
            uniforms: Object.assign({
                uEch: Dt
            }, e.U),
            vertexShader: ie,
            fragmentShader: oe,
            transparent: !0,
            depthWrite: !1,
            depthTest: !1,
            blending: o.AdditiveBlending
        }));
        bt.frustumCulled = !1, h.add(bt);
        const ct = V ? 700 : 1600,
            T = new Float32Array(ct * 3),
            lt = new Float32Array(ct),
            mt = new Float32Array(ct * 3),
            vt = new Float32Array(ct),
            st = [];
        for (let x = 0; x < ct; x++) st.push([m(t) * .35, m(t) * .35, m(t) * .35, .5 + t() * 1.3, t() * .6]), lt[x] = 1.6 + t() * 3, vt[x] = t() * .9;
        const At = new o.BufferGeometry;
        At.setAttribute("position", new o.BufferAttribute(T, 3)), At.setAttribute("aSize", new o.BufferAttribute(lt, 1));
        const wt = new o.BufferAttribute(mt, 3);
        At.setAttribute("aCol", wt), At.setAttribute("aSeed", new o.BufferAttribute(vt, 1));
        const ut = new o.Points(At, new o.ShaderMaterial({
            uniforms: Object.assign({
                uEch: Dt
            }, e.U),
            vertexShader: ie,
            fragmentShader: oe,
            transparent: !0,
            depthWrite: !1,
            depthTest: !1,
            blending: o.AdditiveBlending
        }));
        ut.frustumCulled = !1, h.add(ut);
        const St = [];
        for (let x = 0; x < 900 * Bt; x++) {
            const s = t() * 6.283,
                i = Math.acos(2 * t() - 1),
                d = [Math.sin(i) * Math.cos(s), Math.cos(i), Math.sin(i) * Math.sin(s)];
            St.push({
                p: d.map(g => g * u * 1.02),
                s: .9 + t() * 1.4,
                c: [1, .6, .25].map(g => g * .03),
                a: 1,
                e: t(),
                f: [...d.map(g => g * u * 2.2), 7 + t() * 8]
            })
        }
        h.add(_(St, {
            U: e.U,
            additif: !0,
            dur: .7
        })), e.sc.add(h);
        const Lt = _([{
                p: [0, 0, 2],
                s: u * 14,
                c: [1, .7, .4],
                a: .35,
                e: .7
            }], {
                U: e.U,
                additif: !0,
                frag: Ze,
                boug: 0
            }),
            Rt = _([{
                p: [0, 0, 3],
                s: u * 16,
                c: [1, .8, .55],
                a: .22,
                e: .5
            }], {
                U: e.U,
                additif: !0,
                frag: Qe,
                boug: 0
            });
        e.sc.add(Lt), e.sc.add(Rt);
        const Ct = Lt.geometry.attributes.iAlpha,
            p = Rt.geometry.attributes.iAlpha,
            M = new o.Vector3,
            w = new o.Vector3;
        return e.maj = (x, s, i, d, g) => {
            h.rotation.y = x * .03;
            const C = .4 + Math.sin(x * .04) * .3 + s * .6,
                O = 64 - s * 26;
            Qt(e, [Math.sin(C) * O + i * 5, 6 + Math.sin(x * .05) * 3 - d * 4, Math.cos(C) * O], [0, 0, 0], g);
            {
                let r = e.cam.position.length();
                const f = u * 1.22;
                r < f && (e.cam.position.multiplyScalar(f / r), r = f);
                const l = Math.min(1, Math.max(0, (u * 4.2 - r) / (u * 2.6))),
                    y = l * l * (3 - 2 * l);
                y > 0 && e.cam.lookAt(0, u * 1.75 * y, 0), Ct.array[0] = .35 * (1 - y), p.array[0] = .22 * (1 - y), R.array[0] = 1 - .45 * y, Ct.needsUpdate = p.needsUpdate = R.needsUpdate = !0
            }
            const k = e.U.uT.value;
            w.copy(e.cam.position), h.worldToLocal(w);
            const b = w.length(),
                F = w.x / b,
                D = w.y / b,
                rt = w.z / b;
            for (const r of G) {
                const f = Math.abs(r.N[0] * F + r.N[1] * D + r.N[2] * rt),
                    l = Math.min(1, f / .55);
                r.k = .22 + .78 * l * l * (3 - 2 * l)
            }
            for (let r = 0; r < I; r++) {
                const f = N[r],
                    l = G[f.a],
                    y = ((f.s0 + x * l.v) % 1 + 1) % 1;
                let A = l.A[0] + (l.B[0] - l.A[0]) * y,
                    P = l.A[1] + (l.B[1] - l.A[1]) * y,
                    S = l.A[2] + (l.B[2] - l.A[2]) * y;
                const q = Math.hypot(A, P, S),
                    $ = u + l.h * Math.sin(Math.PI * y) * (.62 + .45 * Math.sin(k * .45 + f.a * 1.7)) + f.w;
                A = A / q * $, P = P / q * $, S = S / q * $, E[r * 3] = A, E[r * 3 + 1] = P, E[r * 3 + 2] = S;
                const tt = A * F + P * D + S * rt < 0 && $ * $ - Math.pow(A * F + P * D + S * rt, 2) < u * u ? 0 : (Math.sin(Math.PI * y) * .7 + .3) * l.k;
                it[r * 3] = X[r * 3] * tt, it[r * 3 + 1] = X[r * 3 + 1] * tt, it[r * 3 + 2] = X[r * 3 + 2] * tt
            }
            J.attributes.position.needsUpdate = !0, Y.needsUpdate = !0;
            const zt = Math.floor(x / 9),
                Ut = x - zt * 9,
                Ft = Xt(zt * 131 + 7),
                Vt = (Ft() - .5) * 1.2,
                jt = Ft() * 6.283,
                Yt = [Math.cos(Vt) * Math.cos(jt), Math.sin(Vt), Math.cos(Vt) * Math.sin(jt)];
            for (let r = 0; r < ct; r++) {
                const f = st[r],
                    l = Math.max(0, Ut - f[4]),
                    y = l * f[3] * 4.2,
                    A = Yt[0] * (u + y) + f[0] * y * 2.2,
                    P = Yt[1] * (u + y) + f[1] * y * 2.2,
                    S = Yt[2] * (u + y) + f[2] * y * 2.2;
                T[r * 3] = A, T[r * 3 + 1] = P, T[r * 3 + 2] = S;
                const q = A * F + P * D + S * rt,
                    j = q < 0 && A * A + P * P + S * S - q * q < u * u || l <= 0 ? 0 : Math.exp(-l * .45) * Math.min(1, l * 3) * .4;
                mt[r * 3] = j, mt[r * 3 + 1] = j * .5, mt[r * 3 + 2] = j * .16
            }
            At.attributes.position.needsUpdate = !0, wt.needsUpdate = !0
        }, e.tour = !0, e.zmin = .3, e
    };

  const world = kt.soleil();
  // The original assigns an increasing renderOrder across the scene graph so layers composite back-to-front in creation order.
  let order = 0; world.sc.traverse(obj => { obj.renderOrder = order++; });
  le();
  return {
    scene: world.sc, camera: world.cam, uniforms: world.U, interaction: W,
    update(time, { approach = 0, pointerX = 0, pointerY = 0, aspect = 1 } = {}) {
      world.U.uT.value = time;
      world.maj(time, approach, pointerX, pointerY, aspect);
    },
    resize() { le(); },
    dispose() { world.sc.traverse(u => { u.geometry && u.geometry.dispose(); u.material && u.material.dispose(); }); },
  };
}
