/**
 * Zod schemas for route input validation.
 */

import { z } from "astro/zod";

const hexColor = z
	.string()
	.regex(/^#[0-9a-fA-F]{6}$/, "Must be a 6-digit hex color (e.g. #1a56db)");

const langCode = z.string().min(2).max(12);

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
		excludedPaths: z.array(z.string().max(500)).optional(),
		hideGoogleBar: z.boolean().optional(),
	})
	.strict();

// ─── Languages ───────────────────────────────────────────────────────────────

export const languagesListSchema = z.object({});
