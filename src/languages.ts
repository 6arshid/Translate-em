/**
 * Complete list of languages supported by Google Translate.
 */

export interface LanguageInfo {
	/** BCP 47 / Google Translate language code */
	code: string;
	/** English name */
	name: string;
	/** Native name (self-designation) */
	nativeName: string;
	/** Unicode flag emoji (representative country) */
	flag: string;
	/** Whether this is a right-to-left language */
	rtl: boolean;
}

export const LANGUAGES: LanguageInfo[] = [
	{ code: "af", name: "Afrikaans", nativeName: "Afrikaans", flag: "🇿🇦", rtl: false },
	{ code: "sq", name: "Albanian", nativeName: "Shqip", flag: "🇦🇱", rtl: false },
	{ code: "am", name: "Amharic", nativeName: "አማርኛ", flag: "🇪🇹", rtl: false },
	{ code: "ar", name: "Arabic", nativeName: "العربية", flag: "🇸🇦", rtl: true },
	{ code: "hy", name: "Armenian", nativeName: "Հայերեն", flag: "🇦🇲", rtl: false },
	{ code: "az", name: "Azerbaijani", nativeName: "Azərbaycanca", flag: "🇦🇿", rtl: false },
	{ code: "eu", name: "Basque", nativeName: "Euskara", flag: "🇪🇸", rtl: false },
	{ code: "be", name: "Belarusian", nativeName: "Беларуская", flag: "🇧🇾", rtl: false },
	{ code: "bn", name: "Bengali", nativeName: "বাংলা", flag: "🇧🇩", rtl: false },
	{ code: "bs", name: "Bosnian", nativeName: "Bosanski", flag: "🇧🇦", rtl: false },
	{ code: "bg", name: "Bulgarian", nativeName: "Български", flag: "🇧🇬", rtl: false },
	{ code: "ca", name: "Catalan", nativeName: "Català", flag: "🇪🇸", rtl: false },
	{ code: "ceb", name: "Cebuano", nativeName: "Cebuano", flag: "🇵🇭", rtl: false },
	{ code: "zh-CN", name: "Chinese (Simplified)", nativeName: "中文（简体）", flag: "🇨🇳", rtl: false },
	{ code: "zh-TW", name: "Chinese (Traditional)", nativeName: "中文（繁體）", flag: "🇹🇼", rtl: false },
	{ code: "co", name: "Corsican", nativeName: "Corsu", flag: "🇫🇷", rtl: false },
	{ code: "hr", name: "Croatian", nativeName: "Hrvatski", flag: "🇭🇷", rtl: false },
	{ code: "cs", name: "Czech", nativeName: "Čeština", flag: "🇨🇿", rtl: false },
	{ code: "da", name: "Danish", nativeName: "Dansk", flag: "🇩🇰", rtl: false },
	{ code: "nl", name: "Dutch", nativeName: "Nederlands", flag: "🇳🇱", rtl: false },
	{ code: "en", name: "English", nativeName: "English", flag: "🇬🇧", rtl: false },
	{ code: "eo", name: "Esperanto", nativeName: "Esperanto", flag: "🌐", rtl: false },
	{ code: "et", name: "Estonian", nativeName: "Eesti", flag: "🇪🇪", rtl: false },
	{ code: "tl", name: "Filipino", nativeName: "Filipino", flag: "🇵🇭", rtl: false },
	{ code: "fi", name: "Finnish", nativeName: "Suomi", flag: "🇫🇮", rtl: false },
	{ code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷", rtl: false },
	{ code: "fy", name: "Frisian", nativeName: "Frysk", flag: "🇳🇱", rtl: false },
	{ code: "gl", name: "Galician", nativeName: "Galego", flag: "🇪🇸", rtl: false },
	{ code: "ka", name: "Georgian", nativeName: "ქართული", flag: "🇬🇪", rtl: false },
	{ code: "de", name: "German", nativeName: "Deutsch", flag: "🇩🇪", rtl: false },
	{ code: "el", name: "Greek", nativeName: "Ελληνικά", flag: "🇬🇷", rtl: false },
	{ code: "gu", name: "Gujarati", nativeName: "ગુજરાતી", flag: "🇮🇳", rtl: false },
	{ code: "ht", name: "Haitian Creole", nativeName: "Kreyòl ayisyen", flag: "🇭🇹", rtl: false },
	{ code: "ha", name: "Hausa", nativeName: "Hausa", flag: "🇳🇬", rtl: false },
	{ code: "haw", name: "Hawaiian", nativeName: "ʻŌlelo Hawaiʻi", flag: "🇺🇸", rtl: false },
	{ code: "iw", name: "Hebrew", nativeName: "עברית", flag: "🇮🇱", rtl: true },
	{ code: "hi", name: "Hindi", nativeName: "हिन्दी", flag: "🇮🇳", rtl: false },
	{ code: "hmn", name: "Hmong", nativeName: "Hmoob", flag: "🌐", rtl: false },
	{ code: "hu", name: "Hungarian", nativeName: "Magyar", flag: "🇭🇺", rtl: false },
	{ code: "is", name: "Icelandic", nativeName: "Íslenska", flag: "🇮🇸", rtl: false },
	{ code: "ig", name: "Igbo", nativeName: "Igbo", flag: "🇳🇬", rtl: false },
	{ code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia", flag: "🇮🇩", rtl: false },
	{ code: "ga", name: "Irish", nativeName: "Gaeilge", flag: "🇮🇪", rtl: false },
	{ code: "it", name: "Italian", nativeName: "Italiano", flag: "🇮🇹", rtl: false },
	{ code: "ja", name: "Japanese", nativeName: "日本語", flag: "🇯🇵", rtl: false },
	{ code: "jw", name: "Javanese", nativeName: "Basa Jawa", flag: "🇮🇩", rtl: false },
	{ code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ", flag: "🇮🇳", rtl: false },
	{ code: "kk", name: "Kazakh", nativeName: "Қазақша", flag: "🇰🇿", rtl: false },
	{ code: "km", name: "Khmer", nativeName: "ភាសាខ្មែរ", flag: "🇰🇭", rtl: false },
	{ code: "ko", name: "Korean", nativeName: "한국어", flag: "🇰🇷", rtl: false },
	{ code: "ku", name: "Kurdish (Kurmanji)", nativeName: "Kurdî", flag: "🌐", rtl: true },
	{ code: "ky", name: "Kyrgyz", nativeName: "Кыргызча", flag: "🇰🇬", rtl: false },
	{ code: "lo", name: "Lao", nativeName: "ລາວ", flag: "🇱🇦", rtl: false },
	{ code: "la", name: "Latin", nativeName: "Latina", flag: "🌐", rtl: false },
	{ code: "lv", name: "Latvian", nativeName: "Latviešu", flag: "🇱🇻", rtl: false },
	{ code: "lt", name: "Lithuanian", nativeName: "Lietuvių", flag: "🇱🇹", rtl: false },
	{ code: "lb", name: "Luxembourgish", nativeName: "Lëtzebuergesch", flag: "🇱🇺", rtl: false },
	{ code: "mk", name: "Macedonian", nativeName: "Македонски", flag: "🇲🇰", rtl: false },
	{ code: "mg", name: "Malagasy", nativeName: "Malagasy", flag: "🇲🇬", rtl: false },
	{ code: "ms", name: "Malay", nativeName: "Bahasa Melayu", flag: "🇲🇾", rtl: false },
	{ code: "ml", name: "Malayalam", nativeName: "മലയാളം", flag: "🇮🇳", rtl: false },
	{ code: "mt", name: "Maltese", nativeName: "Malti", flag: "🇲🇹", rtl: false },
	{ code: "mi", name: "Maori", nativeName: "Te Reo Māori", flag: "🇳🇿", rtl: false },
	{ code: "mr", name: "Marathi", nativeName: "मराठी", flag: "🇮🇳", rtl: false },
	{ code: "mn", name: "Mongolian", nativeName: "Монгол", flag: "🇲🇳", rtl: false },
	{ code: "my", name: "Myanmar (Burmese)", nativeName: "မြန်မာဘာသာ", flag: "🇲🇲", rtl: false },
	{ code: "ne", name: "Nepali", nativeName: "नेपाली", flag: "🇳🇵", rtl: false },
	{ code: "no", name: "Norwegian", nativeName: "Norsk", flag: "🇳🇴", rtl: false },
	{ code: "ny", name: "Nyanja (Chichewa)", nativeName: "Chichewa", flag: "🇲🇼", rtl: false },
	{ code: "or", name: "Odia (Oriya)", nativeName: "ଓଡ଼ିଆ", flag: "🇮🇳", rtl: false },
	{ code: "ps", name: "Pashto", nativeName: "پښتو", flag: "🇦🇫", rtl: true },
	{ code: "fa", name: "Persian", nativeName: "فارسی", flag: "🇮🇷", rtl: true },
	{ code: "pl", name: "Polish", nativeName: "Polski", flag: "🇵🇱", rtl: false },
	{ code: "pt", name: "Portuguese", nativeName: "Português", flag: "🇧🇷", rtl: false },
	{ code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ", flag: "🇮🇳", rtl: false },
	{ code: "ro", name: "Romanian", nativeName: "Română", flag: "🇷🇴", rtl: false },
	{ code: "ru", name: "Russian", nativeName: "Русский", flag: "🇷🇺", rtl: false },
	{ code: "sm", name: "Samoan", nativeName: "Gagana Samoa", flag: "🇼🇸", rtl: false },
	{ code: "gd", name: "Scottish Gaelic", nativeName: "Gàidhlig", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", rtl: false },
	{ code: "sr", name: "Serbian", nativeName: "Српски", flag: "🇷🇸", rtl: false },
	{ code: "st", name: "Sesotho", nativeName: "Sesotho", flag: "🇱🇸", rtl: false },
	{ code: "sn", name: "Shona", nativeName: "Shona", flag: "🇿🇼", rtl: false },
	{ code: "sd", name: "Sindhi", nativeName: "سنڌي", flag: "🇵🇰", rtl: true },
	{ code: "si", name: "Sinhala", nativeName: "සිංහල", flag: "🇱🇰", rtl: false },
	{ code: "sk", name: "Slovak", nativeName: "Slovenčina", flag: "🇸🇰", rtl: false },
	{ code: "sl", name: "Slovenian", nativeName: "Slovenščina", flag: "🇸🇮", rtl: false },
	{ code: "so", name: "Somali", nativeName: "Soomaali", flag: "🇸🇴", rtl: false },
	{ code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸", rtl: false },
	{ code: "su", name: "Sundanese", nativeName: "Basa Sunda", flag: "🇮🇩", rtl: false },
	{ code: "sw", name: "Swahili", nativeName: "Kiswahili", flag: "🇰🇪", rtl: false },
	{ code: "sv", name: "Swedish", nativeName: "Svenska", flag: "🇸🇪", rtl: false },
	{ code: "tg", name: "Tajik", nativeName: "Тоҷикӣ", flag: "🇹🇯", rtl: false },
	{ code: "ta", name: "Tamil", nativeName: "தமிழ்", flag: "🇮🇳", rtl: false },
	{ code: "tt", name: "Tatar", nativeName: "Татарча", flag: "🇷🇺", rtl: false },
	{ code: "te", name: "Telugu", nativeName: "తెలుగు", flag: "🇮🇳", rtl: false },
	{ code: "th", name: "Thai", nativeName: "ภาษาไทย", flag: "🇹🇭", rtl: false },
	{ code: "tr", name: "Turkish", nativeName: "Türkçe", flag: "🇹🇷", rtl: false },
	{ code: "tk", name: "Turkmen", nativeName: "Türkmençe", flag: "🇹🇲", rtl: false },
	{ code: "uk", name: "Ukrainian", nativeName: "Українська", flag: "🇺🇦", rtl: false },
	{ code: "ur", name: "Urdu", nativeName: "اردو", flag: "🇵🇰", rtl: true },
	{ code: "ug", name: "Uyghur", nativeName: "ئۇيغۇرچە", flag: "🇨🇳", rtl: true },
	{ code: "uz", name: "Uzbek", nativeName: "O'zbek", flag: "🇺🇿", rtl: false },
	{ code: "vi", name: "Vietnamese", nativeName: "Tiếng Việt", flag: "🇻🇳", rtl: false },
	{ code: "cy", name: "Welsh", nativeName: "Cymraeg", flag: "🏴󠁧󠁢󠁷󠁬󠁳󠁿", rtl: false },
	{ code: "xh", name: "Xhosa", nativeName: "isiXhosa", flag: "🇿🇦", rtl: false },
	{ code: "yi", name: "Yiddish", nativeName: "ייִדיש", flag: "🇮🇱", rtl: true },
	{ code: "yo", name: "Yoruba", nativeName: "Yorùbá", flag: "🇳🇬", rtl: false },
	{ code: "zu", name: "Zulu", nativeName: "isiZulu", flag: "🇿🇦", rtl: false },
];

export const RTL_LANGUAGE_CODES = new Set(LANGUAGES.filter((l) => l.rtl).map((l) => l.code));

export function findLanguage(code: string): LanguageInfo | undefined {
	return LANGUAGES.find((l) => l.code === code);
}

export function getLanguageSubset(codes: string[]): LanguageInfo[] {
	if (!codes.length) return LANGUAGES;
	const set = new Set(codes);
	return LANGUAGES.filter((l) => set.has(l.code));
}
