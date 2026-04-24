/**
 * Page fragment handler - injects the Google Translate engine and a custom
 * language-switcher widget into every public page (unless excluded by path).
 */

import type { PageFragmentContribution, PageFragmentHandler, PluginContext } from "emdash";

import { RTL_LANGUAGE_CODES, getLanguageSubset } from "./languages.js";
import { DEFAULT_SETTINGS } from "./types.js";
import type { TranslateSettings, WidgetPosition } from "./types.js";

function escHtml(s: string): string {
	return s
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

function isExcluded(path: string, excludedPaths: string[]): boolean {
	return excludedPaths.some((prefix) => path === prefix || path.startsWith(prefix + "/"));
}

function positionCss(position: WidgetPosition): string {
	switch (position) {
		case "bottom-right":
			return "bottom:20px;right:20px;";
		case "bottom-left":
			return "bottom:20px;left:20px;";
		case "top-right":
			return "top:20px;right:20px;";
		case "top-left":
			return "top:20px;left:20px;";
	}
}

function buildGoogleBarCss(settings: TranslateSettings): string {
	if (!settings.hideGoogleBar) return "";

	return `
iframe.goog-te-banner-frame.skiptranslate,
.goog-te-banner-frame.skiptranslate,
iframe.goog-te-menu-frame,
.goog-te-menu-frame,
body > .skiptranslate,
.VIpgJd-ZVi9od-ORHb-OEVmcd,
.VIpgJd-ZVi9od-aZ2wEe-wOHMyf,
#goog-gt-tt,
.goog-tooltip,
.goog-tooltip:hover {
	display: none !important;
	visibility: hidden !important;
}
html { margin-top: 0px !important; }
body { top: 0px !important; }`.trim();
}

function buildCss(settings: TranslateSettings): string {
	const accent = escHtml(settings.accentColor);
	const isDark = settings.widgetTheme === "dark";
	const bg = isDark ? "#1f2937" : "#ffffff";
	const text = isDark ? "#f9fafb" : "#111827";
	const border = isDark ? "#374151" : "#e5e7eb";
	const hoverBg = isDark ? "#374151" : "#f3f4f6";
	const mutedText = isDark ? "#9ca3af" : "#6b7280";

	return `
#tr-em-widget {
	position: fixed;
	${positionCss(settings.position)}
	z-index: 2147483000;
	font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
	font-size: 14px;
	line-height: 1.4;
}
#tr-em-btn {
	display: flex;
	align-items: center;
	gap: 6px;
	padding: 8px 14px;
	background: ${bg};
	color: ${text};
	border: 1px solid ${border};
	border-radius: 9999px;
	cursor: pointer;
	box-shadow: 0 2px 12px rgba(0,0,0,0.12);
	white-space: nowrap;
	transition: box-shadow 0.15s, background 0.15s;
	font-size: 14px;
	font-family: inherit;
}
#tr-em-btn:hover {
	box-shadow: 0 4px 18px rgba(0,0,0,0.18);
	background: ${hoverBg};
}
#tr-em-btn:focus-visible {
	outline: 2px solid ${accent};
	outline-offset: 2px;
}
.tr-em-flag {
	font-size: 18px;
	line-height: 1;
}
.tr-em-arrow {
	font-size: 11px;
	color: ${mutedText};
	margin-left: 2px;
	transition: transform 0.15s;
}
#tr-em-btn[aria-expanded="true"] .tr-em-arrow {
	transform: rotate(180deg);
}
#tr-em-dropdown {
	position: absolute;
	${settings.position.includes("bottom") ? "bottom: calc(100% + 8px);" : "top: calc(100% + 8px);"}
	${settings.position.includes("right") ? "right: 0;" : "left: 0;"}
	width: 240px;
	background: ${bg};
	border: 1px solid ${border};
	border-radius: 12px;
	box-shadow: 0 8px 32px rgba(0,0,0,0.18);
	overflow: hidden;
	max-height: 360px;
	display: flex;
	flex-direction: column;
}
#tr-em-search-wrap {
	padding: 8px;
	border-bottom: 1px solid ${border};
	flex-shrink: 0;
}
#tr-em-search {
	width: 100%;
	padding: 7px 10px;
	border: 1px solid ${border};
	border-radius: 8px;
	background: ${hoverBg};
	color: ${text};
	font-size: 13px;
	font-family: inherit;
	outline: none;
	box-sizing: border-box;
}
#tr-em-search:focus {
	border-color: ${accent};
}
#tr-em-list {
	overflow-y: auto;
	flex: 1;
	padding: 4px;
}
.tr-em-item {
	display: flex;
	align-items: center;
	gap: 8px;
	width: 100%;
	padding: 8px 10px;
	background: transparent;
	border: none;
	border-radius: 8px;
	cursor: pointer;
	color: ${text};
	font-size: 13px;
	font-family: inherit;
	text-align: left;
	transition: background 0.1s;
}
.tr-em-item:hover {
	background: ${hoverBg};
}
.tr-em-item-active {
	background: ${accent}18;
	color: ${accent};
	font-weight: 600;
}
.tr-em-item-flag {
	font-size: 16px;
	line-height: 1;
	flex-shrink: 0;
}
.tr-em-item-name {
	flex: 1;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}
.tr-em-check {
	color: ${accent};
	font-size: 14px;
	flex-shrink: 0;
}
.tr-em-empty {
	padding: 16px 10px;
	color: ${mutedText};
	font-size: 13px;
	text-align: center;
}
/* Hide Google Translate top banner */
${buildGoogleBarCss(settings)}
/* Auto dark mode support */
${
	settings.widgetTheme === "auto"
		? `@media (prefers-color-scheme: dark) {
	#tr-em-btn { background: #1f2937; color: #f9fafb; border-color: #374151; }
	#tr-em-dropdown { background: #1f2937; color: #f9fafb; border-color: #374151; }
	#tr-em-search { background: #374151; color: #f9fafb; border-color: #4b5563; }
	.tr-em-item { color: #f9fafb; }
	.tr-em-item:hover { background: #374151; }
}`
		: ""
}
`.trim();
}

function buildWidgetHtml(): string {
	return `
<div id="tr-em-widget" style="display:none" role="navigation" aria-label="Language switcher">
	<button id="tr-em-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Select language">
		<span class="tr-em-flag">🌐</span>
		<span id="tr-em-btn-label">Language</span>
		<span class="tr-em-arrow" aria-hidden="true">▾</span>
	</button>
	<div id="tr-em-dropdown" role="listbox" hidden>
		<div id="tr-em-search-wrap">
			<input
				id="tr-em-search"
				type="search"
				placeholder="Search language..."
				autocomplete="off"
				aria-label="Search languages"
			/>
		</div>
		<div id="tr-em-list"></div>
	</div>
</div>
<div id="tr-em-gt-element" style="display:none" aria-hidden="true"></div>
`.trim();
}

function buildInitScript(settings: TranslateSettings): string {
	const langs = getLanguageSubset(settings.targetLanguages);
	const includedCodes = langs.map((l) => l.code).join(",");

	return `
window.__trEmPageLang = ${JSON.stringify(settings.pageLanguage)};
window.googleTranslateElementInit = function() {
	new google.translate.TranslateElement({
		pageLanguage: ${JSON.stringify(settings.pageLanguage)},
		${includedCodes ? `includedLanguages: ${JSON.stringify(includedCodes)},` : ""}
		autoDisplay: false,
		multilanguagePage: false
	}, 'tr-em-gt-element');
};
`.trim();
}

function buildRuntimeScript(settings: TranslateSettings): string {
	const langs = getLanguageSubset(settings.targetLanguages);
	const rtlCodes = [...RTL_LANGUAGE_CODES];

	const config = {
		pageLanguage: settings.pageLanguage,
		showFlags: settings.showFlags,
		showLanguageNames: settings.showLanguageNames,
		autoDetect: settings.autoDetect,
		hideGoogleBar: settings.hideGoogleBar,
		rtlSupport: settings.rtlSupport,
		rtlCodes,
	};

	const langData = langs.map((l) => ({
		code: l.code,
		name: l.name,
		flag: l.flag,
	}));

	return `
(function(cfg, langs) {
'use strict';

var STORAGE_KEY = 'tr-em:lang';

function storedLang() {
	try { return sessionStorage.getItem(STORAGE_KEY); } catch(e) { return null; }
}

function saveLang(code) {
	try { sessionStorage.setItem(STORAGE_KEY, code); } catch(e) {}
}

function clearStoredLang() {
	try { sessionStorage.removeItem(STORAGE_KEY); } catch(e) {}
}

function cookieLang() {
	var m = document.cookie.match(/(?:^|;)\\s*googtrans=\\/[^/]*\\/([^;]+)/);
	return m ? decodeURIComponent(m[1]) : null;
}

function activeLang() {
	return cookieLang() || storedLang() || cfg.pageLanguage;
}

function isRtl(code) {
	return cfg.rtlSupport && cfg.rtlCodes.indexOf(code) >= 0;
}

function applyDir(code) {
	document.documentElement.dir = isRtl(code) ? 'rtl' : 'ltr';
}

function hideGoogleBar() {
	if (!cfg.hideGoogleBar) return;

	var selectors = [
		'iframe.goog-te-banner-frame.skiptranslate',
		'.goog-te-banner-frame.skiptranslate',
		'iframe.goog-te-menu-frame',
		'.goog-te-menu-frame',
		'body > .skiptranslate',
		'.VIpgJd-ZVi9od-ORHb-OEVmcd',
		'.VIpgJd-ZVi9od-aZ2wEe-wOHMyf',
		'#goog-gt-tt',
		'.goog-tooltip'
	];

	selectors.forEach(function(selector) {
		document.querySelectorAll(selector).forEach(function(node) {
			if (!(node instanceof HTMLElement)) return;
			node.style.setProperty('display', 'none', 'important');
			node.style.setProperty('visibility', 'hidden', 'important');
		});
	});

	document.documentElement.style.setProperty('margin-top', '0px', 'important');
	if (document.body) {
		document.body.style.setProperty('top', '0px', 'important');
	}
}

function triggerGtSelect(code) {
	var sel = document.querySelector('.goog-te-combo');
	if (!sel) return false;
	sel.value = code;
	sel.dispatchEvent(new Event('change'));
	return true;
}

function resetTranslation() {
	clearStoredLang();
	var iframe = document.querySelector('.goog-te-banner-frame');
	if (iframe) {
		try {
			var restore = iframe.contentWindow && iframe.contentWindow.document.querySelector('.goog-close-link');
			if (restore) { restore.click(); return; }
		} catch(e) {}
	}
	document.cookie = 'googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
	document.cookie = 'googtrans=; path=/; domain=.' + location.hostname + '; expires=Thu, 01 Jan 1970 00:00:01 GMT';
	location.reload();
}

function switchLang(code) {
	if (code === cfg.pageLanguage) { resetTranslation(); return; }
	saveLang(code);
	applyDir(code);

	var attempt = 0;
	var maxAttempts = 20;
	function trySelect() {
		if (triggerGtSelect(code)) return;
		if (++attempt < maxAttempts) setTimeout(trySelect, 150);
		else {
			var d = location.hostname;
			document.cookie = 'googtrans=/' + cfg.pageLanguage + '/' + code + '; path=/';
			document.cookie = 'googtrans=/' + cfg.pageLanguage + '/' + code + '; path=/; domain=.' + d;
			location.reload();
		}
	}
	trySelect();
}

function renderButton(code) {
	var info = langs.find(function(l) { return l.code === code; });
	var flagEl = document.getElementById('tr-em-btn-flag') || (function() {
		var s = document.createElement('span');
		s.id = 'tr-em-btn-flag';
		s.className = 'tr-em-flag';
		return s;
	})();
	var labelEl = document.getElementById('tr-em-btn-label');
	if (!labelEl) return;

	var btn = document.getElementById('tr-em-btn');
	if (!btn) return;

	if (!document.getElementById('tr-em-btn-flag')) {
		btn.insertBefore(flagEl, labelEl);
	}

	if (cfg.showFlags && info) {
		flagEl.textContent = info.flag;
		flagEl.style.display = '';
	} else {
		flagEl.style.display = 'none';
	}

	if (cfg.showLanguageNames && info) {
		labelEl.textContent = info.name;
	} else if (!cfg.showFlags) {
		labelEl.textContent = '🌐';
	} else {
		labelEl.textContent = '';
	}
}

function renderList(filter, current) {
	var list = document.getElementById('tr-em-list');
	if (!list) return;

	var fl = filter ? filter.toLowerCase() : '';
	var filtered = fl
		? langs.filter(function(l) {
				return l.name.toLowerCase().indexOf(fl) >= 0 || l.code.indexOf(fl) >= 0;
			})
		: langs;

	if (!filtered.length) {
		var empty = document.createElement('div');
		empty.className = 'tr-em-empty';
		empty.textContent = 'No languages found.';
		list.replaceChildren(empty);
		return;
	}

	var items = filtered.map(function(l) {
		var active = l.code === current;
		var item = document.createElement('button');
		item.className = 'tr-em-item' + (active ? ' tr-em-item-active' : '');
		item.type = 'button';
		item.setAttribute('role', 'option');
		item.setAttribute('aria-selected', String(active));
		item.setAttribute('data-code', l.code);

		if (cfg.showFlags) {
			var flag = document.createElement('span');
			flag.className = 'tr-em-item-flag';
			flag.setAttribute('aria-hidden', 'true');
			flag.textContent = l.flag;
			item.append(flag);
		}

		var name = document.createElement('span');
		name.className = 'tr-em-item-name';
		name.textContent = l.name;
		item.append(name);

		if (active) {
			var check = document.createElement('span');
			check.className = 'tr-em-check';
			check.setAttribute('aria-hidden', 'true');
			check.textContent = '✓';
			item.append(check);
		}

		return item;
	});

	list.replaceChildren(...items);

	list.querySelectorAll('.tr-em-item').forEach(function(btn) {
		btn.addEventListener('click', function() {
			var code = btn.getAttribute('data-code');
			if (!code) return;
			switchLang(code);
			close();
			renderButton(code);
			renderList('', code);
		});
	});
}

var isOpen = false;

function open() {
	var dd = document.getElementById('tr-em-dropdown');
	var btn = document.getElementById('tr-em-btn');
	var search = document.getElementById('tr-em-search');
	if (!dd || !btn) return;
	isOpen = true;
	dd.hidden = false;
	btn.setAttribute('aria-expanded', 'true');
	renderList('', activeLang());
	if (search) { search.value = ''; search.focus(); }
}

function close() {
	var dd = document.getElementById('tr-em-dropdown');
	var btn = document.getElementById('tr-em-btn');
	if (!dd || !btn) return;
	isOpen = false;
	dd.hidden = true;
	btn.setAttribute('aria-expanded', 'false');
}

function init() {
	var widget = document.getElementById('tr-em-widget');
	var btn = document.getElementById('tr-em-btn');
	var search = document.getElementById('tr-em-search');
	if (!widget || !btn) return;

	hideGoogleBar();

	var current = activeLang();
	renderButton(current);
	applyDir(current);
	widget.style.display = '';

	btn.addEventListener('click', function(e) {
		e.stopPropagation();
		isOpen ? close() : open();
	});

	if (search) {
		search.addEventListener('input', function() {
			renderList(search.value, activeLang());
		});
		search.addEventListener('keydown', function(e) {
			if (e.key === 'Escape') { close(); btn.focus(); }
		});
	}

	document.addEventListener('click', function(e) {
		if (isOpen && !widget.contains(e.target)) close();
	});

	document.addEventListener('keydown', function(e) {
		if (e.key === 'Escape' && isOpen) { close(); btn.focus(); }
	});

	if (cfg.autoDetect && !cookieLang() && !storedLang()) {
		var nav = (navigator.language || navigator.languages && navigator.languages[0] || '');
		var code = nav.split('-')[0];
		var available = langs.map(function(l) { return l.code; });
		var match = available.indexOf(nav) >= 0 ? nav : (available.indexOf(code) >= 0 ? code : null);
		if (match && match !== cfg.pageLanguage) {
			switchLang(match);
		}
	}
}

if (cfg.hideGoogleBar) {
	hideGoogleBar();

	if (typeof MutationObserver !== 'undefined') {
		var observer = new MutationObserver(function() {
			hideGoogleBar();
		});
		observer.observe(document.documentElement, { childList: true, subtree: true });
	}

	window.addEventListener('load', hideGoogleBar);
	setTimeout(hideGoogleBar, 250);
	setTimeout(hideGoogleBar, 1000);
}

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', init);
} else {
	init();
}

})(${JSON.stringify(config)}, ${JSON.stringify(langData)});
`.trim();
}

export const translatorFragmentsHandler: PageFragmentHandler = async ({ page }, ctx) => {
	const pluginCtx = ctx as PluginContext;
	const settings: TranslateSettings = {
		...DEFAULT_SETTINGS,
		...(await pluginCtx.kv.get<TranslateSettings>("settings")),
	};

	if (!settings.enabled) return null;
	if (isExcluded(page.path, settings.excludedPaths)) return null;

	return [
		{
			kind: "html",
			placement: "head",
			html: `<style id="tr-em-styles">${buildCss(settings)}</style>`,
			key: "tr-em-styles",
		},
		{
			kind: "inline-script",
			placement: "head",
			code: buildInitScript(settings),
			key: "tr-em-gt-init",
		},
		{
			kind: "external-script",
			placement: "head",
			src: "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit",
			async: true,
			defer: true,
			key: "tr-em-gt-script",
		},
		{
			kind: "html",
			placement: "body:end",
			html: buildWidgetHtml(),
			key: "tr-em-widget-html",
		},
		{
			kind: "inline-script",
			placement: "body:end",
			code: buildRuntimeScript(settings),
			key: "tr-em-runtime",
		},
	] satisfies PageFragmentContribution[];
};
