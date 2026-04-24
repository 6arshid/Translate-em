/**
 * Route handlers for plugin settings.
 */

import type { PluginContext } from "emdash";
import type { z } from "astro/zod";

import type { settingsGetSchema, settingsSaveSchema } from "../schemas.js";
import { DEFAULT_SETTINGS } from "../types.js";
import type { TranslateSettings } from "../types.js";

type Ctx = PluginContext;

export async function settingsGetHandler(ctx: Ctx & { input: z.infer<typeof settingsGetSchema> }) {
	const stored = await ctx.kv.get<TranslateSettings>("settings");
	return { ...DEFAULT_SETTINGS, ...stored };
}

export async function settingsSaveHandler(
	ctx: Ctx & { input: z.infer<typeof settingsSaveSchema> },
) {
	const stored = await ctx.kv.get<TranslateSettings>("settings");
	const current: TranslateSettings = { ...DEFAULT_SETTINGS, ...stored };
	const updated: TranslateSettings = { ...current, ...ctx.input };
	await ctx.kv.set("settings", updated);
	return updated;
}
