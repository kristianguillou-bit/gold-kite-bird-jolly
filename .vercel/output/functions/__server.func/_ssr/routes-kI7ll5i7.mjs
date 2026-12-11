import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as disciplines, l as refusals, n as Mark, r as SiteFrame, u as steps } from "./router-CcYWJfgT.mjs";
import { n as buttonVariants } from "./button-BOhJaAb7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-kI7ll5i7.js
var import_jsx_runtime = require_jsx_runtime();
function slug(title) {
	return title.toLowerCase().replaceAll(" ", "-");
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative isolate min-h-[calc(100dvh-5.25rem)] overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/castle-cornet-night.jpg",
					alt: "A granite harbour fort at night, warm light in the windows and a gold reflection on the water.",
					className: "absolute inset-0 -z-20 h-full w-full object-cover object-[center_42%]"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/15" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-[radial-gradient(ellipse_at_center,rgba(224,178,60,0.22),transparent_68%)]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-ink/80 to-transparent" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto grid w-full max-w-6xl gap-16 px-6 py-16 lg:min-h-[calc(100dvh-5.25rem)] lg:grid-cols-12 lg:items-end lg:py-24",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { hero: true }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "mt-8 font-display text-4xl leading-none font-bold tracking-tight text-bone md:text-5xl",
									children: ["The work, carried.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mt-2 block text-quiet",
										children: "The record, kept."
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-8 max-w-xl text-lg text-bone-dim",
									children: "Astral builds the systems that carry a firm’s work, and the estates that hold its record. We are a small practice in Guernsey. Clients come when the work is sensitive, and when a generic tool is not an answer."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-10 flex flex-col gap-3 sm:flex-row",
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
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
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
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-wide text-bone/80 lg:col-span-12 lg:text-right",
							children: "Castle Cornet, St Peter Port"
						})
					]
				})
			]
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
