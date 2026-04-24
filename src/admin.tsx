/**
 * Translate EM — Admin UI
 *
 * Three pages:
 *  /           Dashboard (status, active languages, quick toggle)
 *  /settings   Full configuration (general, widget, advanced)
 *  /languages  Browse the complete language catalogue
 *
 * Plus one dashboard widget: translation-summary
 */

import { Button, Input, Badge, Loader } from "@cloudflare/kumo";
import {
	Globe,
	Gear,
	List,
	Check,
	CheckCircle,
	Warning,
	Translate,
	ToggleLeft,
	ToggleRight,
} from "@phosphor-icons/react";
import type { PluginAdminExports } from "emdash";
import { apiFetch as baseFetch, parseApiResponse } from "emdash/plugin-utils";
import * as React from "react";

// ─── API helpers ──────────────────────────────────────────────────────────────

const API = "/_emdash/api/plugins/translate-em";

function errMsg(e: unknown): string {
	return e instanceof Error ? e.message : "Unknown error";
}

function api(route: string, body?: unknown) {
	return baseFetch(`${API}/${route}`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body ?? {}),
	});
}

// ─── Shared UI primitives ─────────────────────────────────────────────────────

const card: React.CSSProperties = {
	background: "var(--color-surface, #fff)",
	border: "1px solid var(--color-border, #e5e7eb)",
	borderRadius: 10,
	padding: "20px 24px",
};

const sectionTitle: React.CSSProperties = {
	fontSize: 13,
	fontWeight: 600,
	textTransform: "uppercase",
	letterSpacing: "0.05em",
	color: "var(--color-text-muted, #6b7280)",
	marginBottom: 12,
};

const responsiveStyles = `
.tr-em-page {
	width: 100%;
	margin: 0 auto;
	padding: 24px 16px 32px;
	box-sizing: border-box;
}
.tr-em-toolbar {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 16px;
	flex-wrap: wrap;
	margin-bottom: 24px;
}
.tr-em-toolbar-actions {
	display: flex;
	gap: 8px;
	flex-wrap: wrap;
}
.tr-em-form-row {
	display: grid;
	grid-template-columns: minmax(0, 200px) minmax(0, 1fr);
	gap: 12px;
	align-items: start;
	margin-bottom: 18px;
}
.tr-em-form-field { min-width: 0; }
.tr-em-inline-controls {
	display: flex;
	align-items: center;
	gap: 8px;
	flex-wrap: wrap;
}
.tr-em-tabs {
	display: flex;
	gap: 4px;
	margin-bottom: 24px;
	background: var(--color-surface-alt, #f3f4f6);
	border-radius: 8px;
	padding: 4px;
	width: 100%;
	flex-wrap: wrap;
	box-sizing: border-box;
}
.tr-em-tab { flex: 1 1 120px; text-align: center; }
.tr-em-save-bar {
	display: flex;
	align-items: center;
	gap: 12px;
	margin-top: 20px;
	flex-wrap: wrap;
}
.tr-em-lang-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
	gap: 8px;
	max-height: 480px;
	overflow-y: auto;
	padding-right: 4px;
}
.tr-em-lang-item {
	display: flex;
	align-items: center;
	gap: 8px;
	padding: 9px 12px;
	border-radius: 8px;
	border: 1px solid var(--color-border, #e5e7eb);
	cursor: pointer;
	background: var(--color-surface, #fff);
	transition: border-color 0.15s, background 0.15s;
}
.tr-em-lang-item:hover {
	background: var(--color-surface-alt, #f9fafb);
}
.tr-em-lang-item-active {
	border-color: #1a56db;
	background: #eff6ff;
}
@media (max-width: 720px) {
	.tr-em-page { padding: 20px 12px 28px; }
	.tr-em-form-row { grid-template-columns: 1fr; gap: 8px; }
	.tr-em-toolbar-actions { width: 100%; }
	.tr-em-toolbar-actions > * { flex: 1 1 100%; }
}
`;

function PageShell({ maxWidth, children }: { maxWidth: number; children: React.ReactNode }) {
	return (
		<div className="tr-em-page" style={{ maxWidth }}>
			<style>{responsiveStyles}</style>
			{children}
		</div>
	);
}

function FormRow({
	label,
	hint,
	children,
}: {
	label: string;
	hint?: string;
	children: React.ReactNode;
}) {
	return (
		<div className="tr-em-form-row">
			<div>
				<div style={{ fontSize: 14, fontWeight: 500 }}>{label}</div>
				{hint && (
					<div style={{ fontSize: 12, color: "var(--color-text-muted, #6b7280)", marginTop: 3 }}>
						{hint}
					</div>
				)}
			</div>
			<div className="tr-em-form-field">{children}</div>
		</div>
	);
}

function Toggle({
	checked,
	onChange,
	label,
}: {
	checked: boolean;
	onChange: (v: boolean) => void;
	label: string;
}) {
	return (
		<label
			style={{
				display: "flex",
				alignItems: "center",
				gap: 10,
				cursor: "pointer",
				userSelect: "none",
			}}
		>
			<div
				onClick={() => onChange(!checked)}
				style={{
					width: 40,
					height: 22,
					borderRadius: 11,
					background: checked ? "#1a56db" : "var(--color-border, #d1d5db)",
					position: "relative",
					transition: "background 0.2s",
					cursor: "pointer",
					flexShrink: 0,
				}}
			>
				<div
					style={{
						position: "absolute",
						top: 3,
						left: checked ? 21 : 3,
						width: 16,
						height: 16,
						borderRadius: "50%",
						background: "#fff",
						transition: "left 0.2s",
						boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
					}}
				/>
			</div>
			<span style={{ fontSize: 14 }}>{label}</span>
		</label>
	);
}

function SelectInput({
	value,
	onChange,
	children,
}: {
	value: string;
	onChange: (v: string) => void;
	children: React.ReactNode;
}) {
	return (
		<select
			value={value}
			onChange={(e) => onChange(e.target.value)}
			style={{
				width: "100%",
				padding: "6px 10px",
				borderRadius: 6,
				border: "1px solid var(--color-border, #d1d5db)",
				fontSize: 14,
				background: "var(--color-surface, #fff)",
			}}
		>
			{children}
		</select>
	);
}

// ─── Language data types (subset of what the API returns) ─────────────────────

interface LangItem {
	code: string;
	name: string;
	nativeName: string;
	flag: string;
	rtl: boolean;
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────

function DashboardPage() {
	const [settings, setSettings] = React.useState<any>(null);
	const [allLangs, setAllLangs] = React.useState<LangItem[]>([]);
	const [loading, setLoading] = React.useState(true);
	const [toggling, setToggling] = React.useState(false);
	const [error, setError] = React.useState<string | null>(null);

	const load = React.useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const [s, l] = await Promise.all([
				api("settings/get", {}).then(parseApiResponse),
				api("languages/list", {}).then(parseApiResponse),
			]);
			setSettings(s);
			setAllLangs((l as any).languages ?? []);
		} catch (e) {
			setError(errMsg(e));
		} finally {
			setLoading(false);
		}
	}, []);

	React.useEffect(() => {
		load();
	}, [load]);

	const handleToggle = async () => {
		if (!settings) return;
		setToggling(true);
		try {
			const updated = await api("settings/save", { enabled: !settings.enabled }).then(
				parseApiResponse,
			);
			setSettings(updated);
		} catch (e) {
			setError(errMsg(e));
		} finally {
			setToggling(false);
		}
	};

	if (loading)
		return (
			<div style={{ padding: 32, display: "flex", justifyContent: "center" }}>
				<Loader />
			</div>
		);

	const activeLangs =
		settings?.targetLanguages?.length > 0
			? allLangs.filter((l: LangItem) => settings.targetLanguages.includes(l.code))
			: allLangs;

	return (
		<PageShell maxWidth={900}>
			<div className="tr-em-toolbar">
				<div>
					<h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Translation</h1>
					<p style={{ fontSize: 14, color: "var(--color-text-muted, #6b7280)", marginTop: 4 }}>
						Automatic multilingual translation powered by Google Translate
					</p>
				</div>
				<div className="tr-em-toolbar-actions">
					<Button size="sm" onClick={handleToggle} disabled={toggling} variant="outline">
						{settings?.enabled ? (
							<>
								<ToggleRight size={16} weight="fill" /> Enabled
							</>
						) : (
							<>
								<ToggleLeft size={16} /> Disabled
							</>
						)}
					</Button>
				</div>
			</div>

			{error && (
				<div
					style={{
						background: "#fef2f2",
						border: "1px solid #fca5a5",
						borderRadius: 8,
						padding: "10px 14px",
						color: "#dc2626",
						marginBottom: 16,
						fontSize: 14,
					}}
				>
					{error}
				</div>
			)}

			{/* Status cards */}
			<div
				style={{
					display: "grid",
					gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
					gap: 16,
					marginBottom: 28,
				}}
			>
				<div style={{ ...card, display: "flex", alignItems: "center", gap: 16 }}>
					<div
						style={{
							width: 44,
							height: 44,
							borderRadius: 10,
							background: settings?.enabled ? "#1a56db18" : "#6b728018",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							color: settings?.enabled ? "#1a56db" : "#6b7280",
							flexShrink: 0,
						}}
					>
						<Globe size={20} weight="bold" />
					</div>
					<div>
						<div style={{ fontSize: 18, fontWeight: 700 }}>
							{settings?.enabled ? "Active" : "Inactive"}
						</div>
						<div style={{ fontSize: 13, color: "var(--color-text-muted, #6b7280)", marginTop: 2 }}>
							Plugin status
						</div>
					</div>
				</div>

				<div style={{ ...card, display: "flex", alignItems: "center", gap: 16 }}>
					<div
						style={{
							width: 44,
							height: 44,
							borderRadius: 10,
							background: "#059669" + "18",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							color: "#059669",
							flexShrink: 0,
						}}
					>
						<Translate size={20} weight="bold" />
					</div>
					<div>
						<div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1 }}>
							{activeLangs.length}
						</div>
						<div style={{ fontSize: 13, color: "var(--color-text-muted, #6b7280)", marginTop: 3 }}>
							{settings?.targetLanguages?.length > 0 ? "Active languages" : "All languages available"}
						</div>
					</div>
				</div>

				<div style={{ ...card, display: "flex", alignItems: "center", gap: 16 }}>
					<div
						style={{
							width: 44,
							height: 44,
							borderRadius: 10,
							background: "#1a56db18",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							color: "#1a56db",
							flexShrink: 0,
						}}
					>
						<Globe size={20} weight="bold" />
					</div>
					<div>
						<div style={{ fontSize: 18, fontWeight: 700 }}>
							{allLangs.find((l) => l.code === settings?.pageLanguage)?.name ??
								settings?.pageLanguage}
						</div>
						<div style={{ fontSize: 13, color: "var(--color-text-muted, #6b7280)", marginTop: 2 }}>
							Source language
						</div>
					</div>
				</div>
			</div>

			{/* Configuration summary */}
			<div style={{ ...card, marginBottom: 24 }}>
				<div style={sectionTitle}>Configuration</div>
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
						gap: 16,
					}}
				>
					{[
						{ label: "Widget position", value: settings?.position },
						{ label: "Theme", value: settings?.widgetTheme },
						{
							label: "Show flags",
							value: settings?.showFlags ? "Yes" : "No",
						},
						{
							label: "Browser auto-detect",
							value: settings?.autoDetect ? "Enabled" : "Disabled",
						},
						{
							label: "RTL support",
							value: settings?.rtlSupport ? "Enabled" : "Disabled",
						},
						{
							label: "Hide Google bar",
							value: settings?.hideGoogleBar ? "Yes" : "No",
						},
					].map(({ label, value }) => (
						<div key={label}>
							<div
								style={{
									fontSize: 12,
									fontWeight: 600,
									color: "var(--color-text-muted, #6b7280)",
									textTransform: "uppercase",
									letterSpacing: "0.04em",
									marginBottom: 4,
								}}
							>
								{label}
							</div>
							<div style={{ fontSize: 14, fontWeight: 500 }}>{value ?? "—"}</div>
						</div>
					))}
				</div>
			</div>

			{/* Active languages preview */}
			{settings?.targetLanguages?.length > 0 && (
				<div style={card}>
					<div style={sectionTitle}>Active Languages</div>
					<div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
						{activeLangs.map((l: LangItem) => (
							<span
								key={l.code}
								style={{
									display: "inline-flex",
									alignItems: "center",
									gap: 6,
									padding: "4px 10px",
									background: "var(--color-surface-alt, #f3f4f6)",
									borderRadius: 9999,
									fontSize: 13,
									fontWeight: 500,
								}}
							>
								{l.flag} {l.name}
							</span>
						))}
					</div>
				</div>
			)}
		</PageShell>
	);
}

// ─── Settings Page ────────────────────────────────────────────────────────────

function SettingsPage() {
	const [settings, setSettings] = React.useState<any>(null);
	const [allLangs, setAllLangs] = React.useState<LangItem[]>([]);
	const [loading, setLoading] = React.useState(true);
	const [saving, setSaving] = React.useState(false);
	const [saved, setSaved] = React.useState(false);
	const [error, setError] = React.useState<string | null>(null);
	const [tab, setTab] = React.useState<"general" | "widget" | "advanced">("general");
	const [langSearch, setLangSearch] = React.useState("");

	React.useEffect(() => {
		Promise.all([
			api("settings/get", {}).then(parseApiResponse),
			api("languages/list", {}).then(parseApiResponse),
		])
			.then(([s, l]) => {
				setSettings(s);
				setAllLangs((l as any).languages ?? []);
			})
			.catch((e) => setError(errMsg(e)))
			.finally(() => setLoading(false));
	}, []);

	const patch = (key: string, value: unknown) => setSettings((s: any) => ({ ...s, [key]: value }));

	const handleSave = async () => {
		setSaving(true);
		setSaved(false);
		setError(null);
		try {
			const updated = await api("settings/save", settings).then(parseApiResponse);
			setSettings(updated);
			setSaved(true);
			setTimeout(() => setSaved(false), 3000);
		} catch (e) {
			setError(errMsg(e));
		} finally {
			setSaving(false);
		}
	};

	const toggleLang = (code: string) => {
		const current: string[] = settings?.targetLanguages ?? [];
		const next = current.includes(code)
			? current.filter((c: string) => c !== code)
			: [...current, code];
		patch("targetLanguages", next);
	};

	const selectAll = () =>
		patch(
			"targetLanguages",
			filteredLangs.map((l: LangItem) => l.code),
		);
	const clearAll = () => patch("targetLanguages", []);

	const filteredLangs = langSearch
		? allLangs.filter(
				(l) =>
					l.name.toLowerCase().includes(langSearch.toLowerCase()) ||
					l.nativeName.toLowerCase().includes(langSearch.toLowerCase()) ||
					l.code.includes(langSearch.toLowerCase()),
			)
		: allLangs;

	if (loading)
		return (
			<div style={{ padding: 32, display: "flex", justifyContent: "center" }}>
				<Loader />
			</div>
		);
	if (!settings) return null;

	const tabStyle = (t: string): React.CSSProperties => ({
		padding: "8px 16px",
		borderRadius: 6,
		fontSize: 14,
		fontWeight: 500,
		cursor: "pointer",
		border: "none",
		background: tab === t ? "#1a56db" : "transparent",
		color: tab === t ? "#fff" : "var(--color-text, #111827)",
	});

	const activeLangSet = new Set<string>(settings.targetLanguages ?? []);

	return (
		<PageShell maxWidth={840}>
			<div style={{ marginBottom: 24 }}>
				<h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Settings</h1>
				<p style={{ fontSize: 14, color: "var(--color-text-muted, #6b7280)", marginTop: 4 }}>
					Configure the translation widget and language options
				</p>
			</div>

			{error && (
				<div
					style={{
						background: "#fef2f2",
						border: "1px solid #fca5a5",
						borderRadius: 8,
						padding: "10px 14px",
						color: "#dc2626",
						marginBottom: 16,
						fontSize: 14,
					}}
				>
					{error}
				</div>
			)}

			{/* Tabs */}
			<div className="tr-em-tabs">
				{(["general", "widget", "advanced"] as const).map((t) => (
					<button key={t} className="tr-em-tab" style={tabStyle(t)} onClick={() => setTab(t)}>
						{t === "general" && "General"}
						{t === "widget" && "Widget"}
						{t === "advanced" && "Advanced"}
					</button>
				))}
			</div>

			<div style={card}>
				{/* ── General ──────────────────────────────────────────────────── */}
				{tab === "general" && (
					<>
						<div style={sectionTitle}>Plugin</div>
						<FormRow label="Enable Translation" hint="Show the language switcher on all public pages">
							<Toggle
								checked={settings.enabled}
								onChange={(v) => patch("enabled", v)}
								label="Translation widget active"
							/>
						</FormRow>

						<FormRow label="Source Language" hint="The language your site content is written in">
							<SelectInput
								value={settings.pageLanguage}
								onChange={(v) => patch("pageLanguage", v)}
							>
								{allLangs.map((l) => (
									<option key={l.code} value={l.code}>
										{l.flag} {l.name}
									</option>
								))}
							</SelectInput>
						</FormRow>

						<div style={{ ...sectionTitle, marginTop: 28 }}>Target Languages</div>
						<p style={{ fontSize: 13, color: "var(--color-text-muted, #6b7280)", marginBottom: 12 }}>
							Leave empty to offer all 100+ supported languages.
						</p>
						<div style={{ marginBottom: 10 }}>
							<Input
								value={langSearch}
								onChange={(e) => setLangSearch(e.target.value)}
								placeholder="Search languages…"
							/>
						</div>
						<div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
							<Button size="sm" variant="outline" onClick={selectAll}>
								Select visible
							</Button>
							<Button size="sm" variant="outline" onClick={clearAll}>
								Clear all
							</Button>
							{activeLangSet.size > 0 && (
								<span
									style={{
										fontSize: 13,
										color: "var(--color-text-muted, #6b7280)",
										alignSelf: "center",
									}}
								>
									{activeLangSet.size} selected
								</span>
							)}
						</div>
						<div className="tr-em-lang-grid">
							{filteredLangs.map((l) => {
								const active = activeLangSet.has(l.code);
								return (
									<button
										key={l.code}
										type="button"
										className={`tr-em-lang-item${active ? " tr-em-lang-item-active" : ""}`}
										onClick={() => toggleLang(l.code)}
									>
										<span style={{ fontSize: 18 }}>{l.flag}</span>
										<span
											style={{
												flex: 1,
												minWidth: 0,
												overflow: "hidden",
												textOverflow: "ellipsis",
												whiteSpace: "nowrap",
												fontSize: 13,
											}}
										>
											{l.name}
										</span>
										{active && (
											<Check
												size={14}
												weight="bold"
												style={{ color: "#1a56db", flexShrink: 0 }}
											/>
										)}
										{l.rtl && (
											<span
												style={{
													fontSize: 10,
													fontWeight: 600,
													color: "var(--color-text-muted, #6b7280)",
													background: "var(--color-surface-alt, #f3f4f6)",
													padding: "1px 5px",
													borderRadius: 4,
													flexShrink: 0,
												}}
											>
												RTL
											</span>
										)}
									</button>
								);
							})}
						</div>
					</>
				)}

				{/* ── Widget ───────────────────────────────────────────────────── */}
				{tab === "widget" && (
					<>
						<div style={sectionTitle}>Appearance</div>

						<FormRow
							label="Position"
							hint="Corner of the screen where the widget floats"
						>
							<SelectInput
								value={settings.position}
								onChange={(v) => patch("position", v)}
							>
								<option value="bottom-right">Bottom right</option>
								<option value="bottom-left">Bottom left</option>
								<option value="top-right">Top right</option>
								<option value="top-left">Top left</option>
							</SelectInput>
						</FormRow>

						<FormRow label="Theme" hint="Color scheme for the widget chrome">
							<SelectInput
								value={settings.widgetTheme}
								onChange={(v) => patch("widgetTheme", v)}
							>
								<option value="light">Light</option>
								<option value="dark">Dark</option>
								<option value="auto">Auto (follows system)</option>
							</SelectInput>
						</FormRow>

						<FormRow label="Accent Color" hint="Highlight color for active language and borders">
							<div className="tr-em-inline-controls">
								<input
									type="color"
									value={settings.accentColor}
									onChange={(e) => patch("accentColor", e.target.value)}
									style={{
										width: 40,
										height: 32,
										border: "none",
										borderRadius: 4,
										cursor: "pointer",
										padding: 0,
									}}
								/>
								<Input
									value={settings.accentColor}
									onChange={(e) => patch("accentColor", e.target.value)}
									placeholder="#1a56db"
									style={{ width: 120 }}
								/>
							</div>
						</FormRow>

						<FormRow label="Display Options">
							<div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
								<Toggle
									checked={settings.showFlags}
									onChange={(v) => patch("showFlags", v)}
									label="Show flag emoji"
								/>
								<Toggle
									checked={settings.showLanguageNames}
									onChange={(v) => patch("showLanguageNames", v)}
									label="Show language names"
								/>
							</div>
						</FormRow>

						{/* Live widget preview */}
						<div style={{ ...sectionTitle, marginTop: 24 }}>Preview</div>
						<div
							style={{
								padding: "24px",
								background: "var(--color-surface-alt, #f9fafb)",
								borderRadius: 10,
								display: "flex",
								justifyContent: "center",
								alignItems: "center",
								minHeight: 80,
							}}
						>
							<div
								style={{
									display: "inline-flex",
									alignItems: "center",
									gap: 6,
									padding: "8px 14px",
									background: settings.widgetTheme === "dark" ? "#1f2937" : "#fff",
									color: settings.widgetTheme === "dark" ? "#f9fafb" : "#111827",
									border: "1px solid",
									borderColor: settings.widgetTheme === "dark" ? "#374151" : "#e5e7eb",
									borderRadius: 9999,
									boxShadow: "0 2px 12px rgba(0,0,0,0.12)",
									fontSize: 14,
									fontFamily: "system-ui, sans-serif",
								}}
							>
								{settings.showFlags && <span style={{ fontSize: 18 }}>🇬🇧</span>}
								{settings.showLanguageNames && <span>English</span>}
								{!settings.showFlags && !settings.showLanguageNames && <span>🌐</span>}
								<span
									style={{
										fontSize: 11,
										color: settings.widgetTheme === "dark" ? "#9ca3af" : "#6b7280",
										marginLeft: 2,
									}}
								>
									▾
								</span>
							</div>
						</div>
					</>
				)}

				{/* ── Advanced ─────────────────────────────────────────────────── */}
				{tab === "advanced" && (
					<>
						<div style={sectionTitle}>Behavior</div>

						<FormRow
							label="Auto-detect Language"
							hint="On first visit, automatically switch to the visitor's browser language if available"
						>
							<Toggle
								checked={settings.autoDetect}
								onChange={(v) => patch("autoDetect", v)}
								label="Enable browser language detection"
							/>
						</FormRow>

						<FormRow
							label="RTL Support"
							hint="Apply dir=rtl to the page when Arabic, Hebrew, Persian, etc. is selected"
						>
							<Toggle
								checked={settings.rtlSupport}
								onChange={(v) => patch("rtlSupport", v)}
								label="Enable right-to-left layout adjustment"
							/>
						</FormRow>

						<FormRow
							label="Hide Google Bar"
							hint="Suppress the Google Translate top banner that appears when a translation is active"
						>
							<Toggle
								checked={settings.hideGoogleBar}
								onChange={(v) => patch("hideGoogleBar", v)}
								label="Hide Google Translate banner"
							/>
						</FormRow>

						<div style={{ ...sectionTitle, marginTop: 24 }}>Excluded Paths</div>
						<p style={{ fontSize: 13, color: "var(--color-text-muted, #6b7280)", marginBottom: 12 }}>
							Path prefixes where the widget will NOT be injected. One per line.
						</p>
						<textarea
							value={(settings.excludedPaths ?? []).join("\n")}
							onChange={(e) =>
								patch(
									"excludedPaths",
									e.target.value
										.split("\n")
										.map((s: string) => s.trim())
										.filter(Boolean),
								)
							}
							rows={5}
							placeholder={"/admin\n/api\n/checkout"}
							style={{
								width: "100%",
								padding: "8px 10px",
								borderRadius: 6,
								border: "1px solid var(--color-border, #d1d5db)",
								fontSize: 13,
								fontFamily: "monospace",
								resize: "vertical",
								background: "var(--color-surface, #fff)",
								boxSizing: "border-box",
							}}
						/>
					</>
				)}
			</div>

			{/* Save bar */}
			<div className="tr-em-save-bar">
				<Button onClick={handleSave} disabled={saving}>
					{saving ? <Loader size="sm" /> : <Check size={15} />} Save Settings
				</Button>
				{saved && (
					<span
						style={{
							color: "#059669",
							fontSize: 14,
							display: "flex",
							alignItems: "center",
							gap: 6,
						}}
					>
						<CheckCircle size={16} weight="fill" /> Saved
					</span>
				)}
			</div>
		</PageShell>
	);
}

// ─── Languages Catalogue Page ─────────────────────────────────────────────────

function LanguagesPage() {
	const [allLangs, setAllLangs] = React.useState<LangItem[]>([]);
	const [activeLangs, setActiveLangs] = React.useState<string[]>([]);
	const [loading, setLoading] = React.useState(true);
	const [search, setSearch] = React.useState("");
	const [rtlFilter, setRtlFilter] = React.useState<"all" | "rtl" | "ltr">("all");

	React.useEffect(() => {
		Promise.all([
			api("languages/list", {}).then(parseApiResponse),
			api("settings/get", {}).then(parseApiResponse),
		])
			.then(([l, s]) => {
				setAllLangs((l as any).languages ?? []);
				setActiveLangs((s as any).targetLanguages ?? []);
			})
			.finally(() => setLoading(false));
	}, []);

	const filtered = allLangs.filter((l) => {
		const matchSearch =
			!search ||
			l.name.toLowerCase().includes(search.toLowerCase()) ||
			l.nativeName.toLowerCase().includes(search.toLowerCase()) ||
			l.code.toLowerCase().includes(search.toLowerCase());
		const matchRtl =
			rtlFilter === "all" || (rtlFilter === "rtl" ? l.rtl : !l.rtl);
		return matchSearch && matchRtl;
	});

	const activeSet = new Set(activeLangs);

	if (loading)
		return (
			<div style={{ padding: 32, display: "flex", justifyContent: "center" }}>
				<Loader />
			</div>
		);

	return (
		<PageShell maxWidth={960}>
			<div className="tr-em-toolbar">
				<div>
					<h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Language Catalogue</h1>
					<p style={{ fontSize: 14, color: "var(--color-text-muted, #6b7280)", marginTop: 4 }}>
						{allLangs.length} languages supported by Google Translate
					</p>
				</div>
			</div>

			{/* Filters */}
			<div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
				<div style={{ flex: "1 1 220px", minWidth: 180 }}>
					<Input
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						placeholder="Search by name, native name, or code…"
					/>
				</div>
				<select
					value={rtlFilter}
					onChange={(e) => setRtlFilter(e.target.value as typeof rtlFilter)}
					style={{
						padding: "6px 10px",
						borderRadius: 6,
						border: "1px solid var(--color-border, #d1d5db)",
						fontSize: 14,
						background: "var(--color-surface, #fff)",
					}}
				>
					<option value="all">All scripts</option>
					<option value="ltr">Left-to-right only</option>
					<option value="rtl">Right-to-left only</option>
				</select>
				<span
					style={{
						fontSize: 13,
						color: "var(--color-text-muted, #6b7280)",
						alignSelf: "center",
					}}
				>
					{filtered.length} results
				</span>
			</div>

			<div style={card}>
				<table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
					<thead>
						<tr>
							{[
								{ label: "Language", width: "auto" },
								{ label: "Native Name", width: "auto" },
								{ label: "Code", width: 90 },
								{ label: "Script", width: 70 },
								{ label: "Status", width: 90 },
							].map(({ label, width }) => (
								<th
									key={label}
									style={{
										textAlign: "left",
										padding: "8px 12px",
										borderBottom: "1px solid var(--color-border, #e5e7eb)",
										color: "var(--color-text-muted, #6b7280)",
										fontWeight: 600,
										fontSize: 12,
										textTransform: "uppercase",
										letterSpacing: "0.04em",
										width: width === "auto" ? undefined : width,
									}}
								>
									{label}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{filtered.map((l) => {
							const isActive = activeSet.size === 0 || activeSet.has(l.code);
							return (
								<tr key={l.code}>
									<td
										style={{
											padding: "10px 12px",
											borderBottom: "1px solid var(--color-border-light, #f3f4f6)",
										}}
									>
										<div style={{ display: "flex", alignItems: "center", gap: 8 }}>
											<span style={{ fontSize: 18 }}>{l.flag}</span>
											<span style={{ fontWeight: 500 }}>{l.name}</span>
										</div>
									</td>
									<td
										style={{
											padding: "10px 12px",
											borderBottom: "1px solid var(--color-border-light, #f3f4f6)",
											color: "var(--color-text-muted, #6b7280)",
											fontSize: 13,
										}}
									>
										{l.nativeName}
									</td>
									<td
										style={{
											padding: "10px 12px",
											borderBottom: "1px solid var(--color-border-light, #f3f4f6)",
										}}
									>
										<code
											style={{
												fontSize: 12,
												background: "var(--color-surface-alt, #f3f4f6)",
												padding: "2px 6px",
												borderRadius: 4,
											}}
										>
											{l.code}
										</code>
									</td>
									<td
										style={{
											padding: "10px 12px",
											borderBottom: "1px solid var(--color-border-light, #f3f4f6)",
										}}
									>
										{l.rtl ? (
											<Badge variant="outline">RTL</Badge>
										) : (
											<span style={{ fontSize: 12, color: "var(--color-text-muted, #9ca3af)" }}>
												LTR
											</span>
										)}
									</td>
									<td
										style={{
											padding: "10px 12px",
											borderBottom: "1px solid var(--color-border-light, #f3f4f6)",
										}}
									>
										{isActive ? (
											<span
												style={{
													display: "inline-flex",
													alignItems: "center",
													gap: 4,
													color: "#059669",
													fontSize: 13,
													fontWeight: 500,
												}}
											>
												<CheckCircle size={14} weight="fill" /> Active
											</span>
										) : (
											<span style={{ color: "#9ca3af", fontSize: 13 }}>Inactive</span>
										)}
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>

				{filtered.length === 0 && (
					<div
						style={{
							padding: "28px 16px",
							textAlign: "center",
							color: "var(--color-text-muted, #6b7280)",
							fontSize: 14,
						}}
					>
						No languages match your search.
					</div>
				)}
			</div>
		</PageShell>
	);
}

// ─── Dashboard Widget ─────────────────────────────────────────────────────────

function TranslationSummaryWidget() {
	const [settings, setSettings] = React.useState<any>(null);
	const [allCount, setAllCount] = React.useState(0);
	const [loading, setLoading] = React.useState(true);

	React.useEffect(() => {
		Promise.all([
			api("settings/get", {}).then(parseApiResponse),
			api("languages/list", {}).then(parseApiResponse),
		])
			.then(([s, l]) => {
				setSettings(s);
				setAllCount(((l as any).languages ?? []).length);
			})
			.finally(() => setLoading(false));
	}, []);

	if (loading) return <Loader />;

	const count =
		settings?.targetLanguages?.length > 0 ? settings.targetLanguages.length : allCount;
	const isEnabled = settings?.enabled;

	return (
		<div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
			<div style={{ display: "flex", alignItems: "center", gap: 8 }}>
				{isEnabled ? (
					<>
						<Globe size={18} weight="fill" style={{ color: "#1a56db" }} />
						<span style={{ fontSize: 14, fontWeight: 500 }}>Translation active</span>
					</>
				) : (
					<>
						<Globe size={18} style={{ color: "#6b7280" }} />
						<span
							style={{ fontSize: 14, fontWeight: 500, color: "var(--color-text-muted, #6b7280)" }}
						>
							Translation inactive
						</span>
					</>
				)}
			</div>

			<div
				style={{
					display: "grid",
					gridTemplateColumns: "1fr 1fr",
					gap: 10,
				}}
			>
				<div
					style={{
						textAlign: "center",
						padding: "12px 8px",
						background: "var(--color-surface-alt, #f9fafb)",
						borderRadius: 8,
					}}
				>
					<div style={{ fontSize: 20, fontWeight: 700, color: "#1a56db" }}>{count}</div>
					<div style={{ fontSize: 12, color: "var(--color-text-muted, #6b7280)" }}>
						{settings?.targetLanguages?.length > 0 ? "Languages" : "All languages"}
					</div>
				</div>
				<div
					style={{
						textAlign: "center",
						padding: "12px 8px",
						background: "var(--color-surface-alt, #f9fafb)",
						borderRadius: 8,
					}}
				>
					<div style={{ fontSize: 14, fontWeight: 600 }}>
						{settings?.position?.replace("-", " ") ?? "—"}
					</div>
					<div style={{ fontSize: 12, color: "var(--color-text-muted, #6b7280)" }}>
						Widget position
					</div>
				</div>
			</div>
		</div>
	);
}

// ─── Export ───────────────────────────────────────────────────────────────────

export const pages: PluginAdminExports["pages"] = {
	"/": () => <DashboardPage />,
	"/settings": () => <SettingsPage />,
	"/languages": () => <LanguagesPage />,
};

export const widgets: PluginAdminExports["widgets"] = {
	"translation-summary": () => <TranslationSummaryWidget />,
};
