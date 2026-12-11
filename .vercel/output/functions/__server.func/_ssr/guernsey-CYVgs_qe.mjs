import { S as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as SiteFrame, o as islandFacts } from "./router-J4SzZnT6.mjs";
import { n as buttonVariants } from "./button-9EFemXln.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/guernsey-CYVgs_qe.js
var import_jsx_runtime = require_jsx_runtime();
function Guernsey() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid w-full max-w-6xl gap-16 px-6 py-20 lg:grid-cols-12 lg:py-28",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm uppercase tracking-label text-bronze",
						children: "The island"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-6 font-display text-5xl leading-none md:text-6xl",
						children: "Guernsey is the reason the practice is here."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 flex max-w-xl flex-col gap-6 text-bone-dim",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The Bailiwick is a Crown Dependency. It is not part of the United Kingdom, and it is not part of the European Union. It has its own parliament — the States of Guernsey — and its own law for the protection of personal data." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "That law is the Data Protection (Bailiwick of Guernsey) Law, 2017. The European Commission has found the Bailiwick adequate for transfers of personal data from the Union, and confirmed the finding in its 2024 review. The United Kingdom treats the Bailiwick as adequate as well. The Office of the Data Protection Authority supervises the regime." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "For a fiduciary house, a fund manager, a captive, or a family office already working on the island, this is familiar ground. The intelligence work can sit under a regime their counsel already knows, in the same hour as London." })
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "flex flex-col lg:col-span-5 lg:pt-16",
				children: islandFacts.map((fact) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-bone/15 py-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-sm uppercase tracking-label text-bronze",
						children: fact.term
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-3 text-bone-dim",
						children: fact.detail
					})]
				}, fact.term))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-bone text-ink",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid w-full max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm uppercase tracking-label text-quiet-ink",
					children: "Beside, not instead"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 font-display text-4xl leading-none md:text-5xl",
					children: "We are not the institution. We build for it."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-6 text-quiet-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Astral is a technology practice. We are not a licensed fiduciary. We do not offer financial, legal, or investment advice, and we do not hold client money." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The houses we sit beside already carry those duties: trust companies, fund managers, insurance managers, family offices, and operating companies that want the work done on the island rather than exported to a platform they do not control." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "What we take on is the system — the automation, the estate, the model beside a decision — and the discipline of keeping it explainable." })
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-20 sm:flex-row sm:items-end sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl leading-none",
				children: "Come to St Peter Port."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-md text-quiet",
				children: "By appointment, or on a private call if you are elsewhere. The reply still comes from here."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/enquire",
				className: buttonVariants({ tone: "bone" }),
				children: "Enquire"
			})]
		}) })
	] });
}
//#endregion
export { Guernsey as component };
