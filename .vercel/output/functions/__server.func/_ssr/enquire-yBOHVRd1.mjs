import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as string, i as object, t as _enum } from "../_libs/zod.mjs";
import { c as officeEmail, i as cn, o as interests, r as SiteFrame } from "./router-CcYWJfgT.mjs";
import { n as buttonVariants, t as Button } from "./button-BOhJaAb7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/enquire-yBOHVRd1.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var interestIds = interests.map((item) => item.id);
var enquirySchema = object({
	name: string().trim().min(2, "Add your name."),
	firm: string().trim().min(2, "Add the firm."),
	role: string().trim().min(2, "Add your role."),
	email: string().trim().min(1, "Add an email.").regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "That email does not look complete."),
	interest: _enum(interestIds, "Choose what we should discuss."),
	note: string().trim().min(24, "A few sentences help us prepare — a constraint, a deadline, a boundary.")
});
var empty = {
	name: "",
	firm: "",
	role: "",
	email: "",
	interest: "",
	note: ""
};
var fieldOrder = [
	"name",
	"firm",
	"role",
	"email",
	"interest",
	"note"
];
function interestLabel(id) {
	return interests.find((item) => item.id === id)?.label ?? id;
}
function mailtoHref(enquiry) {
	const subject = `Enquiry from ${enquiry.firm}`;
	const body = [
		`Name: ${enquiry.name}`,
		`Firm: ${enquiry.firm}`,
		`Role: ${enquiry.role}`,
		`Email: ${enquiry.email}`,
		`Subject: ${interestLabel(enquiry.interest)}`,
		"",
		enquiry.note
	].join("\n");
	return `mailto:${officeEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
function EnquireForm() {
	const [values, setValues] = (0, import_react.useState)(empty);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [ready, setReady] = (0, import_react.useState)(null);
	const readyRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!ready) return;
		readyRef.current?.scrollIntoView({ block: "start" });
	}, [ready]);
	function update(key, value) {
		setValues((current) => ({
			...current,
			[key]: value
		}));
		setErrors((current) => ({
			...current,
			[key]: void 0
		}));
	}
	function onSubmit(event) {
		event.preventDefault();
		const parsed = enquirySchema.safeParse(values);
		if (!parsed.success) {
			const next = {};
			for (const issue of parsed.error.issues) {
				const key = issue.path[0];
				if (typeof key === "string" && next[key] === void 0) next[key] = issue.message;
			}
			setErrors(next);
			const first = fieldOrder.find((key) => next[key]);
			if (first) document.getElementById(first)?.focus();
			return;
		}
		setErrors({});
		setReady(parsed.data);
	}
	if (ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: readyRef,
		className: "scroll-mt-28 border-t border-ink/15 pt-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm uppercase tracking-label text-bronze-deep",
				children: "Ready to send"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-4 font-display text-4xl leading-none",
				children: "Your note is composed."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-xl text-quiet-ink",
				children: "It stays on this page until you open it in your own mail. Nothing has been sent."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-10 flex flex-col gap-4 border-t border-ink/15 pt-6 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
						term: "From",
						detail: `${ready.name}, ${ready.role}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
						term: "Firm",
						detail: ready.firm
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
						term: "Reply",
						detail: ready.email
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
						term: "Matter",
						detail: interestLabel(ready.interest)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
				className: "mt-8 border-l border-bronze pl-5 font-display text-2xl leading-snug font-bold tracking-tight",
				children: ready.note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 flex flex-col gap-3 sm:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: mailtoHref(ready),
					className: buttonVariants({ tone: "bone" }),
					children: "Open in your mail"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					tone: "line",
					className: "border-ink/30 text-ink hover:border-ink",
					onClick: () => {
						setReady(null);
					},
					children: "Revise the note"
				})]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		noValidate: true,
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-8 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						id: "name",
						label: "Name",
						value: values.name,
						error: errors.name,
						autoComplete: "name",
						onChange: (value) => update("name", value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						id: "firm",
						label: "Firm",
						value: values.firm,
						error: errors.firm,
						autoComplete: "organization",
						onChange: (value) => update("firm", value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						id: "role",
						label: "Role",
						value: values.role,
						error: errors.role,
						autoComplete: "organization-title",
						onChange: (value) => update("role", value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						id: "email",
						label: "Email",
						type: "email",
						value: values.email,
						error: errors.email,
						autoComplete: "email",
						onChange: (value) => update("email", value)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "flex flex-col gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "text-sm uppercase tracking-label text-quiet-ink",
						children: "What should we discuss"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-col",
						children: interests.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex min-h-11 cursor-pointer items-center gap-3 border-b border-ink/15 py-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: item.id === "automation" ? "interest" : void 0,
								type: "radio",
								name: "interest",
								value: item.id,
								checked: values.interest === item.id,
								onChange: () => update("interest", item.id),
								className: "size-4 accent-ink"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label })]
						}, item.id))
					}),
					errors.interest ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						id: "interest-error",
						className: "mt-2 text-sm text-bronze-deep",
						children: errors.interest
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex flex-col gap-2",
				htmlFor: "note",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm uppercase tracking-label text-quiet-ink",
						children: "The note"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "note",
						name: "note",
						rows: 6,
						value: values.note,
						"aria-invalid": errors.note ? true : void 0,
						"aria-describedby": errors.note ? "note-error" : void 0,
						onChange: (event) => update("note", event.target.value),
						className: cn("min-h-36 w-full resize-y border-0 border-b bg-transparent py-3 text-ink outline-none placeholder:text-quiet-ink", errors.note ? "border-bronze-deep" : "border-ink/20"),
						placeholder: "The work, the constraint, and whether it must stay inside your walls."
					}),
					errors.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						id: "note-error",
						className: "text-sm text-bronze-deep",
						children: errors.note
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-quiet-ink",
						children: "A principal reads every note."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					tone: "bone",
					type: "submit",
					children: "Compose the note"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-xs text-sm text-quiet-ink",
					children: "Nothing is sent until you open the note in your own mail."
				})]
			})
		]
	});
}
function Field({ id, label, value, error, onChange, type = "text", autoComplete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "flex flex-col gap-2",
		htmlFor: id,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm uppercase tracking-label text-quiet-ink",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id,
				name: id,
				type,
				value,
				autoComplete,
				"aria-invalid": error ? true : void 0,
				"aria-describedby": error ? `${id}-error` : void 0,
				onChange: (event) => onChange(event.target.value),
				className: cn("min-h-11 w-full border-0 border-b bg-transparent text-ink outline-none", error ? "border-bronze-deep" : "border-ink/20")
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				id: `${id}-error`,
				className: "text-sm text-bronze-deep",
				children: error
			}) : null
		]
	});
}
function Row({ term, detail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-[5rem_1fr] gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-quiet-ink",
			children: term
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "break-words",
			children: detail
		})]
	});
}
function Enquire() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, {
		tone: "bone",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid w-full max-w-6xl gap-16 px-6 py-20 lg:grid-cols-12 lg:py-28",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:col-span-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm uppercase tracking-label text-quiet-ink",
						children: "Enquiry"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-6 font-display text-5xl leading-none",
						children: "Write to the practice."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-quiet-ink",
						children: "Tell us the work, the constraint, and whether it must stay inside your walls. A short letter is enough."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("address", {
						className: "mt-10 text-sm not-italic",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block",
								children: "By appointment"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block",
								children: "St Peter Port"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block",
								children: "Guernsey"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "mt-4 inline-flex min-h-11 items-center underline decoration-ink/30 underline-offset-4",
								href: `mailto:${officeEmail}`,
								children: officeEmail
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:col-span-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EnquireForm, {})
			})]
		})
	});
}
//#endregion
export { Enquire as component };
