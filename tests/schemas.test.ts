import { describe, expect, it } from "vitest";

import { settingsSaveSchema } from "../src/schemas.js";

describe("translate-em settings schema", () => {
	it("rejects unsupported language codes", () => {
		const result = settingsSaveSchema.safeParse({
			pageLanguage: "xxx",
			targetLanguages: ["en", "made-up"],
		});

		expect(result.success).toBe(false);
	});

	it("rejects excluded paths that are not safe relative prefixes", () => {
		const result = settingsSaveSchema.safeParse({
			excludedPaths: ["admin", "//evil.test", "javascript:alert(1)"],
		});

		expect(result.success).toBe(false);
	});

	it("accepts supported language codes and relative excluded paths", () => {
		const result = settingsSaveSchema.safeParse({
			pageLanguage: "en",
			targetLanguages: ["fa", "ar", "de"],
			excludedPaths: ["/admin", "/api", "/checkout"],
		});

		expect(result.success).toBe(true);
	});
});
