/**
 * Shared types and defaults for the Translate EM plugin.
 */

export type WidgetPosition = "bottom-right" | "bottom-left" | "top-right" | "top-left";
export type WidgetTheme = "light" | "dark" | "auto";

export interface TranslateSettings {
	/** Master on/off switch for the translation widget */
	enabled: boolean;
	/** BCP 47 code of the page's source language */
	pageLanguage: string;
	/**
	 * Language codes to offer in the widget.
	 * Empty array = show all supported languages.
	 */
	targetLanguages: string[];
	/** Fixed corner position of the floating widget */
	position: WidgetPosition;
	/** Show flag emoji next to each language */
	showFlags: boolean;
	/** Show language name text next to each language */
	showLanguageNames: boolean;
	/** Color theme for the widget chrome */
	widgetTheme: WidgetTheme;
	/** Accent / highlight color (hex) */
	accentColor: string;
	/** Auto-detect visitor browser language and switch to it on first visit */
	autoDetect: boolean;
	/** Apply dir="rtl" to <html> when a right-to-left language is active */
	rtlSupport: boolean;
	/**
	 * URL path prefixes where the widget should NOT be injected.
	 * e.g. ["/admin", "/api"]
	 */
	excludedPaths: string[];
	/** Hide the Google Translate top banner via CSS */
	hideGoogleBar: boolean;
}

export const DEFAULT_SETTINGS: TranslateSettings = {
	enabled: true,
	pageLanguage: "en",
	targetLanguages: [],
	position: "bottom-right",
	showFlags: true,
	showLanguageNames: true,
	widgetTheme: "light",
	accentColor: "#1a56db",
	autoDetect: false,
	rtlSupport: true,
	excludedPaths: [],
	hideGoogleBar: true,
};
