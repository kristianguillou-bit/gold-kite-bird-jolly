import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as disciplines, r as SiteFrame } from "./router-CcYWJfgT.mjs";
import { n as buttonVariants } from "./button-BOhJaAb7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/practice-CFB0QwM6.js
var import_jsx_runtime = require_jsx_runtime();
function slug(title) {
	return title.toLowerCase().replaceAll(" ", "-");
}
function Practice() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto w-full max-w-6xl px-6 py-20 lg:py-28",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm uppercase tracking-label text-bronze",
					children: "The practice"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-6 max-w-3xl font-display text-5xl leading-none md:text-6xl",
					children: "Four disciplines. Nothing else on the letterhead."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 max-w-2xl text-lg text-bone-dim",
					children: "We design automations that carry the work, estates that hold the record, and models that sit beside a human decision. After the build, we stay only if you ask us to."
				})
			]
		}),
		disciplines.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: slug(item.title),
			className: "scroll-mt-28 border-t border-bone/15",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid w-full max-w-6xl gap-10 px-6 py-16 lg:grid-cols-12 lg:py-24",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-bronze tabular-nums",
							children: item.index
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-4 font-display text-4xl leading-none md:text-5xl",
							children: item.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-bone-dim",
							children: item.lede
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-8 lg:col-span-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg",
							children: item.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "flex flex-col",
							children: item.work.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "border-t border-bone/15 py-4 text-bone-dim",
								children: line
							}, line))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "border-l border-bronze pl-5 text-bone",
							children: item.remains
						})
					]
				})]
			})
		}, item.index)),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-bone/15",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-20 sm:flex-row sm:items-end sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-4xl leading-none",
					children: "If the work fits, write."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-md text-quiet",
					children: "If it does not, we will say so in the first conversation."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/enquire",
					className: buttonVariants({ tone: "bone" }),
					children: "Enquire"
				})]
			})
		})
	] });
}
//#endregion
export { Practice as component };
