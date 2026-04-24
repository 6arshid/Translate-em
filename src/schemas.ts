/**
 * Zod schemas for route input validation.
 */

import { z } from "astro/zod";

import { LANGUAGES } from "./languages.js";

const hexColor = z
	.string()
	.regex(/^#[0-9a-fA-F]{6}$/, "Must be a 6-digit hex color (e.g. #1a56db)");

const supportedLanguageCodes = new Set(LANGUAGES.map((language) => language.code));
const safeRelativePathPrefixPattern = /^\/(?!\/)[^\s?#]*$/u;

const langCode = z
	.string()
	.min(2)
	.max(12)
	.refine((value) => supportedLanguageCodes.has(value), "Must be a supported language code");

const excludedPathPrefix = z
	.string()
	.max(500)
	.refine(
		(value) => safeRelativePathPrefixPattern.test(value),
		"Must be a safe relative path prefix",
	);

// ─── Settings ────────────────────────────────────────────────────────────────

export const settingsGetSchema = z.object({});

export const settingsSaveSchema = z
	.object({
		enabled: z.boolean().optional(),
		pageLanguage: langCode.optional(),
		targetLanguages: z.array(langCode).optional(),
		position: z.enum(["bottom-right", "bottom-left", "top-right", "top-left"]).optional(),
		showFlags: z.boolean().optional(),
		showLanguageNames: z.boolean().optional(),
		widgetTheme: z.enum(["light", "dark", "auto"]).optional(),
		accentColor: hexColor.optional(),
		autoDetect: z.boolean().optional(),
		rtlSupport: z.boolean().optional(),
		excludedPaths: z.array(excludedPathPrefix).optional(),
		hideGoogleBar: z.boolean().optional(),
	})
	.strict();

// ─── Languages ───────────────────────────────────────────────────────────────

export const languagesListSchema = z.object({});
