import { FingerId, KeyboardLayoutDef, LanguageCode, LayerMode, LetterInfo, PhysicalKeyDef } from '../types';

export const KEYBOARD_ROWS: PhysicalKeyDef[][] = [
  // Row 0: Number row
  [
    { code: 'Backquote', finger: 0 },
    { code: 'Digit1', finger: 0 },
    { code: 'Digit2', finger: 1 },
    { code: 'Digit3', finger: 2 },
    { code: 'Digit4', finger: 3 },
    { code: 'Digit5', finger: 3 },
    { code: 'Digit6', finger: 5 },
    { code: 'Digit7', finger: 5 },
    { code: 'Digit8', finger: 6 },
    { code: 'Digit9', finger: 7 },
    { code: 'Digit0', finger: 8 },
    { code: 'Minus', finger: 8 },
    { code: 'Equal', finger: 8 },
    { code: 'Backspace', width: 2, isModifier: true, finger: 8, defaultLabel: '⌫' },
  ],
  // Row 1: Top alpha row
  [
    { code: 'Tab', width: 1.5, isModifier: true, finger: 0, defaultLabel: 'Tab' },
    { code: 'KeyQ', finger: 0 },
    { code: 'KeyW', finger: 1 },
    { code: 'KeyE', finger: 2 },
    { code: 'KeyR', finger: 3 },
    { code: 'KeyT', finger: 3 },
    { code: 'KeyY', finger: 5 },
    { code: 'KeyU', finger: 5 },
    { code: 'KeyI', finger: 6 },
    { code: 'KeyO', finger: 7 },
    { code: 'KeyP', finger: 8 },
    { code: 'BracketLeft', finger: 8 },
    { code: 'BracketRight', finger: 8 },
    { code: 'Backslash', width: 1.5, finger: 8 },
  ],
  // Row 2: Home row
  [
    { code: 'CapsLock', width: 1.75, isModifier: true, finger: 0, defaultLabel: 'Caps' },
    { code: 'KeyA', finger: 0 },
    { code: 'KeyS', finger: 1 },
    { code: 'KeyD', finger: 2 },
    { code: 'KeyF', finger: 3 },
    { code: 'KeyG', finger: 3 },
    { code: 'KeyH', finger: 5 },
    { code: 'KeyJ', finger: 5 },
    { code: 'KeyK', finger: 6 },
    { code: 'KeyL', finger: 7 },
    { code: 'Semicolon', finger: 8 },
    { code: 'Quote', finger: 8 },
    { code: 'Enter', width: 2.25, isModifier: true, finger: 8, defaultLabel: 'Enter' },
  ],
  // Row 3: Bottom alpha row
  [
    { code: 'ShiftLeft', width: 2.25, isModifier: true, finger: 0, defaultLabel: 'Shift' },
    { code: 'KeyZ', finger: 0 },
    { code: 'KeyX', finger: 1 },
    { code: 'KeyC', finger: 2 },
    { code: 'KeyV', finger: 3 },
    { code: 'KeyB', finger: 3 },
    { code: 'KeyN', finger: 5 },
    { code: 'KeyM', finger: 5 },
    { code: 'Comma', finger: 6 },
    { code: 'Period', finger: 7 },
    { code: 'Slash', finger: 8 },
    { code: 'ShiftRight', width: 2.75, isModifier: true, finger: 8, defaultLabel: 'Shift' },
  ],
  // Row 4: Modifier & space row
  [
    { code: 'ControlLeft', width: 1.25, isModifier: true, finger: 0, defaultLabel: 'Ctrl' },
    { code: 'MetaLeft', width: 1.25, isModifier: true, finger: 4, defaultLabel: 'Win' },
    { code: 'AltLeft', width: 1.25, isModifier: true, finger: 4, defaultLabel: 'Alt' },
    { code: 'Space', width: 6.25, isModifier: false, finger: 4, defaultLabel: 'Space' },
    { code: 'AltRight', width: 1.25, isModifier: true, finger: 4, defaultLabel: 'AltGr' },
    { code: 'MetaRight', width: 1.25, isModifier: true, finger: 4, defaultLabel: 'Win' },
    { code: 'ControlRight', width: 1.5, isModifier: true, finger: 8, defaultLabel: 'Ctrl' },
  ],
];

export const FINGER_ZONE_COLORS: Record<FingerId, { border: string; tint: string; name: { ku: string; bad: string; kmr: string; ar: string; en: string } }> = {
  0: { border: '#e06c75', tint: 'rgba(224, 108, 117, 0.14)', name: { ku: 'پەنجەی بچووکی چەپ', bad: 'تلییا بچووک یا چەپێ', kmr: 'Tiliya biçûk a çepê', ar: 'خنصر يسار', en: 'Left Pinky' } },
  1: { border: '#e5a03e', tint: 'rgba(229, 160, 62, 0.14)', name: { ku: 'پەنجەی ئەنگوستیلەی چەپ', bad: 'تلییا گوستیلێ یا چەپێ', kmr: 'Tiliya gustîlê ya çepê', ar: 'بنصر يسار', en: 'Left Ring' } },
  2: { border: '#2fbf71', tint: 'rgba(47, 191, 113, 0.14)', name: { ku: 'پەنجەی ناوەڕاستی چەپ', bad: 'تلییا ناڤین یا چەپێ', kmr: 'Tiliya navîn a çepê', ar: 'وسطى يسار', en: 'Left Middle' } },
  3: { border: '#4da3ff', tint: 'rgba(77, 163, 255, 0.15)', name: { ku: 'پەنجەی دۆشاومژەی چەپ', bad: 'تلییا شەھدەتێ یا چەپێ', kmr: 'Tiliya şehdetê ya çepê', ar: 'سبابة يسار', en: 'Left Index' } },
  4: { border: '#a389f4', tint: 'rgba(163, 137, 244, 0.14)', name: { ku: 'پەنجە گەورە (بۆشایی)', bad: 'تلییا مەزن (ڤالاهی)', kmr: 'Tiliya mezin (Valahî)', ar: 'الإبهام (المسافة)', en: 'Thumb (Space)' } },
  5: { border: '#38bdf8', tint: 'rgba(56, 189, 248, 0.15)', name: { ku: 'پەنجەی دۆشاومژەی ڕاست', bad: 'تلییا شەھدەتێ یا ڕاستێ', kmr: 'Tiliya şehdetê ya rastê', ar: 'سبابة يمين', en: 'Right Index' } },
  6: { border: '#2fbf71', tint: 'rgba(47, 191, 113, 0.14)', name: { ku: 'پەنجەی ناوەڕاستی ڕاست', bad: 'تلییا ناڤین یا ڕاستێ', kmr: 'Tiliya navîn a rastê', ar: 'وسطى يمين', en: 'Right Middle' } },
  7: { border: '#e5a03e', tint: 'rgba(229, 160, 62, 0.14)', name: { ku: 'پەنجەی ئەنگوستیلەی ڕاست', bad: 'تلییا گوستیلێ یا ڕاستێ', kmr: 'Tiliya gustîlê ya rastê', ar: 'بنصر يمين', en: 'Right Ring' } },
  8: { border: '#e06c75', tint: 'rgba(224, 108, 117, 0.14)', name: { ku: 'پەنجەی بچووکی ڕاست', bad: 'تلییا بچووک یا ڕاستێ', kmr: 'Tiliya biçûk a rastê', ar: 'خنصر يمين', en: 'Right Pinky' } },
};

// Standard Windows Central Kurdish (Sorani Unicode / KBDKURD 00000492)
export const KURDISH_WINDOWS_LAYOUT: KeyboardLayoutDef = {
  id: 'ku-win',
  language: 'ku',
  direction: 'rtl',
  name: {
    ku: 'کوردی ناوەڕاست (ویندۆز یۆنیکۆد)',
    bad: 'کوردی سۆرانی (ویندۆز یۆنیکۆد)',
    kmr: 'Kurdî Soranî (Windows Unicode)',
    ar: 'كردي سوراني (ويندوز يونيكود)',
    en: 'Central Kurdish (Windows Unicode)',
  },
  description: {
    ku: 'تەختەکلیلی فەرمی ویندۆز و گرووپی کوردی ئای تی',
    bad: 'تەختەکلیلێ فەرمی یێ ویندۆز بۆ سۆرانی',
    kmr: 'Klavyeya fermî ya Windowsê ji bo Soranî',
    ar: 'التخطيط الرسمي في ويندوز ومجموعة كورد آي تي',
    en: 'Official Microsoft Windows & Kurd IT Group standard layout',
  },
  keys: {
    Backquote: { base: '`', shift: '~', altGr: '\u200c' },
    Digit1: { base: '١', shift: '!', altGr: '1' },
    Digit2: { base: '٢', shift: '@', altGr: '2' },
    Digit3: { base: '٣', shift: '#', altGr: '3' },
    Digit4: { base: '٤', shift: '$', altGr: '4' },
    Digit5: { base: '٥', shift: '٪', altGr: '5' },
    Digit6: { base: '٦', shift: '^', altGr: '6' },
    Digit7: { base: '٧', shift: '&', altGr: '7' },
    Digit8: { base: '٨', shift: '*', altGr: '8' },
    Digit9: { base: '٩', shift: ')', altGr: '9' },
    Digit0: { base: '٠', shift: '(', altGr: '0' },
    Minus: { base: '-', shift: '_', altGr: 'ـ' },
    Equal: { base: '=', shift: '+', altGr: '×' },

    KeyQ: { base: 'ق', shift: '`', altGr: 'ء' },
    KeyW: { base: 'و', shift: 'وو', altGr: 'ؤ' },
    KeyE: { base: 'ە', shift: 'ي', altGr: 'ئ' },
    KeyR: { base: 'ر', shift: 'ڕ', altGr: '®' },
    KeyT: { base: 'ت', shift: 'ط', altGr: 'ة' },
    KeyY: { base: 'ی', shift: 'ێ', altGr: 'ى' },
    KeyU: { base: 'ئ', shift: 'ء', altGr: 'ؤ' },
    KeyI: { base: 'ح', shift: 'ع', altGr: 'إ' },
    KeyO: { base: 'ۆ', shift: 'ؤ', altGr: 'أ' },
    KeyP: { base: 'پ', shift: 'ث', altGr: 'پ' },
    BracketLeft: { base: ']', shift: '}', altGr: '«' },
    BracketRight: { base: '[', shift: '{', altGr: '»' },
    Backslash: { base: '\\', shift: '|', altGr: '÷' },

    KeyA: { base: 'ا', shift: 'آ', altGr: 'أ' },
    KeyS: { base: 'س', shift: 'ش', altGr: 'ص' },
    KeyD: { base: 'د', shift: 'ذ', altGr: 'ض' },
    KeyF: { base: 'ف', shift: 'إ', altGr: 'ف' },
    KeyG: { base: 'گ', shift: 'غ', altGr: 'غ' },
    KeyH: { base: 'ه', shift: '\u200c', altGr: 'ھ' },
    KeyJ: { base: 'ژ', shift: 'أ', altGr: 'ژ' },
    KeyK: { base: 'ک', shift: 'ك', altGr: 'ك' },
    KeyL: { base: 'ل', shift: 'ڵ', altGr: 'ڵ' },
    Semicolon: { base: '؛', shift: ':', altGr: ';' },
    Quote: { base: "'", shift: '"', altGr: "'" },

    KeyZ: { base: 'ز', shift: 'ض', altGr: 'ذ' },
    KeyX: { base: 'خ', shift: 'ص', altGr: 'چ' },
    KeyC: { base: 'ج', shift: 'چ', altGr: '©' },
    KeyV: { base: 'ڤ', shift: 'ظ', altGr: 'ڤ' },
    KeyB: { base: 'ب', shift: 'ى', altGr: 'پ' },
    KeyN: { base: 'ن', shift: 'ة', altGr: '\u200c' },
    KeyM: { base: 'م', shift: 'ـ', altGr: 'ـ' },
    Comma: { base: '،', shift: '>', altGr: ',' },
    Period: { base: '.', shift: '<', altGr: '۔' },
    Slash: { base: '/', shift: '؟', altGr: '/' },
    Space: { base: ' ', shift: ' ', altGr: '\u200c' },
  },
};

// Arabic-style Central Kurdish layout (maps Kurdish extras directly over Arabic 101 positions)
export const KURDISH_ARABIC_STYLE_LAYOUT: KeyboardLayoutDef = {
  id: 'ku-ar',
  language: 'ku',
  direction: 'rtl',
  name: {
    ku: 'کوردی بە شێوازی عەرەبی',
    bad: 'کوردی ب شێوێ عەرەبی',
    kmr: 'Kurdî Soranî (Şêwaza Erebî)',
    ar: 'كردي بنمط لوحة العربية',
    en: 'Kurdish (Arabic-Style)',
  },
  description: {
    ku: 'گونجاو بۆ ئەو کەسانەی لە تەختەکلیلی عەرەبی ڕاهاتوون',
    bad: 'گونجایە بۆ ئەو کەسێن لسەر تەختەکلیلێ عەرەبی ڕاھاتین',
    kmr: 'Ji bo kesên ku bi klavyeya erebî hîn bûne',
    ar: 'مناسب لمن اعتادوا على لوحة المفاتيح العربية ١٠١',
    en: 'Familiar Arabic 101 placement with Sorani letters on Shift & extra keys',
  },
  keys: {
    Backquote: { base: 'ژ', shift: 'پ', altGr: '‌' },
    Digit1: { base: '1', shift: '!', altGr: '١' },
    Digit2: { base: '2', shift: '@', altGr: '٢' },
    Digit3: { base: '3', shift: '#', altGr: '٣' },
    Digit4: { base: '4', shift: '$', altGr: '٤' },
    Digit5: { base: '5', shift: '%', altGr: '٥' },
    Digit6: { base: '6', shift: '^', altGr: '٦' },
    Digit7: { base: '7', shift: '&', altGr: '٧' },
    Digit8: { base: '8', shift: '*', altGr: '٨' },
    Digit9: { base: '9', shift: ')', altGr: '٩' },
    Digit0: { base: '0', shift: '(', altGr: '٠' },
    Minus: { base: '-', shift: '_', altGr: 'ـ' },
    Equal: { base: '=', shift: '+', altGr: '×' },

    KeyQ: { base: 'چ', shift: 'ض', altGr: 'ض' },
    KeyW: { base: 'ص', shift: 'ڤ', altGr: 'ڤ' },
    KeyE: { base: 'ێ', shift: 'ث', altGr: 'ث' },
    KeyR: { base: 'ق', shift: 'ۆ', altGr: 'ۆ' },
    KeyT: { base: 'ف', shift: 'ڵ', altGr: 'ڵ' },
    KeyY: { base: 'غ', shift: 'إ', altGr: 'إ' },
    KeyU: { base: 'ع', shift: 'ئ', altGr: 'ئ' },
    KeyI: { base: 'ه', shift: 'ھ', altGr: 'ھ' },
    KeyO: { base: 'خ', shift: '×', altGr: '×' },
    KeyP: { base: 'ح', shift: '؛', altGr: '؛' },
    BracketLeft: { base: 'ج', shift: 'چ', altGr: '«' },
    BracketRight: { base: 'د', shift: 'ڕ', altGr: '»' },
    Backslash: { base: 'پ', shift: 'گ', altGr: 'گ' },

    KeyA: { base: 'ش', shift: 'ژ', altGr: 'ژ' },
    KeyS: { base: 'س', shift: 'ص', altGr: 'ص' },
    KeyD: { base: 'ی', shift: 'ێ', altGr: 'ي' },
    KeyF: { base: 'ب', shift: 'پ', altGr: 'پ' },
    KeyG: { base: 'ل', shift: 'ڵ', altGr: 'ڵ' },
    KeyH: { base: 'ا', shift: 'أ', altGr: 'آ' },
    KeyJ: { base: 'ت', shift: 'ـ', altGr: 'ـ' },
    KeyK: { base: 'ن', shift: '،', altGr: '،' },
    KeyL: { base: 'م', shift: '/', altGr: '/' },
    Semicolon: { base: 'ک', shift: 'گ', altGr: 'ك' },
    Quote: { base: 'ە', shift: '"', altGr: "'" },

    KeyZ: { base: 'ئ', shift: 'ء', altGr: 'ء' },
    KeyX: { base: 'ۆ', shift: 'ؤ', altGr: 'ؤ' },
    KeyC: { base: 'ڤ', shift: '}', altGr: '{' },
    KeyV: { base: 'ر', shift: 'ڕ', altGr: 'ڕ' },
    KeyB: { base: 'گ', shift: 'لا', altGr: 'لأ' },
    KeyN: { base: 'ە', shift: 'آ', altGr: 'آ' },
    KeyM: { base: 'و', shift: 'ۆ', altGr: 'ۆ' },
    Comma: { base: '،', shift: '>', altGr: ',' },
    Period: { base: 'ز', shift: '.', altGr: '۔' },
    Slash: { base: 'ظ', shift: '؟', altGr: '/' },
    Space: { base: ' ', shift: ' ', altGr: '‌' },
  },
};

// Standard Arabic 101 layout
export const ARABIC_101_LAYOUT: KeyboardLayoutDef = {
  id: 'ar-101',
  language: 'ar',
  direction: 'rtl',
  name: {
    ku: 'عەرەبی ستاندارد (١٠١)',
    bad: 'عەرەبی ستاندارد (١٠١)',
    kmr: 'Erebî Standard (101)',
    ar: 'العربية القياسية (١٠١)',
    en: 'Arabic Standard (101)',
  },
  description: {
    ku: 'تەختەکلیلی فەرمی عەرەبی ١٠١ بە تەواوی حەرەکە و نیشانەکان',
    bad: 'تەختەکلیلێ فەرمی یێ عەرەبی ١٠١ ب ھەمی نیشانانڤە',
    kmr: 'Klavyeya fermî ya erebî 101 bi hemî nîşanan',
    ar: 'لوحة المفاتيح العربية ١٠١ الكاملة مع التشكيل والهمزات',
    en: 'Official standard Arabic 101 layout with diacritics & hamza forms',
  },
  keys: {
    Backquote: { base: 'ذ', shift: 'ّ', altGr: '`' },
    Digit1: { base: '1', shift: '!', altGr: '١' },
    Digit2: { base: '2', shift: '@', altGr: '٢' },
    Digit3: { base: '3', shift: '#', altGr: '٣' },
    Digit4: { base: '4', shift: '$', altGr: '٤' },
    Digit5: { base: '5', shift: '%', altGr: '٥' },
    Digit6: { base: '6', shift: '^', altGr: '٦' },
    Digit7: { base: '7', shift: '&', altGr: '٧' },
    Digit8: { base: '8', shift: '*', altGr: '٨' },
    Digit9: { base: '9', shift: ')', altGr: '٩' },
    Digit0: { base: '0', shift: '(', altGr: '٠' },
    Minus: { base: '-', shift: '_', altGr: 'ـ' },
    Equal: { base: '=', shift: '+', altGr: '×' },

    KeyQ: { base: 'ض', shift: 'َ', altGr: 'َ' },
    KeyW: { base: 'ص', shift: 'ً', altGr: 'ً' },
    KeyE: { base: 'ث', shift: 'ُ', altGr: 'ُ' },
    KeyR: { base: 'ق', shift: 'ٌ', altGr: 'ٌ' },
    KeyT: { base: 'ف', shift: 'لإ', altGr: ' لإ' },
    KeyY: { base: 'غ', shift: 'إ', altGr: 'إ' },
    KeyU: { base: 'ع', shift: '`', altGr: '`' },
    KeyI: { base: 'ه', shift: '÷', altGr: '÷' },
    KeyO: { base: 'خ', shift: '×', altGr: '×' },
    KeyP: { base: 'ح', shift: '؛', altGr: '؛' },
    BracketLeft: { base: 'ج', shift: '<', altGr: '«' },
    BracketRight: { base: 'د', shift: '>', altGr: '»' },
    Backslash: { base: '\\', shift: '|', altGr: '|' },

    KeyA: { base: 'ش', shift: 'ِ', altGr: 'ِ' },
    KeyS: { base: 'س', shift: 'ٍ', altGr: 'ٍ' },
    KeyD: { base: 'ي', shift: ']', altGr: 'ي' },
    KeyF: { base: 'ب', shift: '[', altGr: 'ب' },
    KeyG: { base: 'ل', shift: 'لأ', altGr: 'لأ' },
    KeyH: { base: 'ا', shift: 'أ', altGr: 'أ' },
    KeyJ: { base: 'ت', shift: 'ـ', altGr: 'ـ' },
    KeyK: { base: 'ن', shift: '،', altGr: '،' },
    KeyL: { base: 'م', shift: '/', altGr: '/' },
    Semicolon: { base: 'ك', shift: ':', altGr: ':' },
    Quote: { base: 'ط', shift: '"', altGr: '"' },

    KeyZ: { base: 'ئ', shift: '~', altGr: '~' },
    KeyX: { base: 'ء', shift: 'ْ', altGr: 'ْ' },
    KeyC: { base: 'ؤ', shift: '}', altGr: '}' },
    KeyV: { base: 'ر', shift: '{', altGr: '{' },
    KeyB: { base: 'لا', shift: 'لآ', altGr: 'لآ' },
    KeyN: { base: 'ى', shift: 'آ', altGr: 'آ' },
    KeyM: { base: 'ة', shift: "'", altGr: "'" },
    Comma: { base: 'و', shift: ',', altGr: ',' },
    Period: { base: 'ز', shift: '.', altGr: '.' },
    Slash: { base: 'ظ', shift: '؟', altGr: '؟' },
    Space: { base: ' ', shift: ' ', altGr: ' ' },
  },
};

// Standard US English QWERTY
export const ENGLISH_QWERTY_LAYOUT: KeyboardLayoutDef = {
  id: 'en-qwerty',
  language: 'en',
  direction: 'ltr',
  name: {
    ku: 'ئینگلیزی QWERTY',
    bad: 'ئینگلیزی QWERTY',
    kmr: 'Îngilîzî (US QWERTY)',
    ar: 'إنجليزي QWERTY',
    en: 'English (US QWERTY)',
  },
  description: {
    ku: 'تەختەکلیلی ئەمریکی QWERTY بۆ نووسینی ئینگلیزی',
    bad: 'تەختەکلیلێ ئەمریکی QWERTY بۆ نڤیسینا ئینگلیزی',
    kmr: 'Klavyeya standard a Amerîkî QWERTY',
    ar: 'لوحة المفاتيح الأمريكية القياسية QWERTY',
    en: 'Standard US ANSI QWERTY keyboard layout',
  },
  keys: {
    Backquote: { base: '`', shift: '~' },
    Digit1: { base: '1', shift: '!' },
    Digit2: { base: '2', shift: '@' },
    Digit3: { base: '3', shift: '#' },
    Digit4: { base: '4', shift: '$' },
    Digit5: { base: '5', shift: '%' },
    Digit6: { base: '6', shift: '^' },
    Digit7: { base: '7', shift: '&' },
    Digit8: { base: '8', shift: '*' },
    Digit9: { base: '9', shift: '(' },
    Digit0: { base: '0', shift: ')' },
    Minus: { base: '-', shift: '_' },
    Equal: { base: '=', shift: '+' },

    KeyQ: { base: 'q', shift: 'Q' },
    KeyW: { base: 'w', shift: 'W' },
    KeyE: { base: 'e', shift: 'E' },
    KeyR: { base: 'r', shift: 'R' },
    KeyT: { base: 't', shift: 'T' },
    KeyY: { base: 'y', shift: 'Y' },
    KeyU: { base: 'u', shift: 'U' },
    KeyI: { base: 'i', shift: 'I' },
    KeyO: { base: 'o', shift: 'O' },
    KeyP: { base: 'p', shift: 'P' },
    BracketLeft: { base: '[', shift: '{' },
    BracketRight: { base: ']', shift: '}' },
    Backslash: { base: '\\', shift: '|' },

    KeyA: { base: 'a', shift: 'A' },
    KeyS: { base: 's', shift: 'S' },
    KeyD: { base: 'd', shift: 'D' },
    KeyF: { base: 'f', shift: 'F' },
    KeyG: { base: 'g', shift: 'G' },
    KeyH: { base: 'h', shift: 'H' },
    KeyJ: { base: 'j', shift: 'J' },
    KeyK: { base: 'k', shift: 'K' },
    KeyL: { base: 'l', shift: 'L' },
    Semicolon: { base: ';', shift: ':' },
    Quote: { base: "'", shift: '"' },

    KeyZ: { base: 'z', shift: 'Z' },
    KeyX: { base: 'x', shift: 'X' },
    KeyC: { base: 'c', shift: 'C' },
    KeyV: { base: 'v', shift: 'V' },
    KeyB: { base: 'b', shift: 'B' },
    KeyN: { base: 'n', shift: 'N' },
    KeyM: { base: 'm', shift: 'M' },
    Comma: { base: ',', shift: '<' },
    Period: { base: '.', shift: '>' },
    Slash: { base: '/', shift: '?' },
    Space: { base: ' ', shift: ' ' },
  },
};

// Kurdish Kurmanji (Hawar Latin alphabet: ç ê î ş û on direct keys + AltGr)
export const KURDISH_KURMANJI_LAYOUT: KeyboardLayoutDef = {
  id: 'kmr-hawar',
  language: 'kmr',
  direction: 'ltr',
  name: {
    ku: 'کوردی کورمانجی (هاوار لاتینی)',
    bad: 'کوردی کورمانجی (هاوار لاتینی)',
    kmr: 'Kurmancî (Alfabeya Hawar)',
    ar: 'كردي كرمانجي (أبجدية هاوار اللاتينية)',
    en: 'Kurdish Kurmanji (Hawar Latin)',
  },
  description: {
    ku: 'تەختەکلیلی لاتینی کورمانجی بە پیتە تایبەتەکانی ç, ê, î, ş, û',
    bad: 'تەختەکلیلێ لاتینی یێ کورمانجی ب پیتێن ç, ê, î, ş, û',
    kmr: 'Klavyeya standard a Kurmancî bi tîpên ç, ê, î, ş, û',
    ar: 'تخطيط لاتيني للغة الكرمانجية مع الأحرف الخاصة ç, ê, î, ş, û',
    en: 'Standard Kurmanji Hawar QWERTY layout with direct ç, ê, î, ş, û keys',
  },
  keys: {
    Backquote: { base: '`', shift: '~', altGr: '€' },
    Digit1: { base: '1', shift: '!' },
    Digit2: { base: '2', shift: '@', altGr: '«' },
    Digit3: { base: '3', shift: '#', altGr: '»' },
    Digit4: { base: '4', shift: '$', altGr: '$' },
    Digit5: { base: '5', shift: '%' },
    Digit6: { base: '6', shift: '^' },
    Digit7: { base: '7', shift: '&' },
    Digit8: { base: '8', shift: '*' },
    Digit9: { base: '9', shift: '(' },
    Digit0: { base: '0', shift: ')' },
    Minus: { base: '-', shift: '_' },
    Equal: { base: '=', shift: '+' },

    KeyQ: { base: 'q', shift: 'Q' },
    KeyW: { base: 'w', shift: 'W' },
    KeyE: { base: 'e', shift: 'E', altGr: 'ê' },
    KeyR: { base: 'r', shift: 'R' },
    KeyT: { base: 't', shift: 'T' },
    KeyY: { base: 'y', shift: 'Y' },
    KeyU: { base: 'u', shift: 'U', altGr: 'û' },
    KeyI: { base: 'i', shift: 'I', altGr: 'î' },
    KeyO: { base: 'o', shift: 'O' },
    KeyP: { base: 'p', shift: 'P' },
    BracketLeft: { base: 'ê', shift: 'Ê', altGr: '[' },
    BracketRight: { base: 'î', shift: 'Î', altGr: ']' },
    Backslash: { base: 'ç', shift: 'Ç', altGr: '\\' },

    KeyA: { base: 'a', shift: 'A' },
    KeyS: { base: 's', shift: 'S', altGr: 'ş' },
    KeyD: { base: 'd', shift: 'D' },
    KeyF: { base: 'f', shift: 'F' },
    KeyG: { base: 'g', shift: 'G' },
    KeyH: { base: 'h', shift: 'H' },
    KeyJ: { base: 'j', shift: 'J' },
    KeyK: { base: 'k', shift: 'K' },
    KeyL: { base: 'l', shift: 'L' },
    Semicolon: { base: 'ş', shift: 'Ş', altGr: ';' },
    Quote: { base: 'û', shift: 'Û', altGr: "'" },

    KeyZ: { base: 'z', shift: 'Z' },
    KeyX: { base: 'x', shift: 'X' },
    KeyC: { base: 'c', shift: 'C', altGr: 'ç' },
    KeyV: { base: 'v', shift: 'V' },
    KeyB: { base: 'b', shift: 'B' },
    KeyN: { base: 'n', shift: 'N' },
    KeyM: { base: 'm', shift: 'M' },
    Comma: { base: ',', shift: ';' },
    Period: { base: '.', shift: ':' },
    Slash: { base: '/', shift: '?' },
    Space: { base: ' ', shift: ' ' },
  },
};

// Kurdish Badini (Arabic-Kurdish Unicode script using standard Windows Kurdish positions)
export const KURDISH_BADINI_LAYOUT: KeyboardLayoutDef = {
  id: 'bad-win',
  language: 'bad',
  direction: 'rtl',
  name: {
    ku: 'کوردی بادینی (ویندۆز یۆنیکۆد)',
    bad: 'کوردی بادینی (ویندۆز یۆنیکۆد)',
    kmr: 'Kurdî Badînî (Tîpên Erebî-Kurdî)',
    ar: 'كردي باديني (يونيكود)',
    en: 'Kurdish Badini (Unicode)',
  },
  description: {
    ku: 'تەختەکلیلی ستانداردی یۆنیکۆد بۆ شێوەزاری بادینی بێ جیاوازی',
    bad: 'تەختەکلیلێ ستاندارد یێ یۆنیکۆد بۆ نڤیسینا بادینی',
    kmr: 'Klavyeya standard a Unicode ji bo nivîsandina Badînî',
    ar: 'التخطيط القياسي يونيكود للكتابة باللهجة البادينية',
    en: 'Standard Kurdish Unicode layout tailored for Badini typing & lessons',
  },
  keys: KURDISH_WINDOWS_LAYOUT.keys,
};

export const BUILT_IN_LAYOUTS: KeyboardLayoutDef[] = [
  KURDISH_WINDOWS_LAYOUT,
  KURDISH_ARABIC_STYLE_LAYOUT,
  KURDISH_BADINI_LAYOUT,
  KURDISH_KURMANJI_LAYOUT,
  ARABIC_101_LAYOUT,
  ENGLISH_QWERTY_LAYOUT,
];

export function getAllLayouts(customLayouts: KeyboardLayoutDef[]): KeyboardLayoutDef[] {
  return [...BUILT_IN_LAYOUTS, ...customLayouts];
}

export function getLayoutById(id: string, customLayouts: KeyboardLayoutDef[]): KeyboardLayoutDef {
  return getAllLayouts(customLayouts).find((l) => l.id === id) ?? KURDISH_WINDOWS_LAYOUT;
}

export function getDefaultLayoutForLanguage(lang: LanguageCode): string {
  if (lang === 'ku') return 'ku-win';
  if (lang === 'bad') return 'bad-win';
  if (lang === 'kmr') return 'kmr-hawar';
  if (lang === 'ar') return 'ar-101';
  return 'en-qwerty';
}

export function getKeyOutput(
  layout: KeyboardLayoutDef,
  code: string,
  shift: boolean,
  altGr: boolean
): string | null {
  const mapping = layout.keys[code];
  if (!mapping) return null;
  if (altGr && mapping.altGr !== undefined) return mapping.altGr;
  if (shift && mapping.shift !== undefined) return mapping.shift;
  return mapping.base;
}

export interface KeyHint {
  code: string;
  layer: LayerMode;
  finger: FingerId;
}

const CODE_TO_FINGER: Record<string, FingerId> = {};
for (const row of KEYBOARD_ROWS) {
  for (const key of row) {
    CODE_TO_FINGER[key.code] = key.finger;
  }
}

export function getFingerForCode(code: string): FingerId {
  return CODE_TO_FINGER[code] ?? 4;
}

export function findKeyForChar(layout: KeyboardLayoutDef, targetChar: string): KeyHint | null {
  if (!targetChar) return null;
  if (targetChar === ' ') {
    return { code: 'Space', layer: 'base', finger: 4 };
  }
  if (targetChar === '\n') {
    return { code: 'Enter', layer: 'base', finger: 8 };
  }

  // First check base layer for lowest effort match
  for (const [code, map] of Object.entries(layout.keys)) {
    if (map.base === targetChar) {
      return { code, layer: 'base', finger: getFingerForCode(code) };
    }
  }
  // Then Shift layer
  for (const [code, map] of Object.entries(layout.keys)) {
    if (map.shift === targetChar) {
      return { code, layer: 'shift', finger: getFingerForCode(code) };
    }
  }
  // Then AltGr layer
  for (const [code, map] of Object.entries(layout.keys)) {
    if (map.altGr === targetChar) {
      return { code, layer: 'altGr', finger: getFingerForCode(code) };
    }
  }

  // Special tolerance for Kurdish/Arabic Yeh variants
  if (targetChar === 'ی' || targetChar === 'ي') {
    const alt = targetChar === 'ی' ? 'ي' : 'ی';
    for (const [code, map] of Object.entries(layout.keys)) {
      if (map.base === alt) return { code, layer: 'base', finger: getFingerForCode(code) };
    }
  }
  if (targetChar === 'ک' || targetChar === 'ك') {
    const alt = targetChar === 'ک' ? 'ك' : 'ک';
    for (const [code, map] of Object.entries(layout.keys)) {
      if (map.base === alt) return { code, layer: 'base', finger: getFingerForCode(code) };
    }
  }
  return null;
}

// Phonetic & name reference for Central Kurdish, Badini & Kurmanji special/common letters
export const LETTER_INFO_MAP: Record<string, LetterInfo> = {
  'ە': { char: 'ە', name: { ku: 'ئە (بزوێن)', bad: 'ئە (دەنگدار)', kmr: 'E (dengdêra kurt)', ar: 'أه (حركة كردية)', en: 'Ae (Short vowel e)' }, phonetic: 'e / æ', note: { ku: 'بزوێنێکی سەرەکی کوردی', bad: 'دەنگدارەکا سەرەکی یا کوردی', kmr: 'Wek tîpa E di Kurmancî de', ar: 'حركة رئيسية في الكردية', en: 'Core Kurdish vowel, distinct from ه' } },
  'ێ': { char: 'ێ', name: { ku: 'ئێ (بزوێن)', bad: 'ئێ (دەنگدار)', kmr: 'Ê (dengdêra dirêj)', ar: 'إي مائلة', en: 'Ê (Long e)' }, phonetic: 'ê / eː', note: { ku: 'وەک وشەی «سێو» و «ئێستا»', bad: 'وەکی پەیڤا «سێڤ» و «ئێڤار»', kmr: 'Wek peyva "sêv" û "êvar"', ar: 'كما في كلمة سێو (تفاح)', en: 'Sounds like "e" in "bed" lengthened' } },
  'ۆ': { char: 'ۆ', name: { ku: 'ئۆ (بزوێن)', bad: 'ئۆ (دەنگدار)', kmr: 'O (dengdêr)', ar: 'أو مفخمة', en: 'O (Rounded o)' }, phonetic: 'o', note: { ku: 'وەک وشەی «ڕۆژ» و «کوردۆ»', bad: 'وەکی پەیڤا «ڕۆژ» و «خۆش»', kmr: 'Wek peyva "roj"', ar: 'كما في كلمة ڕۆژ (يوم)', en: 'Clear rounded "o" as in "go"' } },
  'ڵ': { char: 'ڵ', name: { ku: 'لامی قەڵەو', bad: 'لاما قەڵەو', kmr: 'L ya giran', ar: 'لام مفخمة', en: 'Ll (Heavy L)' }, phonetic: 'ɫ', note: { ku: 'وەک وشەی «گوڵ» و «دڵ»', bad: 'وەکی پەیڤا «گوڵ» و «دڵ»', kmr: 'Wek peyva "gul" û "dil"', ar: 'كما في گوڵ (وردة) و دڵ (قلب)', en: 'Dark velarized L, distinct from ل' } },
  'ڕ': { char: 'ڕ', name: { ku: 'ڕای قەڵەو', bad: 'ڕایا قەڵەو', kmr: 'R ya giran (rr)', ar: 'راء مشددة', en: 'Rr (Rolled R)' }, phonetic: 'r (trill)', note: { ku: 'وەک وشەی «ڕۆژ» و «بەڕێز»', bad: 'وەکی پەیڤا «ڕۆژ» و «ڕێک»', kmr: 'R ya şidandî wek "roj"', ar: 'كما في ڕۆژ (يوم)', en: 'Strong rolled R, distinct from ر' } },
  'ڤ': { char: 'ڤ', name: { ku: 'ڤێ', bad: 'ڤێ', kmr: 'V', ar: 'فاء مثلثة (V)', en: 'Ve (V sound)' }, phonetic: 'v', note: { ku: 'وەک وشەی «ئەڤین» و «هاڤین»', bad: 'وەکی پەیڤا «ئەڤین» و «هاڤین»', kmr: 'Wek peyva "evîn" û "havîn"', ar: 'تنطق مثل حرف V الإنجليزي', en: 'Voiced labiodental V' } },
  'ژ': { char: 'ژ', name: { ku: 'ژێ', bad: 'ژێ', kmr: 'J (Kurmanji)', ar: 'زاي مثلثة (Zh)', en: 'Zhe (Zh sound)' }, phonetic: 'ʒ', note: { ku: 'وەک وشەی «ژیان» و «ژوور»', bad: 'وەکی پەیڤا «ژیان» و «ژوور»', kmr: 'Wek peyva "jiyan"', ar: 'مثل حرف s في measure', en: 'Like "s" in "measure"' } },
  'چ': { char: 'چ', name: { ku: 'چێ', bad: 'چێ', kmr: 'Ç', ar: 'تشاي (Ch)', en: 'Che (Ch sound)' }, phonetic: 'tʃ', note: { ku: 'وەک وشەی «چاو» و «چیا»', bad: 'وەکی پەیڤا «چاڤ» و «چیا»', kmr: 'Wek peyva "çav" û "çiya"', ar: 'تنطق مثل Ch في chair', en: 'Like "ch" in "chair"' } },
  'گ': { char: 'گ', name: { ku: 'گاف', bad: 'گاف', kmr: 'G', ar: 'كاف فارسية (G)', en: 'Gaf (Hard G)' }, phonetic: 'ɡ', note: { ku: 'وەک وشەی «گوڵ» و «گەرم»', bad: 'وەکی پەیڤا «گوڵ» و «گەرم»', kmr: 'Wek peyva "gul" û "germ"', ar: 'مثل حرف G في go', en: 'Hard G as in "garden"' } },
  'پ': { char: 'پ', name: { ku: 'پێ', bad: 'پێ', kmr: 'P', ar: 'باء مثلثة (P)', en: 'Pe (P sound)' }, phonetic: 'p', note: { ku: 'وەک وشەی «پێنوس» و «پاک»', bad: 'وەکی پەیڤا «پێنوس» و «پاقژ»', kmr: 'Wek peyva "pênûs"', ar: 'مثل حرف P في pen', en: 'Voiceless bilabial P' } },
  'ق': { char: 'ق', name: { ku: 'قاف', bad: 'قاف', kmr: 'Q', ar: 'قاف', en: 'Qaf' }, phonetic: 'q', note: { ku: 'وەک وشەی «قەڵەم»', bad: 'وەکی پەیڤا «قەڵەم»', kmr: 'Wek peyva "qelem"', ar: 'حرف القاف', en: 'Uvular stop Q' } },
  'و': { char: 'و', name: { ku: 'واو', bad: 'واو', kmr: 'W / U', ar: 'واو', en: 'Waw' }, phonetic: 'w / u', note: { ku: 'وەک وشەی «وتن» و «سووک»', bad: 'وەکی «و» یان «و»یا درێژ', kmr: 'Wek W an U', ar: 'حرف الواو', en: 'Acts as w or u vowel' } },
  'ی': { char: 'ی', name: { ku: 'یێ', bad: 'یێ', kmr: 'Y / Î', ar: 'ياء فارسية/كردية', en: 'Yeh (Î / Y)' }, phonetic: 'j / iː', note: { ku: 'یێ کوردی بێ خاڵ', bad: 'یێ کوردی بێ خال', kmr: 'Y an Î ya dirêj', ar: 'الياء الكردية بدون نقطتين', en: 'Kurdish dotless final yeh' } },
  'ئ': { char: 'ئ', name: { ku: 'هەمزەی سەر یێ', bad: 'هەمزە', kmr: 'Hemze', ar: 'همزة على نبرة', en: 'Hamza carrier' }, phonetic: 'ʔ', note: { ku: 'بۆ دەستپێکردنی وشە بە بزوێن', bad: 'بۆ دەستپێکا پەیڤێن دەنگدار', kmr: 'Ji bo destpêka dengdêran', ar: 'تستخدم لبداية الكلمات بالحركات', en: 'Starts words beginning with a vowel' } },
  'ک': { char: 'ک', name: { ku: 'کاف', bad: 'کاف', kmr: 'K', ar: 'كاف كردية', en: 'Kaf' }, phonetic: 'k', note: { ku: 'کافی یۆنیکۆدی کوردی', bad: 'کافا ستاندارد یا کوردی', kmr: 'K ya standard', ar: 'الكاف الكردية القياسية', en: 'Standard Kurdish keheh' } },
  'ا': { char: 'ا', name: { ku: 'ئەلیف', bad: 'ئەلیف', kmr: 'A', ar: 'ألف', en: 'Alef' }, phonetic: 'aː', note: { ku: 'بزوێنی درێژی ئا', bad: 'دەنگدارا درێژ یا ئا', kmr: 'Dengdêra dirêj A', ar: 'الألف الممدودة', en: 'Long open vowel A' } },
  'س': { char: 'س', name: { ku: 'سین', bad: 'سین', kmr: 'S', ar: 'سين', en: 'Sin' }, phonetic: 's', note: { ku: 'وەک وشەی «سەر»', bad: 'وەکی «سەر»', kmr: 'Wek "ser"', ar: 'حرف السين', en: 'Voiceless S' } },
  'د': { char: 'د', name: { ku: 'دال', bad: 'دال', kmr: 'D', ar: 'دال', en: 'Dal' }, phonetic: 'd', note: { ku: 'وەک وشەی «دەست»', bad: 'وەکی «دەست»', kmr: 'Wek "dest"', ar: 'حرف الدال', en: 'Voiced D' } },
  'ش': { char: 'ش', name: { ku: 'شین', bad: 'شین', kmr: 'Ş', ar: 'شين', en: 'Shin' }, phonetic: 'ʃ', note: { ku: 'وەک وشەی «شەو»', bad: 'وەکی «شەڤ»', kmr: 'Wek "şev"', ar: 'حرف الشين', en: 'Like "sh" in "sunshine"' } },
  'ن': { char: 'ن', name: { ku: 'نون', bad: 'نون', kmr: 'N', ar: 'نون', en: 'Nun' }, phonetic: 'n', note: { ku: 'وەک وشەی «ناو»', bad: 'وەکی «ناڤ»', kmr: 'Wek "nav"', ar: 'حرف النون', en: 'Nasal N' } },
  'م': { char: 'م', name: { ku: 'میم', bad: 'میم', kmr: 'M', ar: 'ميم', en: 'Mim' }, phonetic: 'm', note: { ku: 'وەک وشەی «ماڵ»', bad: 'وەکی «ماڵ»', kmr: 'Wek "mal"', ar: 'حرف الميم', en: 'Bilabial M' } },
  'ب': { char: 'ب', name: { ku: 'بێ', bad: 'بێ', kmr: 'B', ar: 'باء', en: 'Beh' }, phonetic: 'b', note: { ku: 'وەک وشەی «باش»', bad: 'وەکی «باش»', kmr: 'Wek "baş"', ar: 'حرف الباء', en: 'Voiced B' } },
  'ل': { char: 'ل', name: { ku: 'لام', bad: 'لام', kmr: 'L', ar: 'لام', en: 'Lam' }, phonetic: 'l', note: { ku: 'لامی سووک', bad: 'لاما سڤک', kmr: 'L ya sivik', ar: 'اللام الخفيفة', en: 'Light L' } },
  'ر': { char: 'ر', name: { ku: 'را', bad: 'را', kmr: 'R', ar: 'راء', en: 'Reh' }, phonetic: 'ɾ', note: { ku: 'رای سووک', bad: 'رایا سڤک', kmr: 'R ya sivik', ar: 'الراء الخفيفة', en: 'Light tapped R' } },
  'ت': { char: 'ت', name: { ku: 'تێ', bad: 'تێ', kmr: 'T', ar: 'تاء', en: 'Teh' }, phonetic: 't', note: { ku: 'وەک وشەی «تاریک»', bad: 'وەکی «تاری»', kmr: 'Wek "tarî"', ar: 'حرف التاء', en: 'Voiceless T' } },
  'خ': { char: 'خ', name: { ku: 'خێ', bad: 'خێ', kmr: 'X', ar: 'خاء', en: 'Kheh' }, phonetic: 'x', note: { ku: 'وەک وشەی «خۆش»', bad: 'وەکی «خۆش»', kmr: 'Wek "xweş"', ar: 'حرف الخاء', en: 'Uvular fricative kh' } },
  'ج': { char: 'ج', name: { ku: 'جیم', bad: 'جیم', kmr: 'C', ar: 'جيم', en: 'Jeem' }, phonetic: 'dʒ', note: { ku: 'وەک وشەی «جوان»', bad: 'وەکی «جوان»', kmr: 'Wek "ciwan"', ar: 'حرف الجيم', en: 'Like "j" in "joy"' } },
  'ز': { char: 'ز', name: { ku: 'زێ', bad: 'زێ', kmr: 'Z', ar: 'زاي', en: 'Zain' }, phonetic: 'z', note: { ku: 'وەک وشەی «زیرەک»', bad: 'وەکی «زیرەک»', kmr: 'Wek "zîrek"', ar: 'حرف الزاي', en: 'Voiced Z' } },
  'ف': { char: 'ف', name: { ku: 'فێ', bad: 'فێ', kmr: 'F', ar: 'فاء', en: 'Feh' }, phonetic: 'f', note: { ku: 'وەک وشەی «فەرمان»', bad: 'وەکی «فەرمان»', kmr: 'Wek "ferman"', ar: 'حرف الفاء', en: 'Voiceless F' } },
  'ه': { char: 'ه', name: { ku: 'هێ', bad: 'هێ', kmr: 'H', ar: 'هاء', en: 'Heh' }, phonetic: 'h', note: { ku: 'وەک وشەی «هەوار»', bad: 'وەکی «هەوار»', kmr: 'Wek "hewar"', ar: 'حرف الهاء', en: 'Voiceless H' } },
  // Kurmanji Hawar special Latin letters
  'ç': { char: 'ç', name: { ku: 'چ (Ç)', bad: 'چ (Ç)', kmr: 'Ç (çav)', ar: 'تاء مثلثة لاتينية (Ç)', en: 'Ç (Ch sound)' }, phonetic: 'tʃ', note: { ku: 'هاوتای پیتی «چ» لە سۆرانیدا', bad: 'هەڤبەرا پیتا «چ» د بادینیدا', kmr: 'Wek peyvên "çav", "çiya", "çêkirin"', ar: 'يقابل حرف چ في الكردية السورانية', en: 'Equivalent to چ / "ch" in "chair"' } },
  'ê': { char: 'ê', name: { ku: 'ئێ (Ê)', bad: 'ئێ (Ê)', kmr: 'Ê (êvar)', ar: 'إي مائلة لاتينية (Ê)', en: 'Ê (Long e)' }, phonetic: 'eː', note: { ku: 'هاوتای بزوێنی «ێ» لە سۆرانیدا', bad: 'هەڤبەرا دەنگدارا «ێ» د بادینیدا', kmr: 'Wek peyvên "êvar", "sêv", "hêz"', ar: 'يقابل الحركة ێ في السورانية', en: 'Equivalent to Sorani ێ as in "sêv"' } },
  'î': { char: 'î', name: { ku: 'ی درێژ (Î)', bad: 'یا درێژ (Î)', kmr: 'Î (evîn)', ar: 'ياء طويلة لاتينية (Î)', en: 'Î (Long ee)' }, phonetic: 'iː', note: { ku: 'هاوتای «ی»ی درێژ لە سۆرانیدا', bad: 'هەڤبەرا «ی» یا درێژ د بادینیدا', kmr: 'Wek peyvên "evîn", "azadî", "avî"', ar: 'يقابل الياء الطويلة في السورانية', en: 'Long "ee" sound as in "see"' } },
  'ş': { char: 'ş', name: { ku: 'ش (Ş)', bad: 'ش (Ş)', kmr: 'Ş (şev)', ar: 'شين لاتينية (Ş)', en: 'Ş (Sh sound)' }, phonetic: 'ʃ', note: { ku: 'هاوتای پیتی «ش» لە سۆرانیدا', bad: 'هەڤبەرا پیتا «ش» د بادینیدا', kmr: 'Wek peyvên "şev", "baş", "şîrîn"', ar: 'يقابل حرف ش', en: 'Equivalent to ش / "sh" in "shine"' } },
  'û': { char: 'û', name: { ku: 'وو درێژ (Û)', bad: 'ووا درێژ (Û)', kmr: 'Û (pênûs)', ar: 'واو طويلة لاتينية (Û)', en: 'Û (Long oo)' }, phonetic: 'uː', note: { ku: 'هاوتای «وو» لە سۆرانیدا', bad: 'هەڤبەرا «وو» د بادینیدا', kmr: 'Wek peyvên "pênûs", "dûr", "hûn"', ar: 'يقابل الواو الطويلة (وو)', en: 'Long "oo" sound as in "moon"' } },
  'x': { char: 'x', name: { ku: 'خ (X)', bad: 'خ (X)', kmr: 'X (xweş)', ar: 'خاء لاتينية (X)', en: 'X (Kheh sound)' }, phonetic: 'x', note: { ku: 'هاوتای پیتی «خ» لە سۆرانیدا', bad: 'هەڤبەرا پیتا «خ» د بادینیدا', kmr: 'Wek peyvên "xweş", "xwendin"', ar: 'يقابل حرف خ في الكردية', en: 'Sounds like Scottish "ch" in "loch"' } },
  'j': { char: 'j', name: { ku: 'ژ (J)', bad: 'ژ (J)', kmr: 'J (jiyan)', ar: 'ژ لاتينية (J)', en: 'J (Zh sound)' }, phonetic: 'ʒ', note: { ku: 'هاوتای پیتی «ژ» لە سۆرانیدا', bad: 'هەڤبەرا پیتا «ژ» د بادینیدا', kmr: 'Wek peyvên "jiyan", "roj"', ar: 'يقابل حرف ژ في الكردية', en: 'Sounds like "s" in "measure"' } },
  'c': { char: 'c', name: { ku: 'ج (C)', bad: 'ج (C)', kmr: 'C (ciwan)', ar: 'جيم لاتينية (C)', en: 'C (English J sound)' }, phonetic: 'dʒ', note: { ku: 'هاوتای پیتی «ج» لە سۆرانیدا', bad: 'هەڤبەرا پیتا «ج» د بادینیدا', kmr: 'Wek peyvên "ciwan", "cewar"', ar: 'يقابل حرف ج', en: 'Sounds like English "j" in "joy"' } },
  'q': { char: 'q', name: { ku: 'ق (Q)', bad: 'ق (Q)', kmr: 'Q (qelem)', ar: 'قاف لاتينية (Q)', en: 'Q (Qaf sound)' }, phonetic: 'q', note: { ku: 'هاوتای پیتی «ق» لە سۆرانیدا', bad: 'هەڤبەرا پیتا «ق» د بادینیدا', kmr: 'Wek peyvên "qelem", "qenc"', ar: 'يقابل حرف ق', en: 'Deep uvular Q sound' } },
};
