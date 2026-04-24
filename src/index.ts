/**
 * Translate EM — Multilingual translation plugin for EmDash CMS
 *
 * Injects Google Translate client-side engine and a polished language-switcher
 * widget into every public page.  Supports 100+ languages, RTL layouts,
 * browser-language auto-detection, and full admin configuration.
 *
 * @example
 * ```typescript
 * // astro.config.mjs
 * import emdash from "emdash/astro";
 * import { translatePlugin } from "@emdash-cms/plugin-translate-em";
 *
 * export default defineConfig({
 *   integrations: [
 *     emdash({
 *       plugins: [translatePlugin()],
 *     }),
 *   ],
 * });
 * ```
 */

import type { PluginDescriptor, ResolvedPlugin } from "emdash";
import { definePlugin } from "emdash";

import { settingsGetHandler, settingsSaveHandler } from "./handlers/settings.js";
import { languagesListSchema, settingsGetSchema, settingsSaveSchema } from "./schemas.js";
import { translatorFragmentsHandler } from "./translator.js";
import { LANGUAGES } from "./languages.js";

// ─── Plugin Options ───────────────────────────────────────────────────────────

// No constructor options — everything is configurable via the admin UI.
export type TranslatePluginOptions = Record<string, never>;

// ─── Plugin Descriptor (used in astro.config.mjs) ────────────────────────────

export function translatePlugin(
	_options: TranslatePluginOptions = {},
): PluginDescriptor<TranslatePluginOptions> {
	return {
		id: "translate-em",
		version: "0.1.0",
		entrypoint: "@emdash-cms/plugin-translate-em",
		adminEntry: "@emdash-cms/plugin-translate-em/admin",
		adminPages: [
			{ path: "/", label: "Translation", icon: "globe" },
			{ path: "/settings", label: "Settings", icon: "gear" },
			{ path: "/languages", label: "Languages", icon: "list" },
		],
		adminWidgets: [
			{ id: "translation-summary", title: "Translation", size: "half" },
		],
		capabilities: ["page:inject"],
		storage: {},
	};
}

// ─── Plugin Implementation ────────────────────────────────────────────────────

export function createPlugin(_options: TranslatePluginOptions = {}): ResolvedPlugin {
	return definePlugin({
		id: "translate-em",
		version: "0.1.0",
		capabilities: ["page:inject"],

		storage: {},

		hooks: {
			"plugin:install": {
				handler: async (_event, _ctx) => {
					// Default settings are written lazily on first read.
				},
			},
			"page:fragments": {
				handler: translatorFragmentsHandler,
			},
		},

		routes: {
			// ── Settings ──────────────────────────────────────────────────────
			"settings/get": {
				input: settingsGetSchema,
				handler: settingsGetHandler as never,
			},
			"settings/save": {
				input: settingsSaveSchema,
				handler: settingsSaveHandler as never,
			},

			// ── Language catalogue ─────────────────────────────────────────────
			"languages/list": {
				input: languagesListSchema,
				handler: async () => ({ languages: LANGUAGES }),
			},
		},

		admin: {
			entry: "@emdash-cms/plugin-translate-em/admin",
			pages: [
				{ path: "/", label: "Translation", icon: "globe" },
				{ path: "/settings", label: "Settings", icon: "gear" },
				{ path: "/languages", label: "Languages", icon: "list" },
			],
			widgets: [{ id: "translation-summary", title: "Translation", size: "half" }],
		},
	});
}

export default createPlugin;
export type * from "./types.js";
export type { LanguageInfo } from "./languages.js";
