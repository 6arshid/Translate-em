import { describe, expect, it, vi } from "vitest";

import { createPlugin } from "../src/index.js";
import type { TranslateSettings } from "../src/types.js";

function createPluginContext(settings: Partial<TranslateSettings>) {
	const kvStore = new Map<string, unknown>([["settings", settings]]);

	return {
		plugin: {
			id: "translate-em",
			version: "0.1.0",
		},
		kv: {
			get: vi.fn(async <T,>(key: string) => (kvStore.get(key) as T | undefined) ?? null),
			set: vi.fn(async (key: string, value: unknown) => {
				kvStore.set(key, value);
			}),
			delete: vi.fn(async (key: string) => kvStore.delete(key)),
			list: vi.fn(async () => []),
		},
		requestMeta: {
			ip: "127.0.0.1",
			userAgent: "vitest",
			referer: null,
			geo: null,
		},
		request: new Request("https://example.com/"),
		log: {
			debug: vi.fn(),
			info: vi.fn(),
			warn: vi.fn(),
			error: vi.fn(),
		},
		site: {
			name: "Example",
			url: "https://example.com",
			locale: "en",
		},
		url: (path: string) => new URL(path, "https://example.com").toString(),
	} as const;
}

describe("translate-em page fragments", () => {
	it("injects robust Google banner suppression when Hide Google Bar is enabled", async () => {
		const plugin = createPlugin();
		const fragments = await plugin.hooks["page:fragments"]?.handler(
			{
				page: {
					url: "https://example.com/",
					path: "/",
					locale: null,
					kind: "custom",
					pageType: "website",
					title: "Home",
					description: null,
					canonical: null,
					image: null,
				},
			},
			createPluginContext({ enabled: true, hideGoogleBar: true }),
		);

		const styleFragment = fragments?.find(
			(fragment) => fragment.key === "tr-em-styles" && "html" in fragment,
		);
		const runtimeFragment = fragments?.find(
			(fragment) => fragment.key === "tr-em-runtime" && "code" in fragment,
		);

		expect(styleFragment && "html" in styleFragment ? styleFragment.html : "").toContain(
			"body > .skiptranslate",
		);
		expect(styleFragment && "html" in styleFragment ? styleFragment.html : "").toContain(
			".VIpgJd-ZVi9od-ORHb-OEVmcd",
		);
		expect(styleFragment && "html" in styleFragment ? styleFragment.html : "").toContain(
			"html { margin-top: 0px !important; }",
		);
		expect(runtimeFragment && "code" in runtimeFragment ? runtimeFragment.code : "").toContain(
			"MutationObserver",
		);
	});

	it("loads Google Translate over HTTPS and avoids string-built dropdown HTML", async () => {
		const plugin = createPlugin();
		const fragments = await plugin.hooks["page:fragments"]?.handler(
			{
				page: {
					url: "https://example.com/",
					path: "/",
					locale: null,
					kind: "custom",
					pageType: "website",
					title: "Home",
					description: null,
					canonical: null,
					image: null,
				},
			},
			createPluginContext({ enabled: true }),
		);

		const externalScript = fragments?.find(
			(fragment) => fragment.key === "tr-em-gt-script" && "src" in fragment,
		);
		const runtimeFragment = fragments?.find(
			(fragment) => fragment.key === "tr-em-runtime" && "code" in fragment,
		);
		const runtimeCode = runtimeFragment && "code" in runtimeFragment ? runtimeFragment.code : "";

		expect(externalScript && "src" in externalScript ? externalScript.src : "").toBe(
			"https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit",
		);
		expect(runtimeCode).not.toContain("list.innerHTML = filtered.map");
		expect(runtimeCode).toContain("document.createElement('button')");
	});
});
