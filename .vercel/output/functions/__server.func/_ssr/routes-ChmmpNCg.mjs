import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as disciplines, l as refusals, n as Mark, r as SiteFrame, u as steps } from "./router-BWBoy5Sy.mjs";
import { n as buttonVariants } from "./button-BD1riMj2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-ChmmpNCg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PHOTO = "/images/castle-cornet-night.jpg";
/** Matches the hero image's object-position so each light sits on a real window. */
var FOCUS_X = .68;
var FOCUS_Y = .5;
/**
* Soft lights over the warm windows of the photograph. The picture file
* is never altered; the glow is a layer on top, and it breathes.
*/
function WindowGlow() {
	const [lights, setLights] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const img = new Image();
		img.src = PHOTO;
		let alive = true;
		const place = () => {
			const host = document.querySelector("[data-castle]");
			if (!host || !img.naturalWidth) return;
			const width = host.clientWidth;
			const height = host.clientHeight;
			const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
			const drawnW = img.naturalWidth * scale;
			const drawnH = img.naturalHeight * scale;
			const originX = (width - drawnW) * FOCUS_X;
			const originY = (height - drawnH) * FOCUS_Y;
			const sampleW = 160;
			const sampleH = Math.max(1, Math.round(sampleW * (img.naturalHeight / img.naturalWidth)));
			const sample = document.createElement("canvas");
			sample.width = sampleW;
			sample.height = sampleH;
			const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
			if (!sampleCtx) return;
			sampleCtx.drawImage(img, 0, 0, sampleW, sampleH);
			const pixels = sampleCtx.getImageData(0, 0, sampleW, sampleH).data;
			const cell = 4;
			const buckets = /* @__PURE__ */ new Map();
			for (let y = 0; y < sampleH; y += 2) for (let x = 0; x < sampleW; x += 2) {
				const index = (y * sampleW + x) * 4;
				const red = pixels[index];
				const green = pixels[index + 1];
				const blue = pixels[index + 2];
				if (!(red > 170 && blue < 100 && red > blue + 80 && green > 60 && green < red && red + green > 320)) continue;
				const key = `${Math.floor(x / cell)}:${Math.floor(y / cell)}`;
				const current = buckets.get(key);
				if (!current) buckets.set(key, {
					x,
					y,
					heat: red,
					n: 1
				});
				else {
					current.n += 1;
					if (red > current.heat) {
						current.heat = red;
						current.x = x;
						current.y = y;
					}
				}
			}
			if (!alive) return;
			setLights([...buckets.values()].map((bucket, index) => {
				const imageX = bucket.x / sampleW * img.naturalWidth;
				const imageY = bucket.y / sampleH * img.naturalHeight;
				return {
					x: (originX + imageX * scale) / width * 100,
					y: (originY + imageY * scale) / height * 100,
					size: (28 + Math.min(bucket.n, 6) * 8) * scale,
					delay: index % 8 * -.45,
					duration: 2.6 + index % 5 * .45
				};
			}));
		};
		img.onload = place;
		if (img.complete && img.naturalWidth) place();
		window.addEventListener("resize", place);
		return () => {
			alive = false;
			window.removeEventListener("resize", place);
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": "true",
		className: "pointer-events-none absolute inset-0",
		children: lights.map((light, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "window-glow",
			style: {
				left: `${light.x}%`,
				top: `${light.y}%`,
				width: light.size,
				height: light.size,
				animationDelay: `${light.delay}s`,
				animationDuration: `${light.duration}s`
			}
		}, index))
	});
}
function slug(title) {
	return title.toLowerCase().replaceAll(" ", "-");
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"data-castle": "",
			className: "relative isolate flex h-svh min-h-[600px] items-center overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/castle-cornet-night.jpg",
					alt: "Castle Cornet at dusk, St Peter Port, a pink sky and warm windows over the harbour.",
					className: "absolute inset-0 h-full w-full object-cover object-[68%_center]"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WindowGlow, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-r from-ink/65 via-ink/25 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-ink/20 sm:hidden" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative mx-auto w-full max-w-6xl px-6 pb-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hero-stage max-w-xl [text-shadow:0_1px_14px_rgb(0_0_0/0.45)]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { hero: true }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-6 font-display text-4xl leading-none font-bold tracking-tight text-bone sm:text-6xl",
								children: ["The work, carried.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-2 block text-bone/85",
									children: "The record, kept."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-xl text-base leading-relaxed text-bone sm:text-lg",
								children: "Astral builds the systems that carry a firm’s work, and the estates that hold its record. A small practice in St Peter Port."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-col gap-3 sm:flex-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/enquire",
									className: buttonVariants({ tone: "bone" }),
									children: "Enquire"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/practice",
									className: buttonVariants({ tone: "line" }),
									children: "The practice"
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "absolute bottom-6 left-6 text-xs tracking-wide text-bone/80",
					children: "Castle Cornet · Gary Sarre"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid w-full max-w-6xl gap-16 px-6 py-20 lg:grid-cols-12 lg:items-end lg:py-28",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-7",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-xl text-lg text-bone-dim",
					children: "Astral builds the systems that carry a firm’s work, and the estates that hold its record. We are a small practice in Guernsey. Clients come when the work is sensitive, and when a generic tool is not an answer."
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "flex flex-col lg:col-span-5",
				children: disciplines.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "border-t border-bone/15",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/practice",
						hash: slug(item.title),
						className: "group flex items-baseline gap-6 py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-bronze tabular-nums",
							children: item.index
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-display text-3xl leading-none transition-colors duration-200 group-hover:text-bone-dim",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-2 block text-sm text-quiet",
							children: item.lede
						})] })]
					})
				}, item.index))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-bone text-ink",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto w-full max-w-6xl px-6 py-20 lg:py-28",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm uppercase tracking-label text-quiet-ink",
						children: "What we refuse"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 max-w-xl font-display text-4xl leading-none md:text-5xl",
						children: "Restraint is the practice."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2",
						children: refusals.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "border-t border-ink/15 pt-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl",
								children: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-quiet-ink",
								children: item.body
							})]
						}, item.title))
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto w-full max-w-6xl px-6 py-20 lg:py-28",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm uppercase tracking-label text-bronze",
					children: "An engagement"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 max-w-xl font-display text-4xl leading-none md:text-5xl",
					children: "How the work opens."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4",
					children: steps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-t border-bone/15 pt-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-bronze tabular-nums",
								children: step.index
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 font-display text-2xl",
								children: step.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-quiet",
								children: step.body
							})
						]
					}, step.index))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-bone/15",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 lg:grid-cols-12 lg:py-28",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
					className: "font-display text-4xl leading-tight font-bold tracking-tight md:text-5xl lg:col-span-7",
					children: "“The island is not a backdrop.”"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-bone-dim",
						children: "Guernsey has its own parliament and its own data-protection law. The European Commission has found that law adequate, and said so again in 2024. Firms that already keep wealth, funds, and insurance here can keep their intelligence work here as well."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/guernsey",
						className: "mt-8 inline-flex min-h-11 items-center text-sm uppercase tracking-label text-bone underline decoration-bronze underline-offset-4",
						children: "Guernsey"
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-bone/15",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-20 sm:flex-row sm:items-end sm:justify-between lg:py-28",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm uppercase tracking-label text-bronze",
						children: "Begin"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-display text-4xl leading-none md:text-5xl",
						children: "A note is enough."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-md text-quiet",
						children: "Tell us the work and the boundary. A principal replies from St Peter Port."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/enquire",
					className: buttonVariants({ tone: "bone" }),
					children: "Write to the practice"
				})]
			})
		})
	] });
}
//#endregion
export { Home as component };
