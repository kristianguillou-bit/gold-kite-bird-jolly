import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { S as require_jsx_runtime, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, v as createFileRoute, x as useRouter, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as string, i as object, n as literal, o as union, r as number } from "../_libs/zod.mjs";
import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-J4SzZnT6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-dvh flex-col items-center justify-center gap-4 bg-ink px-6 text-center text-bone",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-bronze",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-8",
					strokeWidth: 1.5
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-quiet",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var practiceName = "Astral";
var officeEmail = "enquiries@astral.gg";
var nav = [
	{
		to: "/practice",
		label: "Practice"
	},
	{
		to: "/guernsey",
		label: "Guernsey"
	},
	{
		to: "/enquire",
		label: "Enquire"
	}
];
var disciplines = [
	{
		index: "01",
		title: "Automation",
		lede: "The work that repeats, decided once.",
		summary: "Intake, reconciliation, drafting, routing, and the chase between desks. We name the exceptions and leave a person in charge of the rest.",
		work: [
			"A workflow drawn with the people who actually do it, not a diagram imposed from outside.",
			"Agents and document flows that stop at a named exception, rather than improvising past it.",
			"Handoffs between systems that leave a record a colleague can read six months later."
		],
		remains: "The automation runs in your perimeter. The prompts, the rules, and the exceptions stay yours."
	},
	{
		index: "02",
		title: "Data estates",
		lede: "A record that can still be trusted.",
		summary: "Where the information lives, who may read it, and whether it will still be sound when someone asks. Models come after the estate can bear them.",
		work: [
			"Structure, lineage, and quality — so a figure in a report can be walked back to its source.",
			"Access that matches the duty you already owe: to a client, a beneficiary, a board, a regulator.",
			"The unglamorous repair of estates that have grown by accretion."
		],
		remains: "You keep the estate. We do not warehouse a copy for ourselves, and we do not pool it with anyone else’s."
	},
	{
		index: "03",
		title: "Judgment",
		lede: "A model beside the person who decides.",
		summary: "A model can prepare a view. It should not be left alone with a client, a beneficiary, or a regulator. We place it next to the decision, and we keep the reason.",
		work: [
			"Review, exception handling, and the preparation of a view a human still signs.",
			"A record of what the model saw, what it proposed, and what the person changed.",
			"Limits written down before the system is allowed near a live decision."
		],
		remains: "The decision stays with your people. The record of how it was reached stays with you."
	},
	{
		index: "04",
		title: "Stewardship",
		lede: "After the build, someone still owns it.",
		summary: "Systems decay when the project ends and the room empties. Where we are asked to stay, we watch, amend, and explain.",
		work: [
			"A named person at the practice, not a queue.",
			"Change that is written down before it is made.",
			"A periodic account of what the system did, and what it refused to do."
		],
		remains: "Stewardship is a retainer you can end. The system does not leave with us."
	}
];
var refusals = [
	{
		title: "No costume intelligence",
		body: "We do not install a public chatbot and call it a transformation of the firm."
	},
	{
		title: "No shared training",
		body: "We do not train a model for anyone else on your corpus, and we do not quietly retain it."
	},
	{
		title: "No orphaned systems",
		body: "We do not leave a system in production without a named owner on your side and on ours."
	},
	{
		title: "No client money",
		body: "We are not a bank, a trustee, or a law firm. We do not hold client money, and we do not give financial or legal advice."
	}
];
var steps = [
	{
		index: "01",
		title: "A conversation",
		body: "By appointment in St Peter Port, or on a private call. We will say plainly if we are the wrong practice."
	},
	{
		index: "02",
		title: "A written scope",
		body: "One problem. A named owner on each side. A definition of done that a board can read."
	},
	{
		index: "03",
		title: "A build you can inspect",
		body: "Code, configuration, and the record of decisions remain yours. Nothing material is left unexplained."
	},
	{
		index: "04",
		title: "Stewardship, if you want it",
		body: "A retainer with a person attached to it. Or a clean handover, and we step back."
	}
];
var islandFacts = [
	{
		term: "Law",
		detail: "The Data Protection (Bailiwick of Guernsey) Law, 2017, supervised by the Office of the Data Protection Authority."
	},
	{
		term: "Europe",
		detail: "The European Commission has found the Bailiwick adequate for transfers of personal data, and confirmed that finding in its 2024 review."
	},
	{
		term: "United Kingdom",
		detail: "The United Kingdom likewise treats the Bailiwick as adequate for transfers of personal data."
	},
	{
		term: "Seat",
		detail: "St Peter Port. The same hour as London. A Crown Dependency, with its own parliament, outside both the United Kingdom and the European Union."
	}
];
var interests = [
	{
		id: "automation",
		label: "Automation of a workflow"
	},
	{
		id: "estate",
		label: "A data estate"
	},
	{
		id: "judgment",
		label: "A model beside a decision"
	},
	{
		id: "stewardship",
		label: "Stewardship of a system already running"
	},
	{
		id: "unsure",
		label: "I am not yet sure"
	}
];
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function SiteFrame({ tone = "ink", children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex min-h-dvh flex-col", tone === "bone" ? "stationery bg-bone text-ink" : "bg-ink text-bone"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				id: "content",
				className: "page-enter flex-1",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, { tone })
		]
	});
}
function Header() {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	const menuButton = (0, import_react.useRef)(null);
	const firstLink = (0, import_react.useRef)(null);
	const hasOpened = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const onKey = (event) => {
			if (event.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = previous;
			window.removeEventListener("keydown", onKey);
		};
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (open) {
			hasOpened.current = true;
			firstLink.current?.focus();
			return;
		}
		if (hasOpened.current) menuButton.current?.focus();
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 border-b border-bone/15 bg-ink text-bone",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#content",
				className: "sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-6 focus:z-50 focus:bg-bone focus:px-4 focus:py-2 focus:text-ink",
				children: "Skip to content"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-40 mx-auto flex min-h-20 w-full max-w-6xl items-center justify-between gap-6 px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						"aria-label": "Astral home",
						className: "group flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "size-2 rotate-45 bg-bronze"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-display text-2xl leading-none",
							children: practiceName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-xs uppercase tracking-label text-quiet",
							children: "St Peter Port"
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "Primary",
						className: "hidden items-center gap-8 md:flex",
						children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: cn("text-sm uppercase tracking-label transition-colors duration-200", pathname === item.to ? "text-bone underline decoration-bronze underline-offset-4" : "text-quiet hover:text-bone"),
							children: item.label
						}, item.to))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						ref: menuButton,
						type: "button",
						className: "inline-flex min-h-11 min-w-11 items-center justify-center text-sm uppercase tracking-label text-bone md:hidden",
						"aria-expanded": open,
						"aria-controls": "site-menu",
						onClick: () => setOpen((value) => !value),
						children: open ? "Close" : "Menu"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				id: "site-menu",
				className: cn("fixed inset-0 z-30 bg-ink px-6 pt-28 transition-opacity duration-200 md:hidden", open ? "opacity-100" : "pointer-events-none opacity-0"),
				inert: !open ? true : void 0,
				"aria-hidden": !open,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Mobile",
					className: "mx-auto flex max-w-6xl flex-col",
					children: nav.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						ref: index === 0 ? firstLink : void 0,
						className: "border-b border-bone/15 py-5 font-display text-4xl text-bone",
						tabIndex: open ? 0 : -1,
						children: item.label
					}, item.to))
				})
			})
		]
	});
}
function Footer({ tone }) {
	const quiet = tone === "bone" ? "text-quiet-ink" : "text-quiet";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: cn("border-t", tone === "bone" ? "border-ink/15" : "border-bone/15"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-end sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-3xl leading-none",
				children: practiceName
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-3 max-w-sm text-sm", quiet),
				children: "A private practice for artificial intelligence, automation, and data."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: cn("text-sm", quiet),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "By appointment" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "St Peter Port, Guernsey" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "underline decoration-current/30 underline-offset-4 transition-colors duration-200 hover:decoration-current",
							href: `mailto:${officeEmail}`,
							children: officeEmail
						})
					})
				]
			})]
		})
	});
}
function NotFoundView() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm uppercase tracking-label text-bronze",
				children: "04"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl leading-none text-bone md:text-6xl",
				children: "This page is not on the letterhead."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-xl text-quiet",
				children: "The practice keeps a short site. The work is elsewhere."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "inline-flex min-h-11 w-fit items-center text-sm uppercase tracking-label text-bone underline decoration-bronze underline-offset-4",
				children: "Return home"
			})
		]
	});
}
var styles_default = "/assets/styles-Bu8nDkwu.css";
var APP_NAME = "Astral";
var Route$4 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Astral is a private practice in St Peter Port, Guernsey, for AI automation and data."
			},
			{
				name: "theme-color",
				content: "#0e0c0a"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Sora:wght@300;400;500&display=swap"
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	}),
	notFoundComponent: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotFoundView, {}) })
});
var $$splitComponentImporter$3 = () => import("./routes-C_2-6rRt.mjs");
var Route$3 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "Astral — AI automation and data, Guernsey" }, {
		name: "description",
		content: "Astral is a private practice in St Peter Port for artificial intelligence, automation, and data. The work stays with the client."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./enquire-B4OKWBkh.mjs");
var Route$2 = createFileRoute("/enquire")({
	head: () => ({ meta: [{ title: "Enquire — Astral" }, {
		name: "description",
		content: "Write to Astral in St Peter Port. A principal reads every note. The enquiry opens in your own mail."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./guernsey-CYVgs_qe.mjs");
var Route$1 = createFileRoute("/guernsey")({
	head: () => ({ meta: [{ title: "Guernsey — Astral" }, {
		name: "description",
		content: "Why Astral sits in St Peter Port: the Bailiwick’s data-protection law, EU and UK adequacy, and a practice beside the island’s fiduciary houses."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./practice-DXmiQuJC.mjs");
var Route = createFileRoute("/practice")({
	head: () => ({ meta: [{ title: "The practice — Astral" }, {
		name: "description",
		content: "Four disciplines: automation, data estates, judgment beside a model, and stewardship. The client keeps the system."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$3.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$4
	}),
	EnquireRoute: Route$2.update({
		id: "/enquire",
		path: "/enquire",
		getParentRoute: () => Route$4
	}),
	GuernseyRoute: Route$1.update({
		id: "/guernsey",
		path: "/guernsey",
		getParentRoute: () => Route$4
	}),
	PracticeRoute: Route.update({
		id: "/practice",
		path: "/practice",
		getParentRoute: () => Route$4
	})
};
var routeTree = Route$4._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { interests as a, refusals as c, disciplines as i, steps as l, SiteFrame as n, islandFacts as o, cn as r, officeEmail as s, router_exports as t };
