import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { i as cn } from "./router-CcYWJfgT.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-BOhJaAb7.js
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex min-h-12 items-center justify-center rounded-btn px-6 text-base font-semibold tracking-tight transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50", {
	variants: { tone: {
		bone: "bg-bronze text-ink hover:bg-gold-hot",
		ink: "bg-ink text-bone hover:bg-ink-raise",
		line: "border border-bone/40 bg-transparent text-bone hover:border-bone"
	} },
	defaultVariants: { tone: "bone" }
});
function Button({ className, tone, asChild = false, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({ tone }), className),
		...!asChild ? { type } : {},
		...props
	});
}
//#endregion
export { buttonVariants as n, Button as t };
