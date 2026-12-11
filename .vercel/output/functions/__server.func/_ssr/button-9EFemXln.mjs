import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { r as cn } from "./router-J4SzZnT6.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-9EFemXln.js
var import_jsx_runtime = require_jsx_runtime();
var buttonVariants = cva("inline-flex min-h-11 items-center justify-center px-6 text-sm uppercase tracking-label transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50", {
	variants: { tone: {
		bone: "bg-bone text-ink hover:bg-bone-dim",
		ink: "bg-ink text-bone hover:bg-ink-raise",
		line: "border border-current/30 bg-transparent hover:border-current"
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
