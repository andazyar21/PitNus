import { LanguageCode } from '../types';

export interface TranslationDict {
  brand: string;
  nav: {
    practice: string;
    lessons: string;
    tester: string;
    games: string;
    stats: string;
  };
  settings: string;
  switchToLight: string;
  switchToDark: string;
  close: string;
  save: string;
  cancel: string;
  reset: string;
  delete: string;
  add: string;
  edit: string;
  apply: string;
  export: string;
  import: string;
  print: string;
  retry: string;
  next: string;
  start: string;
  stop: string;
  pause: string;
  resume: string;
  back: string;
  langName: {
    ku: string;
    bad: string;
    kmr: string;
    ar: string;
    en: string;
  };
  toolbar: {
    uiLang: string;
    typingLang: string;
    layout: string;
    inputMode: string;
    autoMap: string;
    osKeyboard: string;
    rule: string;
    soundOn: string;
    soundOff: string;
    autoMapHint: string;
    osHint: string;
  };
  rules: {
    standard: string;
    'no-backspace': string;
    'stop-on-error': string;
    'sudden-death': string;
  };
  practice: {
    modes: {
      speed: string;
      words: string;
      sentences: string;
      poetry: string;
      custom: string;
    };
    duration: string;
    seconds: string;
    timerOff: string;
    customTimerPlaceholder: string;
    clickToFocus: string;
    pressToStart: string;
    restart: string;
    newText: string;
    wpm: string;
    rawWpm: string;
    accuracy: string;
    errors: string;
    time: string;
    chars: string;
    nextKey: string;
    shiftNeeded: string;
    altGrNeeded: string;
    spaceKey: string;
    customTitle: string;
    customTitlePlaceholder: string;
    customTextPlaceholder: string;
    saveSnippet: string;
    useText: string;
    savedSnippets: string;
    noSnippets: string;
    resultTitle: string;
    grade: string;
    weakKeys: string;
    noneWeak: string;
    printCert: string;
    savedToBoard: string;
    suddenDeathTriggered: string;
    stopErrorNotice: string;
    backspaceDisabled: string;
    byAuthor: string;
    phonetic: string;
    listen: string;
    readText: string;
    stopReading: string;
    capsWarning: string;
    boxStyle: {
      button: string;
      editText: string;
      textColor: string;
      correctColor: string;
      errorColor: string;
      fontSize: string;
      fontWeight: string;
      align: string;
      spacing: string;
      auto: string;
      start: string;
      center: string;
      end: string;
      compact: string;
      normal: string;
      relaxed: string;
      resetStyle: string;
      resetText: string;
    };
  };
  lessons: {
    heading: string;
    subheading: string;
    tiers: {
      beginner: string;
      intermediate: string;
      advanced: string;
    };
    completed: string;
    target: string;
    focusKeys: string;
    startLesson: string;
    practiceAgain: string;
    drill: string;
    passed: string;
    needsRetry: string;
    nextLesson: string;
    backToList: string;
  };
  tester: {
    heading: string;
    tabs: {
      live: string;
      remap: string;
      shortcuts: string;
    };
    activeKeys: string;
    lastKey: string;
    keyCode: string;
    keyOutput: string;
    totalPresses: string;
    peakNkro: string;
    layer: string;
    base: string;
    shift: string;
    altGr: string;
    clearLog: string;
    pressAnyKey: string;
    remapTitle: string;
    remapDesc: string;
    newLayoutName: string;
    createCopy: string;
    deleteLayout: string;
    selectKeyHint: string;
    baseChar: string;
    shiftChar: string;
    altGrChar: string;
    customBadge: string;
    builtinNote: string;
    savedLayout: string;
    shortcutsTitle: string;
    shortcutsDesc: string;
    shortcutCol: string;
    actionCol: string;
    notesCol: string;
    rtlGuideTitle: string;
  };
  games: {
    heading: string;
    rainTitle: string;
    rainDesc: string;
    sprintTitle: string;
    sprintDesc: string;
    score: string;
    highScore: string;
    lives: string;
    combo: string;
    level: string;
    timeLeft: string;
    gameOver: string;
    playAgain: string;
    startGame: string;
    typeHere: string;
  };
  stats: {
    heading: string;
    dailyGoal: string;
    streak: string;
    days: string;
    minutesToday: string;
    wordsToday: string;
    testsCompleted: string;
    bestWpm: string;
    avgAccuracy: string;
    progressChart: string;
    heatmapTitle: string;
    heatmapDesc: string;
    noData: string;
    startFirstTest: string;
    weakKeysList: string;
    misses: string;
    badgesTitle: string;
    leaderboardTitle: string;
    filterAll: string;
    rank: string;
    player: string;
    mode: string;
    date: string;
    historyTitle: string;
    certificate: string;
    resetStats: string;
    unlocked: string;
    locked: string;
  };
  cert: {
    title: string;
    subtitle: string;
    awardedTo: string;
    hasCompleted: string;
    typingAssessment: string;
    languageLayout: string;
    speed: string;
    accuracy: string;
    gradeLabel: string;
    dateLabel: string;
    verificationCode: string;
    signature: string;
    printNow: string;
    editName: string;
  };
  settingsDrawer: {
    title: string;
    profileSection: string;
    activeProfile: string;
    newProfileName: string;
    createProfile: string;
    dailyGoalMin: string;
    dailyGoalWords: string;
    themeSection: string;
    customTheme: string;
    customThemeBuilder: string;
    darkBase: string;
    themeTokens: {
      bg: string;
      surface: string;
      chassis: string;
      keycap: string;
      keycapText: string;
      accent: string;
      correct: string;
      error: string;
    };
    resetCustomTheme: string;
    fontSection: string;
    promptSize: string;
    legendSize: string;
    audioSection: string;
    enableSound: string;
    switchProfile: string;
    switches: {
      tactile: string;
      clicky: string;
      linear: string;
    };
    volume: string;
    errorBeep: string;
    errorShake: string;
    speechPronunciation: string;
    keyboardAids: string;
    fingerZones: string;
    handGuide: string;
    trilingualLegends: string;
    phoneticHint: string;
    backupSection: string;
    exportJson: string;
    importJson: string;
    importSuccess: string;
    importError: string;
  };
}

export const I18N: Record<LanguageCode, TranslationDict> = {
  ku: {
    brand: 'تەختەکلیلی پیتنوس',
    nav: {
      practice: 'ڕاهێنان',
      lessons: 'وانەکان',
      tester: 'تاقیکەرەوە',
      games: 'یارییەکان',
      stats: 'ئامار و خەڵات',
    },
    settings: 'ڕێکخستن',
    switchToLight: 'گۆڕین بۆ دۆخی ڕووناک',
    switchToDark: 'گۆڕین بۆ دۆخی تاریک',
    close: 'داخستن',
    save: 'پاشەکەوت',
    cancel: 'هەڵوەشاندن',
    reset: 'سەرلەنوێ',
    delete: 'سڕینەوە',
    add: 'زیادکردن',
    edit: 'دەستکاری',
    apply: 'جێبەجێکردن',
    export: 'هەناردەکردن',
    import: 'هاوردەکردن',
    print: 'چاپکردن',
    retry: 'دووبارەکردنەوە',
    next: 'دواتر',
    start: 'دەستپێکردن',
    stop: 'وەستاندن',
    pause: 'ڕاگرتن',
    resume: 'بەردەوامبوون',
    back: 'گەڕانەوە',
    langName: {
      ku: 'سۆرانی',
      bad: 'بادینی',
      kmr: 'Kurmancî',
      ar: 'عربي',
      en: 'English',
    },
    toolbar: {
      uiLang: 'زمانی ڕووکار',
      typingLang: 'زمانی نووسین',
      layout: 'شێوازی تەختەکلیل',
      inputMode: 'شێوازی داخڵکردن',
      autoMap: 'گۆڕینی خۆکار',
      osKeyboard: 'تەختەکلیلی سیستەم',
      rule: 'یاسا',
      soundOn: 'دەنگ چالاکە',
      soundOff: 'دەنگ بێدەنگە',
      autoMapHint: 'بێ گۆڕینی زمانی کۆمپیوتەر ڕاستەوخۆ بە کوردی/عەرەبی بنووسە',
      osHint: 'تەختەکلیلی فەرمی ویندۆز/ماک بەکاردەهێنرێت',
    },
    rules: {
      standard: 'ئاسایی',
      'no-backspace': 'بێ سڕینەوە',
      'stop-on-error': 'وەستان لە هەڵەدا',
      'sudden-death': 'یەک هەڵە کۆتاییە',
    },
    practice: {
      modes: {
        speed: 'تاقیکردنەوەی خێرایی',
        words: 'وشەکان',
        sentences: 'ڕستەکان',
        poetry: 'شیعر',
        custom: 'دەقی خۆت',
      },
      duration: 'ماوە',
      seconds: 'چرکە',
      timerOff: 'بێ کات',
      customTimerPlaceholder: 'چرکە',
      clickToFocus: 'لێرە کرتە بکە بۆ دەستپێکردنی نووسین',
      pressToStart: 'یەکەم پیت بنووسە بۆ دەستپێکردنی کاتژمێر',
      restart: 'دووبارە',
      newText: 'دەقی نوێ',
      wpm: 'وشە/خولەک',
      rawWpm: 'خێرایی خاو',
      accuracy: 'دروستی',
      errors: 'هەڵەکان',
      time: 'کات',
      chars: 'پیتەکان',
      nextKey: 'کلیلی داهاتوو',
      shiftNeeded: 'Shift بگرە',
      altGrNeeded: 'AltGr بگرە',
      spaceKey: 'بۆشایی',
      customTitle: 'ناونیشانی دەق',
      customTitlePlaceholder: 'نموونە: یادداشتی خۆم',
      customTextPlaceholder: 'هەر دەقێکی کوردی، عەرەبی، یان ئینگلیزی لێرە دابنێ...',
      saveSnippet: 'پاشەکەوتکردنی دەق',
      useText: 'بەکارهێنان',
      savedSnippets: 'دەقە پاشەکەوتکراوەکان',
      noSnippets: 'هێشتا هیچ دەقێکت پاشەکەوت نەکردووە.',
      resultTitle: 'ئەنجامی تاقیکردنەوە',
      grade: 'پلە',
      weakKeys: 'کلیلە لاوازەکان',
      noneWeak: 'نایاب! هیچ هەڵەیەک تۆمار نەکرا.',
      printCert: 'چاپکردنی بڕوانامە',
      savedToBoard: 'ئەنجام لە لیستی باشترینەکان پاشەکەوت کرا',
      suddenDeathTriggered: 'تاقیکردنەوە وەستا چونکە هەڵەیەک کرا (یاسای یەک هەڵە).',
      stopErrorNotice: 'سەرەتا ئەم پیتە ڕاست بکەرەوە پاشان بەردەوام بە.',
      backspaceDisabled: 'سڕینەوە لەم یاسایەدا داخراوە.',
      byAuthor: 'نووسینی',
      phonetic: 'خوێندنەوە',
      listen: 'گوێگرتن',
      readText: 'خوێندنەوەی دەق',
      stopReading: 'وەستاندن',
      capsWarning: 'Caps Lock چالاکە',
      boxStyle: {
        button: 'دەستکاری',
        editText: 'گۆڕینی دەق',
        textColor: 'ڕەنگی نووسە',
        correctColor: 'دروست',
        errorColor: 'هەڵە',
        fontSize: 'قەبارە',
        fontWeight: 'ئەستووری',
        align: 'ڕیزکردن',
        spacing: 'بۆشایی هێڵ',
        auto: 'خۆکار',
        start: 'دەستپێک',
        center: 'ناوەڕاست',
        end: 'کۆتایی',
        compact: 'تێکڕێژ',
        normal: 'ئاسایی',
        relaxed: 'فراوان',
        resetStyle: 'ڕەنگ و شێواز',
        resetText: 'دەقی بنەڕەتی',
      },
    },
    lessons: {
      heading: 'وانەکانی نووسینی بێ سەیرکردن',
      subheading: 'لە ڕیزی سەرەکییەوە تا خێرایی پیشەیی بە هەنگاو و ڕاهێنانی ڕێکخراو',
      tiers: {
        beginner: 'سەرەتایی',
        intermediate: 'ناوەندی',
        advanced: 'پێشکەوتوو',
      },
      completed: 'تەواوکراو',
      target: 'ئامانج',
      focusKeys: 'پیتەکانی سەرەکی',
      startLesson: 'دەستپێکردنی وانە',
      practiceAgain: 'ڕاهێنانەوە',
      drill: 'مەشق',
      passed: 'بە سەرکەوتوویی تەواوت کرد!',
      needsRetry: 'نزیک بوویتەوە! دووبارە هەوڵبدە بۆ گەیشتن بە ئامانج.',
      nextLesson: 'وانەی داهاتوو',
      backToList: 'گەڕانەوە بۆ لیستی وانەکان',
    },
    tester: {
      heading: 'تاقیکەرەوەی کلیل و نەخشەی تەختەکلیل',
      tabs: {
        live: 'تاقیکەرەوەی ڕاستەوخۆ',
        remap: 'دەستکاریکردنی کلیلەکان',
        shortcuts: 'کورتکراوەکان و RTL/LTR',
      },
      activeKeys: 'کلیلە چالاکەکان',
      lastKey: 'دوایین کلیل',
      keyCode: 'کۆدی فیزیکی',
      keyOutput: 'دەرچوون',
      totalPresses: 'کۆی فشاردان',
      peakNkro: 'زۆرترین کلیلی هاوکات',
      layer: 'چین',
      base: 'ئاسایی',
      shift: 'Shift',
      altGr: 'AltGr',
      clearLog: 'سڕینەوەی تۆمار',
      pressAnyKey: 'هەر کلیلێکی تەختەکلیلەکەت دابگرە بۆ تاقیکردنەوە',
      remapTitle: 'نەخشەی تەختەکلیلی تایبەتی خۆت دروست بکە',
      remapDesc: 'کرتە لەسەر هەر کلیلێک بکە بۆ گۆڕینی پیتی ئاسایی، Shift، و AltGr',
      newLayoutName: 'ناوی شێوازی نوێ',
      createCopy: 'کۆپیکردن و دەستکاریکردن',
      deleteLayout: 'سڕینەوەی شێواز',
      selectKeyHint: 'کلیلێک لەسەر تەختەکلیلەکە هەڵبژێرە بۆ دەستکاریکردن',
      baseChar: 'پیتی ئاسایی',
      shiftChar: 'پیتی Shift',
      altGrChar: 'پیتی AltGr',
      customBadge: 'تایبەت',
      builtinNote: 'بۆ دەستکاریکردن سەرەتا کۆپییەک دروست بکە.',
      savedLayout: 'شێوازەکەت پاشەکەوت کرا',
      shortcutsTitle: 'کورتکراوە گرنگەکانی کۆمپیوتەر',
      shortcutsDesc: 'ڕێنمایی خێرا بۆ گۆڕینی زمان، ئاراستەی نووسین (RTL/LTR)، و پیتە کوردییەکان',
      shortcutCol: 'کورتکراوە',
      actionCol: 'کردار',
      notesCol: 'تێبینی',
      rtlGuideTitle: 'ڕێنمایی ئاراستەی نووسین (RTL بەرامبەر LTR)',
    },
    games: {
      heading: 'یارییەکانی خێرایی و وریایی',
      rainTitle: 'بارانی وشەکان',
      rainDesc: 'وشە باریوەکان بنووسە پێش ئەوەی بگەنە خوارەوە.',
      sprintTitle: 'ڕاکردنی خێرا',
      sprintDesc: 'لە ٤٥ چرکەدا زۆرترین پیت و وشەی دروست بنووسە.',
      score: 'خاڵ',
      highScore: 'بەرزترین خاڵ',
      lives: 'گیان',
      combo: 'زنجیرە',
      level: 'ئاست',
      timeLeft: 'کاتی ماوە',
      gameOver: 'یاری تەواو بوو',
      playAgain: 'یارییەکی تر',
      startGame: 'دەستپێکردن',
      typeHere: 'ئامادەبە و ڕاستەوخۆ بنووسە...',
    },
    stats: {
      heading: 'ئامار، نەخشەی گەرمی و بڕوانامەکان',
      dailyGoal: 'ئامانجی ڕۆژانە',
      streak: 'زنجیرەی ڕۆژانە',
      days: 'ڕۆژ',
      minutesToday: 'خولەکی ئەمڕۆ',
      wordsToday: 'وشەی ئەمڕۆ',
      testsCompleted: 'تاقیکردنەوەکان',
      bestWpm: 'بەرزترین خێرایی',
      avgAccuracy: 'ناوەندی دروستی',
      progressChart: 'هێڵکاری پێشکەوتن',
      heatmapTitle: 'نەخشەی گەرمی کلیلە لاوازەکان',
      heatmapDesc: 'ڕەنگی سوور واتە هەڵەی زیاتر؛ ڕەنگی سەوز واتە دروستی بەرز.',
      noData: 'هێشتا هیچ ئەنجامێک تۆمار نەکراوە.',
      startFirstTest: 'یەکەم تاقیکردنەوە دەست پێ بکە',
      weakKeysList: 'زۆرترین هەڵە لەم کلیلانەدا',
      misses: 'هەڵە',
      badgesTitle: 'خەڵات و دەستکەوتەکان',
      leaderboardTitle: 'لیستی باشترینەکان (ناوخۆیی)',
      filterAll: 'هەموو',
      rank: 'پلە',
      player: 'بەکارهێنەر',
      mode: 'جۆر',
      date: 'بەروار',
      historyTitle: 'مێژووی تاقیکردنەوەکان',
      certificate: 'بڕوانامە',
      resetStats: 'پاککردنەوەی ئامار',
      unlocked: 'بەدەستهاتووە',
      locked: 'قوفڵە',
    },
    cert: {
      title: 'بڕوانامەی لێهاتوویی نووسین',
      subtitle: 'تەختەکلیلی پیتنوس — ناوەندی فێربوون و تاقیکردنەوەی تەختەکلیل',
      awardedTo: 'ئەم بڕوانامەیە دەبەخشرێت بە',
      hasCompleted: 'بە سەرکەوتوویی تاقیکردنەوەی نووسینی تەواو کرد',
      typingAssessment: 'هەڵسەنگاندنی خێرایی و دروستی',
      languageLayout: 'زمان و شێواز',
      speed: 'خێرایی',
      accuracy: 'دروستی',
      gradeLabel: 'پلە',
      dateLabel: 'بەروار',
      verificationCode: 'کۆدی پشتڕاستکردنەوە',
      signature: 'تەختەکلیلی پیتنوس',
      printNow: 'چاپکردنی بڕوانامە',
      editName: 'گۆڕینی ناو',
    },
    settingsDrawer: {
      title: 'ڕێکخستن و ڕووکارەکان',
      profileSection: 'پرۆفایل و ئامانجی ڕۆژانە',
      activeProfile: 'پرۆفایلی چالاک',
      newProfileName: 'ناوی پرۆفایلی نوێ',
      createProfile: 'دروستکردنی پرۆفایل',
      dailyGoalMin: 'ئامانجی خولەکی ڕۆژانە',
      dailyGoalWords: 'ئامانجی وشەی ڕۆژانە',
      themeSection: 'ڕووکار و ڕەنگەکان',
      customTheme: 'ڕووکاری تایبەت',
      customThemeBuilder: 'دروستکەری ڕووکاری تایبەت',
      darkBase: 'بنەمای تاریک',
      themeTokens: {
        bg: 'پاشبنەما',
        surface: 'ڕووکەشی کارت',
        chassis: 'چوارچێوەی تەختەکلیل',
        keycap: 'کلیل',
        keycapText: 'نووسەی کلیل',
        accent: 'ڕەنگی سەرەکی',
        correct: 'ڕەنگی دروست',
        error: 'ڕەنگی هەڵە',
      },
      resetCustomTheme: 'گەڕاندنەوە بۆ سەرەتا',
      fontSection: 'قەبارەی فۆنت',
      promptSize: 'قەبارەی دەقی نووسین',
      legendSize: 'قەبارەی پیتەکانی کلیل',
      audioSection: 'دەنگ و کاردانەوە',
      enableSound: 'چالاککردنی دەنگی کلیلەکان',
      switchProfile: 'جۆری سویچی میکانیکی',
      switches: {
        tactile: 'Tactile (نەرم)',
        clicky: 'Clicky (تیژ)',
        linear: 'Linear (هێمن)',
      },
      volume: 'ئاستی دەنگ',
      errorBeep: 'دەنگی ئاگادارکردنەوەی هەڵە',
      errorShake: 'لەرزینی کورت لە کاتی هەڵەدا',
      speechPronunciation: 'خوێندنەوەی پیتەکان بۆ سەرەتایی',
      keyboardAids: 'یارمەتیدەرەکانی تەختەکلیل',
      fingerZones: 'ڕەنگکردنی شوێنی پەنجەکان',
      handGuide: 'ڕێنمایی دەست و پەنجەکان',
      trilingualLegends: 'پیشاندانی پیتی کوردی، عەرەبی و ئینگلیزی',
      phoneticHint: 'پیشاندانی خوێندنەوەی پیتە کوردییەکان',
      backupSection: 'پاشەکەوت و گواستنەوەی داتا',
      exportJson: 'هەناردەکردنی JSON',
      importJson: 'هاوردەکردنی JSON',
      importSuccess: 'داتا بە سەرکەوتوویی هاوردە کرا.',
      importError: 'فایلەکە دروست نییە.',
    },
  },

  bad: {
    brand: 'تەختەکلیلێ پیتنوس',
    nav: {
      practice: 'ڕاھێنان',
      lessons: 'وانە',
      tester: 'تاقیکەر',
      games: 'یاری',
      stats: 'ئامار و خەلات',
    },
    settings: 'ڕێکخستن',
    switchToLight: 'گوهۆڕین بۆ دۆخێ ڕۆن',
    switchToDark: 'گوهۆڕین بۆ دۆخێ تاری',
    close: 'گرتن',
    save: 'پاشکەوت',
    cancel: 'ھەڵوەشاندن',
    reset: 'ژ نووی',
    delete: 'ژێبرن',
    add: 'زێدەکرن',
    edit: 'دەستکاری',
    apply: 'بجهـ ئینان',
    export: 'ھنارتن',
    import: 'ئینان',
    print: 'چاپکرن',
    retry: 'دووبارەکرن',
    next: 'پاشتر',
    start: 'دەستپێک',
    stop: 'ڕاوستیان',
    pause: 'بێھنڤەدان',
    resume: 'بەردەوامبوون',
    back: 'زڤڕین',
    langName: {
      ku: 'سۆرانی',
      bad: 'بادینی',
      kmr: 'Kurmancî',
      ar: 'عربي',
      en: 'English',
    },
    toolbar: {
      uiLang: 'زمانێ ڕووی',
      typingLang: 'زمانێ نڤیسینێ',
      layout: 'شێوازێ تەختەکلیلی',
      inputMode: 'ڕێکێ نڤیسینێ',
      autoMap: 'گوهۆڕینا خۆکار',
      osKeyboard: 'تەختەکلیلێ سیستەمی',
      rule: 'یاسا',
      soundOn: 'دەنگ ڤەکرییە',
      soundOff: 'دەنگ گرتییە',
      autoMapHint: 'بێ گوهۆڕینا زمانێ کۆمپیوتەری ڕاستەوخۆ ب کوردی/عەرەبی بنڤیسە',
      osHint: 'تەختەکلیلێ فەرمی یێ ویندۆز/ماک بکارئینیت',
    },
    rules: {
      standard: 'ئاسایی',
      'no-backspace': 'بێ ژێبرن',
      'stop-on-error': 'د شاشیێدا ڕاوەستە',
      'sudden-death': 'ئێک شاشی دوماهیکە',
    },
    practice: {
      modes: {
        speed: 'تاقیکرنا لەزاتیێ',
        words: 'پەیڤ',
        sentences: 'ڕستە',
        poetry: 'هۆزان',
        custom: 'نڤیسینا تە',
      },
      duration: 'دەم',
      seconds: 'چرکە',
      timerOff: 'بێ دەم',
      customTimerPlaceholder: 'چرکە',
      clickToFocus: 'ل ڤێرێ کلیک بکە بۆ دەستپێکا نڤیسینێ',
      pressToStart: 'پیتا ئێکێ بنڤیسە دا دەم دەستپێبکەت',
      restart: 'دووبارە',
      newText: 'نڤیسینا نوی',
      wpm: 'پەیڤ/خۆلەک',
      rawWpm: 'لەزاتیا خاو',
      accuracy: 'دروستی',
      errors: 'شاشی',
      time: 'دەم',
      chars: 'پیت',
      nextKey: 'کلیلێ پاشتر',
      shiftNeeded: 'Shift بگرە',
      altGrNeeded: 'AltGr بگرە',
      spaceKey: 'ڤالاهی',
      customTitle: 'ناڤێ نڤیسینێ',
      customTitlePlaceholder: 'نموونە: تێبینیێن من',
      customTextPlaceholder: 'هەر نڤیسینەکا کوردی، عەرەبی یان ئینگلیزی ل ڤێرێ دانە...',
      saveSnippet: 'پاشکەوتکرنا نڤیسینێ',
      useText: 'بکارئینان',
      savedSnippets: 'نڤیسینێن پاشکەوتکری',
      noSnippets: 'هێشتا چ نڤیسین نەهاتینە پاشکەوتکرن.',
      resultTitle: 'ئەنجامێ تاقیکرنێ',
      grade: 'پلە',
      weakKeys: 'کلیلێن لاواز',
      noneWeak: 'زۆر باش! چ شاشی نەهاتنە تۆمارکرن.',
      printCert: 'چاپکرنا باوەرنامێ',
      savedToBoard: 'ئەنجام د لیستا سەرکەفتییاندا هاتە تۆمارکرن',
      suddenDeathTriggered: 'تاقیکرن ڕاوەستا ژبەر کو شاشیەک چێبوو.',
      stopErrorNotice: 'پێشی ڤێ پیتێ دروست بکە پاش بەردەوام بە.',
      backspaceDisabled: 'ژێبرن د ڤێ یاسایێدا گرتییە.',
      byAuthor: 'نڤیسینا',
      phonetic: 'دەنگ',
      listen: 'گوهلێبوون',
      readText: 'خواندنا نڤیسینێ',
      stopReading: 'ڕاوەستاندن',
      capsWarning: 'Caps Lock ڤەکرییە',
      boxStyle: {
        button: 'دەستکاری',
        editText: 'گوهۆڕینا دەقی',
        textColor: 'ڕەنگێ دەقی',
        correctColor: 'دروست',
        errorColor: 'شاشی',
        fontSize: 'قەبارە',
        fontWeight: 'ئەستوری',
        align: 'ڕێزکرن',
        spacing: 'ڤالاهیا ڕێزان',
        auto: 'خۆکار',
        start: 'دەستپێک',
        center: 'ناڤین',
        end: 'دوماهی',
        compact: 'تێکڤە',
        normal: 'ئاسایی',
        relaxed: 'فرەھ',
        resetStyle: 'ڕێکخستنێن دەستپێکێ',
        resetText: 'دەقێ بنەڕەتی',
      },
    },
    lessons: {
      heading: 'وانەیێن نڤیسینا بێ نێڕین',
      subheading: 'ژ ڕێزا سەرەکی هەتا لەزاتیا پێشکەفتی ب گاڤێن ڕێکخستی',
      tiers: {
        beginner: 'دەستپێک',
        intermediate: 'ناڤین',
        advanced: 'پێشکەفتی',
      },
      completed: 'تەمام',
      target: 'ئارمانج',
      focusKeys: 'پیتێن سەرەکی',
      startLesson: 'دەستپێکا وانێ',
      practiceAgain: 'ڕاهێنانا دی',
      drill: 'مەشق',
      passed: 'پیرۆزە! تە وانە ب سەرکەفتی تەمام کر.',
      needsRetry: 'نێزیک بوو! دووبارە هەولبدە دا بگەهی ئارمانجێ.',
      nextLesson: 'وانەیا پاشتر',
      backToList: 'زڤڕین بۆ وانەیان',
    },
    tester: {
      heading: 'تاقیکەرێ کلیلان و نەخشێ تەختەکلیلی',
      tabs: {
        live: 'تاقیکەرێ زیندی',
        remap: 'گوهۆڕینا کلیلان',
        shortcuts: 'کورتکرن و RTL/LTR',
      },
      activeKeys: 'کلیلێن چالاک',
      lastKey: 'کلیلێ دوماهیکێ',
      keyCode: 'کۆدێ فیزیکی',
      keyOutput: 'دەرئەنجام',
      totalPresses: 'سەرجەمێ فشاردانێ',
      peakNkro: 'پترترین NKRO',
      layer: 'تەبەقە',
      base: 'ئاسایی',
      shift: 'Shift',
      altGr: 'AltGr',
      clearLog: 'پاقژکرنا تۆمارێ',
      pressAnyKey: 'هەر کلیلەکێ تەختەکلیلێ خۆ فشاربدە دا تاقیبکەی',
      remapTitle: 'نەخشێ تەختەکلیلێ خۆ دروست بکە',
      remapDesc: 'کلیک لسەر هەر کلیلەکێ بکە بۆ گوهۆڕینا پیتا ئاسایی، Shift و AltGr',
      newLayoutName: 'ناڤێ شێوازێ نوی',
      createCopy: 'کۆپیکرن و گوهۆڕین',
      deleteLayout: 'ژێبرنا شێوازی',
      selectKeyHint: 'کلیلەکێ لسەر تەختەکلیلی هەلبژێرە بۆ دەستکاریێ',
      baseChar: 'پیتا ئاسایی',
      shiftChar: 'پیتا Shift',
      altGrChar: 'پیتا AltGr',
      customBadge: 'تایبەت',
      builtinNote: 'پێشی کۆپیەکێ دروست بکە دا بشێی بگوهۆڕی.',
      savedLayout: 'شێواز هاتە پاشکەوتکرن',
      shortcutsTitle: 'کورتکرنێن گرنگ یێن کۆمپیوتەری',
      shortcutsDesc: 'ڕێبەرێ بلەز بۆ گوهۆڕینا زمانی، ئاراستێ RTL/LTR و پیتێن کوردی',
      shortcutCol: 'کورتکرن',
      actionCol: 'کار',
      notesCol: 'تێبینی',
      rtlGuideTitle: 'ڕێبەرێ ئاراستێ نڤیسینێ (RTL و LTR)',
    },
    games: {
      heading: 'یاریێن لەزاتی و هشیاریێ',
      rainTitle: 'بارانا پەیڤان',
      rainDesc: 'پەیڤێن دبارن بنڤیسە بەری بگەهنە ئەردی.',
      sprintTitle: 'ڕاکرنا بلەز',
      sprintDesc: 'د ٤٥ چرکەیاندا پترترین پەیڤێن دروست بنڤیسە.',
      score: 'خاڵ',
      highScore: 'بلندترین خاڵ',
      lives: 'گیان',
      combo: 'زنجیرە',
      level: 'ئاست',
      timeLeft: 'دەمێ مای',
      gameOver: 'یاری ب دوماهی هات',
      playAgain: 'جارەکا دی بلیزە',
      startGame: 'دەستپێکرن',
      typeHere: 'ئامادەبە و ڕاستەوخۆ بنڤیسە...',
    },
    stats: {
      heading: 'ئامار، نەخشێ گەرمیێ و باوەرنامە',
      dailyGoal: 'ئارمانجا ڕۆژانە',
      streak: 'زنجیرێ ڕۆژانە',
      days: 'ڕۆژ',
      minutesToday: 'خۆلەکێن ئەڤرۆ',
      wordsToday: 'پەیڤێن ئەڤرۆ',
      testsCompleted: 'تاقیکرن',
      bestWpm: 'بلندترین لەزاتی',
      avgAccuracy: 'ناڤنجیێ دروستیێ',
      progressChart: 'هێلکاریا پێشکەفتنێ',
      heatmapTitle: 'نەخشێ گەرمیێ یێ کلیلان',
      heatmapDesc: 'ڕەنگێ سوور یانی شاشیێن پتر؛ کەسک یانی درستیا بلند.',
      noData: 'هێشتا چ ئەنجام نەهاتینە تۆمارکرن.',
      startFirstTest: 'تاقیکرنا ئێکێ دەستپێبکە',
      weakKeysList: 'پترترین شاشی د ڤان کلیلاندا',
      misses: 'شاشی',
      badgesTitle: 'خەلات و دەستکەفت',
      leaderboardTitle: 'لیستا سەرکەفتییان (ناڤخۆیی)',
      filterAll: 'هەمی',
      rank: 'پلە',
      player: 'بکارهێنەر',
      mode: 'جۆر',
      date: 'ڕێکەفت',
      historyTitle: 'مێژوویێ تاقیکرنان',
      certificate: 'باوەرنامە',
      resetStats: 'پاقژکرنا ئاماران',
      unlocked: 'ڤەکری',
      locked: 'گرتی',
    },
    cert: {
      title: 'باوەرناما شارەزاهیا نڤیسینێ',
      subtitle: 'تەختەکلیلێ پیتنوس — پلاتفۆرمێ فێربوون و تاقیکرنا تەختەکلیلی',
      awardedTo: 'ئەڤ باوەرنامەیە دهێتە بەخشین بۆ',
      hasCompleted: 'ب سەرکەفتی تاقیکرنا نڤیسینێ تەمام کر د',
      typingAssessment: 'هەلسەنگاندنا لەزاتی و دروستیێ',
      languageLayout: 'زمان و شێواز',
      speed: 'لەزاتی',
      accuracy: 'دروستی',
      gradeLabel: 'پلە',
      dateLabel: 'ڕێکەفت',
      verificationCode: 'کۆدێ پشتڕاستکرنێ',
      signature: 'تەختەکلیلێ پیتنوس',
      printNow: 'چاپکرنا باوەرنامێ',
      editName: 'گوهۆڕینا ناڤی',
    },
    settingsDrawer: {
      title: 'ڕێکخستن و ڕەنگ',
      profileSection: 'پرۆفایل و ئارمانجا ڕۆژانە',
      activeProfile: 'پرۆفایلێ چالاک',
      newProfileName: 'ناڤێ پرۆفایلێ نوی',
      createProfile: 'دروستکرنا پرۆفایلی',
      dailyGoalMin: 'ئارمانجا خۆلەکێن ڕۆژانە',
      dailyGoalWords: 'ئارمانجا پەیڤێن ڕۆژانە',
      themeSection: 'ڕووکار و ڕەنگ',
      customTheme: 'ڕووکارێ تایبەت',
      customThemeBuilder: 'دروستکەرێ ڕووکارێ تایبەت',
      darkBase: 'بنەمایێ تاری',
      themeTokens: {
        bg: 'پاشبنەما',
        surface: 'ڕووێ کارتێ',
        chassis: 'چوارچۆڤێ تەختەکلیلی',
        keycap: 'کلیل',
        keycapText: 'نڤیسینا کلیلی',
        accent: 'ڕەنگێ سەرەکی',
        correct: 'ڕەنگێ دروست',
        error: 'ڕەنگێ شاشیێ',
      },
      resetCustomTheme: 'زڤڕین بۆ دەستپێکێ',
      fontSection: 'قەبارێ فۆنتی',
      promptSize: 'قەبارێ نڤیسینێ',
      legendSize: 'قەبارێ پیتێن کلیلی',
      audioSection: 'دەنگ و بەرسڤ',
      enableSound: 'دەنگێ تەختەکلیلی چالاک بکە',
      switchProfile: 'جۆرێ سویچێ',
      switches: {
        tactile: 'Tactile (نەرم)',
        clicky: 'Clicky (تیژ)',
        linear: 'Linear (هێمن)',
      },
      volume: 'ئاستێ دەنگی',
      errorBeep: 'دەنگێ ئاگادارکرنا شاشیێ',
      errorShake: 'لەرزینا کورت د دەمێ شاشیێدا',
      speechPronunciation: 'خواندنا پیتان بۆ دەستپێکێ',
      keyboardAids: 'هاریکاریێن تەختەکلیلی',
      fingerZones: 'ڕەنگکرنا جهێن تلییان',
      handGuide: 'ڕێبەرێ دەست و تلییان',
      trilingualLegends: 'پیتێن فرەزمان لسەر کلیلان',
      phoneticHint: 'پیشاندانا دەنگێ پیتێن کوردی',
      backupSection: 'پاشکەوتکرنا داتایان',
      exportJson: 'ھنارتنا JSON',
      importJson: 'ئینانا JSON',
      importSuccess: 'داتا ب سەرکەفتی هاتنە ئینان.',
      importError: 'فایلێ نە دروستە.',
    },
  },

  kmr: {
    brand: 'PitNus Keyboard',
    nav: {
      practice: 'Rahênan',
      lessons: 'Wane',
      tester: 'Ceribandin',
      games: 'Lîstik',
      stats: 'Amar',
    },
    settings: 'Sazkarî',
    switchToLight: 'Moda ronî',
    switchToDark: 'Moda tarî',
    close: 'Bigire',
    save: 'Tomar bike',
    cancel: 'Betal bike',
    reset: 'Ji nû ve',
    delete: 'Jê bibe',
    add: 'Zêde bike',
    edit: 'Biguhere',
    apply: 'Bisepîne',
    export: 'Derxe',
    import: 'Bîne hundir',
    print: 'Çap bike',
    retry: 'Dîsa biceribîne',
    next: 'Piştre',
    start: 'Dest pê bike',
    stop: 'Rawestîne',
    pause: 'Bisekine',
    resume: 'Berdewam bike',
    back: 'Vegere',
    langName: {
      ku: 'سۆرانی',
      bad: 'بادینی',
      kmr: 'Kurmancî',
      ar: 'عربي',
      en: 'English',
    },
    toolbar: {
      uiLang: 'Zimanê Rûkarê',
      typingLang: 'Zimanê Nivîsê',
      layout: 'Klavye',
      inputMode: 'Rêbaz',
      autoMap: 'Wergerandina Xweber',
      osKeyboard: 'Klavyeya Sîstemê',
      rule: 'Rêzik',
      soundOn: 'Deng Vekirî',
      soundOff: 'Bêdeng',
      autoMapHint: 'Bêyî guhertina zimanê komputerê rasterast bi Kurdî/Erebî binivîse',
      osHint: 'Klavyeya pergalê (Windows/Mac) rasterast bi kar tîne',
    },
    rules: {
      standard: 'Asayî',
      'no-backspace': 'Bê jêbirin',
      'stop-on-error': 'Di çewtiyê de raweste',
      'sudden-death': 'Çewtiyek dawî ye',
    },
    practice: {
      modes: {
        speed: 'Ceribandina Lezê',
        words: 'Peyv',
        sentences: 'Hevok',
        poetry: 'Helbest',
        custom: 'Nivîsa Xwe',
      },
      duration: 'Dem',
      seconds: 'ç',
      timerOff: 'Bê dem',
      customTimerPlaceholder: 'çirke',
      clickToFocus: 'Ji bo destpêkirina nivîsandinê li vir bitikîne',
      pressToStart: 'Ji bo destpêkirina demê tîpa yekem binivîse',
      restart: 'Ji nû ve',
      newText: 'Nivîsa Nû',
      wpm: 'Peyv/Xulek',
      rawWpm: 'Leza Xav',
      accuracy: 'Rastî',
      errors: 'Çewtî',
      time: 'Dem',
      chars: 'Tîp',
      nextKey: 'Bişkoka Piştre',
      shiftNeeded: 'Shift bigire',
      altGrNeeded: 'AltGr bigire',
      spaceKey: 'Valahî',
      customTitle: 'Sernavê Nivîsê',
      customTitlePlaceholder: 'Mînak: Nîşeyên min',
      customTextPlaceholder: 'Her nivîseke Kurdî, Erebî an Îngilîzî li vir dayne...',
      saveSnippet: 'Tomar bike',
      useText: 'Bi kar bîne',
      savedSnippets: 'Nivîsên Tomarkirî',
      noSnippets: 'Hêj tu nivîs nehatine tomarkirin.',
      resultTitle: 'Encama Ceribandinê',
      grade: 'Pile',
      weakKeys: 'Bişkokên Lawaz',
      noneWeak: 'Bêkêmasî! Tu çewtî nehatin tomarkirin.',
      printCert: 'Sertîfîkayê Çap bike',
      savedToBoard: 'Di lîsteya serketiyan de hat tomarkirin',
      suddenDeathTriggered: 'Ceribandin li ser çewtiya yekem qediya.',
      stopErrorNotice: 'Pêşî vê tîpê rast bike da ku bidomînî.',
      backspaceDisabled: 'Di vê rêzikê de jêbirin girtî ye.',
      byAuthor: 'ji aliyê',
      phonetic: 'Deng',
      listen: 'Guhdarî',
      readText: 'Nivîsê bixwîne',
      stopReading: 'Rawestîne',
      capsWarning: 'Caps Lock vekirî ye',
      boxStyle: {
        button: 'Biguhere',
        editText: 'Nivîsê biguhere',
        textColor: 'Rengê nivîsê',
        correctColor: 'Rast',
        errorColor: 'Çewt',
        fontSize: 'Mezinahî',
        fontWeight: 'Qalindî',
        align: 'Rêzkirin',
        spacing: 'Navber',
        auto: 'Xweber',
        start: 'Destpêk',
        center: 'Navîn',
        end: 'Dawî',
        compact: 'Teng',
        normal: 'Asayî',
        relaxed: 'Fireh',
        resetStyle: 'Şêwazê vegere',
        resetText: 'Nivîsa bingehîn',
      },
    },
    lessons: {
      heading: 'Waneyên Nivîsandina Bê Nêrîn',
      subheading: 'Ji rêza navîn heta leza pîşeyî bi gavên birêkûpêk',
      tiers: {
        beginner: 'Destpêk',
        intermediate: 'Navîn',
        advanced: 'Pêşketî',
      },
      completed: 'Qediya',
      target: 'Armanc',
      focusKeys: 'Tîpên Sereke',
      startLesson: 'Dest bi Waneyê bike',
      practiceAgain: 'Dîsa Rahênan',
      drill: 'Rahênan',
      passed: 'Pîroz be! Te wane bi serkeftî qedand.',
      needsRetry: 'Nêzîk bû! Dîsa biceribîne da ku bigihîjî armancê.',
      nextLesson: 'Waneya Piştre',
      backToList: 'Hemî Wane',
    },
    tester: {
      heading: 'Ceribandina Bişkokan û Klavyeyê',
      tabs: {
        live: 'Ceribandina Zindî',
        remap: 'Guhertina Bişkokan',
        shortcuts: 'Kurterê û RTL/LTR',
      },
      activeKeys: 'Bişkokên Çalak',
      lastKey: 'Bişkoka Dawîn',
      keyCode: 'Koda Fîzîkî',
      keyOutput: 'Deran',
      totalPresses: 'Hemî Tikandin',
      peakNkro: 'Zêdetirîn NKRO',
      layer: 'Çîn',
      base: 'Asayî',
      shift: 'Shift',
      altGr: 'AltGr',
      clearLog: 'Tomarê Paqij bike',
      pressAnyKey: 'Ji bo ceribandinê her bişkokekê li klavyeya xwe bitikîne',
      remapTitle: 'Nexşeya Klavyeya Xwe Çêke',
      remapDesc: 'Li ser her bişkokekê bitikîne da ku derana Asayî, Shift û AltGr biguherînî',
      newLayoutName: 'Navê klavyeya nû',
      createCopy: 'Kopî bike û Biguhere',
      deleteLayout: 'Klavyeyê Jê bibe',
      selectKeyHint: 'Bişkokekê hilbijêre da ku biguherînî',
      baseChar: 'Derana Asayî',
      shiftChar: 'Derana Shift',
      altGrChar: 'Derana AltGr',
      customBadge: 'Taybet',
      builtinNote: 'Pêşî kopiyek çêke da ku bikaribî biguherînî.',
      savedLayout: 'Klavye hat tomarkirin',
      shortcutsTitle: 'Kurterêyên Girîng ên Komputerê',
      shortcutsDesc: 'Rêbernameya bilez ji bo guhertina ziman, arasteya RTL/LTR û tîpên Kurdî',
      shortcutCol: 'Kurterê',
      actionCol: 'Kar',
      notesCol: 'Têbînî',
      rtlGuideTitle: 'Rêbernameya RTL li hember LTR',
    },
    games: {
      heading: 'Lîstikên Lez û Hişyariyê',
      rainTitle: 'Barana Peyvan',
      rainDesc: 'Peyvên ku dibarin berî ku bigihîjin erdê binivîse.',
      sprintTitle: 'Beza Bilez',
      sprintDesc: 'Di 45 çirkeyan de zêdetirîn peyvên rast binivîse.',
      score: 'Xal',
      highScore: 'Rekor',
      lives: 'Jiyan',
      combo: 'Zincîre',
      level: 'Ast',
      timeLeft: 'Dema Mayî',
      gameOver: 'Lîstik Qediya',
      playAgain: 'Dîsa Bilîze',
      startGame: 'Dest pê bike',
      typeHere: 'Amade be û rasterast binivîse...',
    },
    stats: {
      heading: 'Amar, Nexşeya Germahiyê û Sertîfîka',
      dailyGoal: 'Armanca Rojane',
      streak: 'Zincîra Rojane',
      days: 'roj',
      minutesToday: 'Xulekên Îro',
      wordsToday: 'Peyvên Îro',
      testsCompleted: 'Ceribandin',
      bestWpm: 'Leza Herî Baş',
      avgAccuracy: 'Rastiya Navîn',
      progressChart: 'Grafîka Pêşketinê',
      heatmapTitle: 'Nexşeya Germahiyê ya Bişkokan',
      heatmapDesc: 'Rengê sor çewtiyên zêde nîşan dide; kesk rastiya bilind.',
      noData: 'Hêj tu encam nehatine tomarkirin.',
      startFirstTest: 'Yekem ceribandinê dest pê bike',
      weakKeysList: 'Bişkokên Bi Çewtî',
      misses: 'çewtî',
      badgesTitle: 'Xelat û Nîşan',
      leaderboardTitle: 'Lîsteya Serketiyan (Herêmî)',
      filterAll: 'Hemî',
      rank: 'Rêz',
      player: 'Bikarhêner',
      mode: 'Rêbaz',
      date: 'Dîrok',
      historyTitle: 'Dîroka Ceribandinan',
      certificate: 'Sertîfîka',
      resetStats: 'Amaran Paqij bike',
      unlocked: 'Vekirî',
      locked: 'Girtî',
    },
    cert: {
      title: 'Sertîfîkaya Şarezayiya Nivîsandinê',
      subtitle: 'PitNus Keyboard — Navenda Fêrbûn û Ceribandina Klavyeyê',
      awardedTo: 'Ev sertîfîka tê dayîn ji bo',
      hasCompleted: 'bi serkeftî ceribandina nivîsandinê qedand di',
      typingAssessment: 'Nirxandina Lez û Rastiyê',
      languageLayout: 'Ziman û Klavye',
      speed: 'Lez',
      accuracy: 'Rastî',
      gradeLabel: 'Pile',
      dateLabel: 'Dîrok',
      verificationCode: 'Koda Verastkirinê',
      signature: 'PitNus Keyboard',
      printNow: 'Sertîfîkayê Çap bike',
      editName: 'Nav Biguhere',
    },
    settingsDrawer: {
      title: 'Sazkarî û Reng',
      profileSection: 'Profîl û Armanca Rojane',
      activeProfile: 'Profîla Çalak',
      newProfileName: 'Navê profîla nû',
      createProfile: 'Profîl Çêke',
      dailyGoalMin: 'Armanca Xulekên Rojane',
      dailyGoalWords: 'Armanca Peyvên Rojane',
      themeSection: 'Reng û Mijar',
      customTheme: 'Rengê Taybet',
      customThemeBuilder: 'Afirînerê Rengê Taybet',
      darkBase: 'Bingeha Tarî',
      themeTokens: {
        bg: 'Paşxane',
        surface: 'Rûyê Kartê',
        chassis: 'Çarçoveya Klavyeyê',
        keycap: 'Bişkok',
        keycapText: 'Nivîsa Bişkokê',
        accent: 'Rengê Sereke',
        correct: 'Rengê Rast',
        error: 'Rengê Çewt',
      },
      resetCustomTheme: 'Vegere Destpêkê',
      fontSection: 'Mezinahiya Fontê',
      promptSize: 'Mezinahiya Nivîsa Rahênanê',
      legendSize: 'Mezinahiya Tîpên Bişkokan',
      audioSection: 'Deng û Bersiv',
      enableSound: 'Dengê klavyeya mekanîkî veke',
      switchProfile: 'Cureyê Bişkokê',
      switches: {
        tactile: 'Tactile',
        clicky: 'Clicky',
        linear: 'Linear',
      },
      volume: 'Bilindahiya Deng',
      errorBeep: 'Dengê hişyariyê di çewtiyê de',
      errorShake: 'Lerza kurt di çewtiyê de',
      speechPronunciation: 'Xwendina tîpan ji bo destpêkê',
      keyboardAids: 'Alîkariyên Klavyeyê',
      fingerZones: 'Rengên herêmên tiliyan',
      handGuide: 'Rêberê dest û tiliyan',
      trilingualLegends: 'Tîpên pirzimanî li ser bişkokan',
      phoneticHint: 'Rêberiya deng ji bo tîpên Kurdî',
      backupSection: 'Kopiya Ewlehiyê',
      exportJson: 'JSON Derxe',
      importJson: 'JSON Bîne hundir',
      importSuccess: 'Daneyên profîlê bi serkeftî hatin anîn.',
      importError: 'Pelê ne rast e.',
    },
  },

  ar: {
    brand: 'لوحة مفاتيح PitNus',
    nav: {
      practice: 'التدريب',
      lessons: 'الدروس',
      tester: 'الاختبار',
      games: 'الألعاب',
      stats: 'الإحصائيات',
    },
    settings: 'الإعدادات',
    switchToLight: 'التبديل إلى الوضع الفاتح',
    switchToDark: 'التبديل إلى الوضع الداكن',
    close: 'إغلاق',
    save: 'حفظ',
    cancel: 'إلغاء',
    reset: 'إعادة ضبط',
    delete: 'حذف',
    add: 'إضافة',
    edit: 'تعديل',
    apply: 'تطبيق',
    export: 'تصدير',
    import: 'استيراد',
    print: 'طباعة',
    retry: 'إعادة',
    next: 'التالي',
    start: 'ابدأ',
    stop: 'إيقاف',
    pause: 'إيقاف مؤقت',
    resume: 'متابعة',
    back: 'رجوع',
    langName: {
      ku: 'سۆرانی',
      bad: 'بادینی',
      kmr: 'Kurmancî',
      ar: 'عربي',
      en: 'English',
    },
    toolbar: {
      uiLang: 'لغة الواجهة',
      typingLang: 'لغة الكتابة',
      layout: 'التخطيط',
      inputMode: 'وضع الإدخال',
      autoMap: 'تحويل تلقائي',
      osKeyboard: 'لوحة النظام',
      rule: 'القاعدة',
      soundOn: 'الصوت مفعل',
      soundOff: 'الصوت مكتوم',
      autoMapHint: 'اكتب بالكردية أو العربية مباشرة دون تغيير لغة النظام',
      osHint: 'يستخدم إدخال لوحة مفاتيح النظام مباشرة',
    },
    rules: {
      standard: 'عادي',
      'no-backspace': 'بدون مسح',
      'stop-on-error': 'توقف عند الخطأ',
      'sudden-death': 'خطأ واحد ينهي الاختبار',
    },
    practice: {
      modes: {
        speed: 'اختبار السرعة',
        words: 'كلمات',
        sentences: 'جمل',
        poetry: 'شعر',
        custom: 'نص مخصص',
      },
      duration: 'المدة',
      seconds: 'ثانية',
      timerOff: 'إيقاف',
      customTimerPlaceholder: 'ثوانٍ',
      clickToFocus: 'انقر هنا لبدء الكتابة',
      pressToStart: 'اكتب أول حرف لبدء المؤقت',
      restart: 'إعادة',
      newText: 'نص جديد',
      wpm: 'كلمة/دقيقة',
      rawWpm: 'السرعة الخام',
      accuracy: 'الدقة',
      errors: 'الأخطاء',
      time: 'الوقت',
      chars: 'الأحرف',
      nextKey: 'المفتاح التالي',
      shiftNeeded: 'اضغط Shift',
      altGrNeeded: 'اضغط AltGr',
      spaceKey: 'مسافة',
      customTitle: 'عنوان النص',
      customTitlePlaceholder: 'مثال: مذكرتي الخاصة',
      customTextPlaceholder: 'الصق أي نص كردي أو عربي أو إنجليزي هنا...',
      saveSnippet: 'حفظ النص',
      useText: 'استخدام',
      savedSnippets: 'النصوص المحفوظة',
      noSnippets: 'لا توجد نصوص محفوظة بعد.',
      resultTitle: 'نتيجة الاختبار',
      grade: 'التقدير',
      weakKeys: 'المفاتيح الأضعف',
      noneWeak: 'ممتاز! لم يتم تسجيل أي أخطاء.',
      printCert: 'طباعة الشهادة',
      savedToBoard: 'تم حفظ النتيجة في لوحة المتصدرين',
      suddenDeathTriggered: 'انتهى الاختبار بسبب خطأ واحد.',
      stopErrorNotice: 'صحح هذا الحرف أولاً للمتابعة.',
      backspaceDisabled: 'مفتاح المسح معطل في هذا الوضع.',
      byAuthor: 'بقلم',
      phonetic: 'النطق',
      listen: 'استماع',
      readText: 'قراءة النص',
      stopReading: 'إيقاف',
      capsWarning: 'Caps Lock مفعل',
      boxStyle: {
        button: 'تخصيص',
        editText: 'تعديل النص',
        textColor: 'لون النص',
        correctColor: 'الصواب',
        errorColor: 'الخطأ',
        fontSize: 'الحجم',
        fontWeight: 'السماكة',
        align: 'المحاذاة',
        spacing: 'التباعد',
        auto: 'تلقائي',
        start: 'بداية',
        center: 'وسط',
        end: 'نهاية',
        compact: 'مضغوط',
        normal: 'عادي',
        relaxed: 'واسع',
        resetStyle: 'إعادة التنسيق',
        resetText: 'النص الأصلي',
      },
    },
    lessons: {
      heading: 'دروس الطباعة باللمس',
      subheading: 'تدرج من صف الارتكاز إلى الاحتراف عبر مراحل عملية متكاملة',
      tiers: {
        beginner: 'مبتدئ',
        intermediate: 'متوسط',
        advanced: 'متقدم',
      },
      completed: 'مكتمل',
      target: 'الهدف',
      focusKeys: 'الحروف الأساسية',
      startLesson: 'بدء الدرس',
      practiceAgain: 'تدريب مجدد',
      drill: 'تمرين',
      passed: 'أحسنت! اجتزت الدرس بنجاح.',
      needsRetry: 'قريب جداً! حاول مرة أخرى للوصول للهدف.',
      nextLesson: 'الدرس التالي',
      backToList: 'العودة للدروس',
    },
    tester: {
      heading: 'مختبر المفاتيح ومحرر التخطيطات',
      tabs: {
        live: 'الاختبار المباشر',
        remap: 'تخصيص المفاتيح',
        shortcuts: 'الاختصارات و RTL/LTR',
      },
      activeKeys: 'المفاتيح النشطة',
      lastKey: 'آخر مفتاح',
      keyCode: 'الرمز الفيزيائي',
      keyOutput: 'المخرج',
      totalPresses: 'إجمالي الضغطات',
      peakNkro: 'أقصى تزامن (NKRO)',
      layer: 'الطبقة',
      base: 'أساسي',
      shift: 'Shift',
      altGr: 'AltGr',
      clearLog: 'مسح السجل',
      pressAnyKey: 'اضغط أي مفتاح في لوحتك لاختباره فوراً',
      remapTitle: 'أنشئ تخطيط المفاتيح الخاص بك',
      remapDesc: 'انقر فوق أي مفتاح لتعديل الحرف الأساسي و Shift و AltGr',
      newLayoutName: 'اسم التخطيط الجديد',
      createCopy: 'نسخ وتعديل',
      deleteLayout: 'حذف التخطيط',
      selectKeyHint: 'اختر مفتاحاً من اللوحة لتعديله',
      baseChar: 'الحرف الأساسي',
      shiftChar: 'حرف Shift',
      altGrChar: 'حرف AltGr',
      customBadge: 'مخصص',
      builtinNote: 'أنشئ نسخة مخصصة أولاً للتعديل.',
      savedLayout: 'تم حفظ التخطيط',
      shortcutsTitle: 'اختصارات لوحة المفاتيح المهمة',
      shortcutsDesc: 'دليل سريع لتبديل اللغة واتجاه الكتابة (RTL/LTR) والأحرف الكردية',
      shortcutCol: 'الاختصار',
      actionCol: 'الوظيفة',
      notesCol: 'ملاحظات',
      rtlGuideTitle: 'دليل اتجاه الكتابة (RTL مقابل LTR)',
    },
    games: {
      heading: 'ألعاب السرعة وردّة الفعل',
      rainTitle: 'مطر الكلمات',
      rainDesc: 'اكتب الكلمات المتساقطة قبل أن تصل إلى الأسفل.',
      sprintTitle: 'السباق السريع',
      sprintDesc: 'حقق أكبر عدد من الكلمات الصحيحة خلال ٤٥ ثانية.',
      score: 'النقاط',
      highScore: 'أعلى نتيجة',
      lives: 'الأرواح',
      combo: 'التتابع',
      level: 'المستوى',
      timeLeft: 'الوقت المتبقي',
      gameOver: 'انتهت اللعبة',
      playAgain: 'العب مجدداً',
      startGame: 'ابدأ اللعب',
      typeHere: 'استعد وابدأ الكتابة مباشرة...',
    },
    stats: {
      heading: 'الإحصائيات وخريطة المفاتيح والشهادات',
      dailyGoal: 'الهدف اليومي',
      streak: 'سلسلة الأيام',
      days: 'أيام',
      minutesToday: 'دقائق اليوم',
      wordsToday: 'كلمات اليوم',
      testsCompleted: 'الاختبارات',
      bestWpm: 'أعلى سرعة',
      avgAccuracy: 'متوسط الدقة',
      progressChart: 'مخطط التقدم',
      heatmapTitle: 'خريطة دقة المفاتيح',
      heatmapDesc: 'الأحمر يشير إلى أخطاء أكثر؛ الأخضر يشير إلى دقة عالية.',
      noData: 'لا توجد نتائج مسجلة بعد.',
      startFirstTest: 'ابدأ اختبارك الأول',
      weakKeysList: 'أكثر المفاتيح خطأً',
      misses: 'أخطاء',
      badgesTitle: 'الأوسمة والإنجازات',
      leaderboardTitle: 'لوحة المتصدرين المحلية',
      filterAll: 'الكل',
      rank: 'المرتبة',
      player: 'اللاعب',
      mode: 'الوضع',
      date: 'التاريخ',
      historyTitle: 'سجل الاختبارات',
      certificate: 'الشهادة',
      resetStats: 'مسح الإحصائيات',
      unlocked: 'مفتوح',
      locked: 'مغلق',
    },
    cert: {
      title: 'شهادة إتقان الطباعة',
      subtitle: 'لوحة مفاتيح PitNus — منصة تعلم واختبار لوحة المفاتيح',
      awardedTo: 'تُمنح هذه الشهادة إلى',
      hasCompleted: 'لإتمامه بنجاح تقييم الطباعة بسرعة ودقة',
      typingAssessment: 'تقييم السرعة والدقة',
      languageLayout: 'اللغة والتخطيط',
      speed: 'السرعة',
      accuracy: 'الدقة',
      gradeLabel: 'التقدير',
      dateLabel: 'التاريخ',
      verificationCode: 'رمز التحقق',
      signature: 'لوحة مفاتيح PitNus',
      printNow: 'طباعة الشهادة',
      editName: 'تعديل الاسم',
    },
    settingsDrawer: {
      title: 'الإعدادات والمظهر',
      profileSection: 'الملف الشخصي والهدف اليومي',
      activeProfile: 'الملف النشط',
      newProfileName: 'اسم ملف جديد',
      createProfile: 'إنشاء ملف',
      dailyGoalMin: 'الهدف اليومي (دقائق)',
      dailyGoalWords: 'الهدف اليومي (كلمات)',
      themeSection: 'السمات والألوان',
      customTheme: 'سمة مخصصة',
      customThemeBuilder: 'منشئ السمة المخصصة',
      darkBase: 'خلفية داكنة',
      themeTokens: {
        bg: 'الخلفية',
        surface: 'سطح البطاقة',
        chassis: 'هيكل اللوحة',
        keycap: 'المفتاح',
        keycapText: 'نص المفتاح',
        accent: 'اللون المميز',
        correct: 'لون الصواب',
        error: 'لون الخطأ',
      },
      resetCustomTheme: 'إعادة الضبط',
      fontSection: 'حجم الخط',
      promptSize: 'حجم نص الكتابة',
      legendSize: 'حجم أحرف المفاتيح',
      audioSection: 'الصوت والاستجابة',
      enableSound: 'تفعيل صوت المفاتيح',
      switchProfile: 'نوع المفتاح الميكانيكي',
      switches: {
        tactile: 'Tactile (لمسي)',
        clicky: 'Clicky (نقرة واضحة)',
        linear: 'Linear (هادئ)',
      },
      volume: 'مستوى الصوت',
      errorBeep: 'تنبيه صوتي عند الخطأ',
      errorShake: 'اهتزاز خفيف عند الخطأ',
      speechPronunciation: 'نطق الحروف للمبتدئين',
      keyboardAids: 'وسائل المساعدة',
      fingerZones: 'تلوين مناطق الأصابع',
      handGuide: 'دليل اليدين والأصابع',
      trilingualLegends: 'عرض الكردية والعربية والإنجليزية معاً',
      phoneticHint: 'عرض النطق الصوتي للحروف',
      backupSection: 'النسخ الاحتياطي ونقل البيانات',
      exportJson: 'تصدير JSON',
      importJson: 'استيراد JSON',
      importSuccess: 'تم استيراد البيانات بنجاح.',
      importError: 'ملف غير صالح.',
    },
  },

  en: {
    brand: 'PitNus Keyboard',
    nav: {
      practice: 'Practice',
      lessons: 'Lessons',
      tester: 'Tester',
      games: 'Games',
      stats: 'Stats',
    },
    settings: 'Settings',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    close: 'Close',
    save: 'Save',
    cancel: 'Cancel',
    reset: 'Reset',
    delete: 'Delete',
    add: 'Add',
    edit: 'Edit',
    apply: 'Apply',
    export: 'Export',
    import: 'Import',
    print: 'Print',
    retry: 'Retry',
    next: 'Next',
    start: 'Start',
    stop: 'Stop',
    pause: 'Pause',
    resume: 'Resume',
    back: 'Back',
    langName: {
      ku: 'سۆرانی',
      bad: 'بادینی',
      kmr: 'Kurmancî',
      ar: 'عربي',
      en: 'English',
    },
    toolbar: {
      uiLang: 'UI Language',
      typingLang: 'Typing',
      layout: 'Layout',
      inputMode: 'Input',
      autoMap: 'Auto-Map',
      osKeyboard: 'OS Keyboard',
      rule: 'Rule',
      soundOn: 'Sound On',
      soundOff: 'Muted',
      autoMapHint: 'Types Kurdish/Arabic directly from physical keys without changing OS settings',
      osHint: 'Reads your real operating system keyboard layout directly',
    },
    rules: {
      standard: 'Standard',
      'no-backspace': 'No Backspace',
      'stop-on-error': 'Stop on Error',
      'sudden-death': 'Sudden Death',
    },
    practice: {
      modes: {
        speed: 'Speed Test',
        words: 'Words',
        sentences: 'Sentences',
        poetry: 'Poetry',
        custom: 'Custom Text',
      },
      duration: 'Time',
      seconds: 's',
      timerOff: 'Off',
      customTimerPlaceholder: 'sec',
      clickToFocus: 'Click here to focus and start typing',
      pressToStart: 'Type the first character to start the timer',
      restart: 'Restart',
      newText: 'New Text',
      wpm: 'WPM',
      rawWpm: 'Raw WPM',
      accuracy: 'Accuracy',
      errors: 'Errors',
      time: 'Time',
      chars: 'Chars',
      nextKey: 'Next Key',
      shiftNeeded: 'Hold Shift',
      altGrNeeded: 'Hold AltGr',
      spaceKey: 'Space',
      customTitle: 'Snippet Title',
      customTitlePlaceholder: 'e.g. Daily notes',
      customTextPlaceholder: 'Paste any Kurdish, Arabic, or English text here...',
      saveSnippet: 'Save Snippet',
      useText: 'Practice',
      savedSnippets: 'Saved Snippets',
      noSnippets: 'No custom snippets saved yet.',
      resultTitle: 'Session Complete',
      grade: 'Grade',
      weakKeys: 'Weakest Keys',
      noneWeak: 'Clean run — no missed keys.',
      printCert: 'Print Certificate',
      savedToBoard: 'Recorded in local leaderboard',
      suddenDeathTriggered: 'Test ended immediately on the first mistake.',
      stopErrorNotice: 'Fix the current character before moving forward.',
      backspaceDisabled: 'Backspace is disabled in this strict mode.',
      byAuthor: 'by',
      phonetic: 'Sound',
      listen: 'Hear',
      readText: 'Read Text',
      stopReading: 'Stop',
      capsWarning: 'Caps Lock is on',
      boxStyle: {
        button: 'Customize',
        editText: 'Edit Text',
        textColor: 'Text Color',
        correctColor: 'Correct',
        errorColor: 'Error',
        fontSize: 'Size',
        fontWeight: 'Weight',
        align: 'Align',
        spacing: 'Spacing',
        auto: 'Auto',
        start: 'Start',
        center: 'Center',
        end: 'End',
        compact: 'Tight',
        normal: 'Normal',
        relaxed: 'Wide',
        resetStyle: 'Reset Style',
        resetText: 'Reset Text',
      },
    },
    lessons: {
      heading: 'Touch-Typing Curriculum',
      subheading: 'Progressive tiers from home-row fundamentals to fluent speed',
      tiers: {
        beginner: 'Beginner',
        intermediate: 'Intermediate',
        advanced: 'Advanced',
      },
      completed: 'Done',
      target: 'Target',
      focusKeys: 'Focus Keys',
      startLesson: 'Start Lesson',
      practiceAgain: 'Practice Again',
      drill: 'Drill',
      passed: 'Lesson passed! Ready for the next stage.',
      needsRetry: 'Close! Repeat this drill to hit the accuracy and speed target.',
      nextLesson: 'Next Lesson',
      backToList: 'All Lessons',
    },
    tester: {
      heading: 'Key Tester & Layout Explorer',
      tabs: {
        live: 'Live Key Tester',
        remap: 'Custom Key Remapper',
        shortcuts: 'Shortcuts & RTL/LTR',
      },
      activeKeys: 'Active Keys',
      lastKey: 'Last Key',
      keyCode: 'Physical Code',
      keyOutput: 'Output',
      totalPresses: 'Total Presses',
      peakNkro: 'Peak NKRO',
      layer: 'Layer',
      base: 'Base',
      shift: 'Shift',
      altGr: 'AltGr',
      clearLog: 'Clear Log',
      pressAnyKey: 'Press any key on your physical keyboard to test actuation',
      remapTitle: 'Build a Custom Keyboard Mapping',
      remapDesc: 'Click any keycap to assign custom Base, Shift, and AltGr characters',
      newLayoutName: 'New layout name',
      createCopy: 'Duplicate & Edit',
      deleteLayout: 'Delete Layout',
      selectKeyHint: 'Click any keycap below to inspect or remap it',
      baseChar: 'Base Output',
      shiftChar: 'Shift Output',
      altGrChar: 'AltGr Output',
      customBadge: 'Custom',
      builtinNote: 'Duplicate this built-in layout first to customize keys.',
      savedLayout: 'Custom layout saved',
      shortcutsTitle: 'Desktop Keyboard Shortcuts',
      shortcutsDesc: 'Essential shortcuts for switching languages, RTL/LTR direction, and Kurdish typography',
      shortcutCol: 'Shortcut',
      actionCol: 'Action',
      notesCol: 'Notes',
      rtlGuideTitle: 'RTL vs. LTR Writing Guide',
    },
    games: {
      heading: 'Speed & Reflex Games',
      rainTitle: 'Word Rain',
      rainDesc: 'Type falling words before they hit the floor.',
      sprintTitle: 'Reflex Sprint',
      sprintDesc: 'Hit as many accurate words as possible in 45 seconds.',
      score: 'Score',
      highScore: 'High Score',
      lives: 'Lives',
      combo: 'Combo',
      level: 'Level',
      timeLeft: 'Time Left',
      gameOver: 'Game Over',
      playAgain: 'Play Again',
      startGame: 'Start Game',
      typeHere: 'Ready — just start typing...',
    },
    stats: {
      heading: 'Analytics, Heatmap & Awards',
      dailyGoal: 'Daily Goal',
      streak: 'Streak',
      days: 'days',
      minutesToday: 'Minutes Today',
      wordsToday: 'Words Today',
      testsCompleted: 'Tests',
      bestWpm: 'Best WPM',
      avgAccuracy: 'Avg Accuracy',
      progressChart: 'WPM & Accuracy Trend',
      heatmapTitle: 'Weak-Key Accuracy Heatmap',
      heatmapDesc: 'Warmer red highlights missed keys; green shows high consistency.',
      noData: 'Complete a typing session to unlock analytics.',
      startFirstTest: 'Start First Test',
      weakKeysList: 'Most-Missed Keys',
      misses: 'misses',
      badgesTitle: 'Achievements & Badges',
      leaderboardTitle: 'Local Leaderboard',
      filterAll: 'All',
      rank: 'Rank',
      player: 'Profile',
      mode: 'Mode',
      date: 'Date',
      historyTitle: 'Session History',
      certificate: 'Certificate',
      resetStats: 'Clear Stats',
      unlocked: 'Unlocked',
      locked: 'Locked',
    },
    cert: {
      title: 'Certificate of Typing Proficiency',
      subtitle: 'PitNus Keyboard — Keyboard Learning & Assessment Suite',
      awardedTo: 'This certificate is awarded to',
      hasCompleted: 'for successfully completing a timed typing evaluation in',
      typingAssessment: 'Speed & Accuracy Assessment',
      languageLayout: 'Language & Layout',
      speed: 'Speed',
      accuracy: 'Accuracy',
      gradeLabel: 'Grade',
      dateLabel: 'Date',
      verificationCode: 'Verification ID',
      signature: 'PitNus Keyboard',
      printNow: 'Print Certificate',
      editName: 'Change Name',
    },
    settingsDrawer: {
      title: 'Settings & Themes',
      profileSection: 'Profile & Daily Goal',
      activeProfile: 'Active Profile',
      newProfileName: 'New profile name',
      createProfile: 'Create Profile',
      dailyGoalMin: 'Daily Minutes Goal',
      dailyGoalWords: 'Daily Words Goal',
      themeSection: 'Theme & Colors',
      customTheme: 'Custom Theme',
      customThemeBuilder: 'Custom Theme Builder',
      darkBase: 'Dark Base',
      themeTokens: {
        bg: 'Canvas',
        surface: 'Surface',
        chassis: 'Chassis',
        keycap: 'Keycap',
        keycapText: 'Legend',
        accent: 'Accent',
        correct: 'Correct',
        error: 'Error',
      },
      resetCustomTheme: 'Reset Custom Colors',
      fontSection: 'Typography Scale',
      promptSize: 'Typing Prompt Size',
      legendSize: 'Keycap Legend Size',
      audioSection: 'Audio & Feedback',
      enableSound: 'Enable mechanical key clicks',
      switchProfile: 'Switch Profile',
      switches: {
        tactile: 'Tactile',
        clicky: 'Clicky',
        linear: 'Linear',
      },
      volume: 'Volume',
      errorBeep: 'Error tone on mistype',
      errorShake: 'Subtle shake on error',
      speechPronunciation: 'Speak letters for beginners',
      keyboardAids: 'Keyboard Visual Aids',
      fingerZones: 'Color-coded finger zones',
      handGuide: 'Hand & finger guide',
      trilingualLegends: 'Trilingual key legends (KU / AR / EN)',
      phoneticHint: 'Phonetic hints for Kurdish letters',
      backupSection: 'Backup & Portability',
      exportJson: 'Export JSON Backup',
      importJson: 'Import JSON Backup',
      importSuccess: 'Profile data imported successfully.',
      importError: 'Invalid backup file.',
    },
  },
};

export interface ShortcutItem {
  keys: string;
  action: { ku: string; bad: string; kmr: string; ar: string; en: string };
  note: { ku: string; bad: string; kmr: string; ar: string; en: string };
}

export const DESKTOP_SHORTCUTS: ShortcutItem[] = [
  {
    keys: 'Win + Space',
    action: {
      ku: 'گۆڕینی زمانی تەختەکلیل (ویندۆز)',
      bad: 'گوهۆڕینا زمانێ تەختەکلیلی (ویندۆز)',
      kmr: 'Guhertina zimanê klavyeyê (Windows)',
      ar: 'تبديل لغة لوحة المفاتيح (ويندوز)',
      en: 'Switch keyboard language (Windows)',
    },
    note: {
      ku: 'بە خێرایی لە نێوان سۆرانی، بادینی، کورمانجی، عەرەبی و ئینگلیزیدا دەگۆڕێت',
      bad: 'بلەز د ناڤبەرا سۆرانی، بادینی، کورمانجی، عەرەبی و ئینگلیزیدا دگوهۆڕیت',
      kmr: 'Zû di navbera Soranî, Badînî, Kurmancî, Erebî û Îngilîzî de diguherîne',
      ar: 'التبديل السريع بين السورانية والبادينية والكرمانجية والعربية والإنجليزية',
      en: 'Cycles installed OS keyboard layouts',
    },
  },
  {
    keys: 'Alt + Shift',
    action: {
      ku: 'گۆڕینی زمان (کۆنترۆڵی خێرا)',
      bad: 'گوهۆڕینا زمانی (کورتکرنا بلەز)',
      kmr: 'Ziman biguhere (kurterê)',
      ar: 'تبديل لغة الإدخال',
      en: 'Cycle input language',
    },
    note: {
      ku: 'لە ویندۆزدا ڕاستەوخۆ تەختەکلیلی دواتر هەڵدەبژێرێت',
      bad: 'د ویندۆزێدا ڕاستەوخۆ تەختەکلیلێ دی هەلدبژێریت',
      kmr: 'Di Windowsê de rasterast klavyeya din hildibijêre',
      ar: 'يبدّل التخطيط النشط مباشرة في ويندوز',
      en: 'Classic Windows layout toggle',
    },
  },
  {
    keys: 'Ctrl + Shift (Right)',
    action: {
      ku: 'گۆڕینی ئاراستەی دەق بۆ ڕاست بۆ چەپ (RTL)',
      bad: 'گوهۆڕینا ئاراستێ نڤیسینێ بۆ RTL',
      kmr: 'Arasteya nivîsê bike RTL (ji rastê ber bi çepê)',
      ar: 'تحويل اتجاه النص من اليمين إلى اليسار (RTL)',
      en: 'Switch paragraph direction to RTL',
    },
    note: {
      ku: 'لە Word و وێبگەڕەکاندا بۆ کوردی سۆرانی، بادینی و عەرەبی گرنگە',
      bad: 'د Word و گەڕۆکاندا بۆ سۆرانی، بادینی و عەرەبی گرنگە',
      kmr: 'Ji bo Soranî, Badînî û Erebî di Word û gerokan de girîng e',
      ar: 'مهم في Word والمتصفحات للنصوص العربية والسورانية والبادينية',
      en: 'Use right Ctrl + right Shift in Windows apps',
    },
  },
  {
    keys: 'Ctrl + Shift (Left)',
    action: {
      ku: 'گۆڕینی ئاراستەی دەق بۆ چەپ بۆ ڕاست (LTR)',
      bad: 'گوهۆڕینا ئاراستێ نڤیسینێ بۆ LTR',
      kmr: 'Arasteya nivîsê bike LTR (ji çepê ber bi rastê)',
      ar: 'تحويل اتجاه النص من اليسار إلى اليمين (LTR)',
      en: 'Switch paragraph direction to LTR',
    },
    note: {
      ku: 'بۆ دەقەکانی کورمانجی لاتینی، ئینگلیزی و کۆد',
      bad: 'بۆ نڤیسینێن کورمانجی لاتینی، ئینگلیزی و کۆد',
      kmr: 'Ji bo Kurmancî, Îngilîzî û nivîsên kodê',
      ar: 'للكرمانجية اللاتينية والإنجليزية والأكواد البرمجية',
      en: 'Use left Ctrl + left Shift for Kurmanji & English blocks',
    },
  },
  {
    keys: 'Ctrl + Shift + 2',
    action: {
      ku: 'بۆشایی سفری نەپێکەر (ZWNJ)',
      bad: 'ڤالاهیا سفر (ZWNJ)',
      kmr: 'Valahiya sifir (ZWNJ)',
      ar: 'مسافة صفرية غير رابطة (ZWNJ)',
      en: 'Zero-Width Non-Joiner (ZWNJ)',
    },
    note: {
      ku: 'پیتە لێکدراوەکان بەبێ بۆشایی جیا دەکاتەوە (بۆ نموونە: مێژوو‌نامە)',
      bad: 'پیتێن پێکڤەگرێدایی بێ ڤالاهی ژ هەڤ جودا دکەت',
      kmr: 'Tîpên hevgirtî yên Soranî û Badînî bê valahî ji hev vediqetîne',
      ar: 'يفصل اتصال الحروف دون فراغ مرئي',
      en: 'Separates cursive joins cleanly without a visible space',
    },
  },
  {
    keys: 'Shift + R / L / Y',
    action: {
      ku: 'پیتە تایبەتەکانی سۆرانی و بادینی (ڕ / ڵ / ێ)',
      bad: 'پیتێن تایبەت یێن بادینی و سۆرانی (ڕ / ڵ / ێ)',
      kmr: 'Tîpên taybet ên Soranî û Badînî (ڕ / ڵ / ێ)',
      ar: 'الحروف الكردية الخاصة (ڕ / ڵ / ێ)',
      en: 'Heavy Kurdish letters (ڕ / ڵ / ێ)',
    },
    note: {
      ku: 'لە شێوازی ویندۆزدا ڕ و ڵ و ێ بە Shift دەنووسرێن',
      bad: 'د شێوازێ ویندۆزێدا ڕ و ڵ و ێ ب Shift دهێنە نڤیسین',
      kmr: 'Li ser klavyeya Soranî/Badînî bi Shift tên nivîsandin',
      ar: 'في تخطيط ويندوز السوراني والباديني تُكتب باستخدام Shift',
      en: 'Hold Shift on base keys to access distinct Kurdish letters',
    },
  },
  {
    keys: 'AltGr + C / E / I / S / U',
    action: {
      ku: 'پیتە تایبەتەکانی کورمانجی (ç / ê / î / ş / û)',
      bad: 'پیتێن تایبەت یێن کورمانجی (ç / ê / î / ş / û)',
      kmr: 'Tîpên Hawarê yên Kurmancî (ç / ê / î / ş / û)',
      ar: 'أحرف هاوار الكرمانجية (ç / ê / î / ş / û)',
      en: 'Kurmanji Hawar letters (ç / ê / î / ş / û)',
    },
    note: {
      ku: 'لە PitNus بە کلیلی تایبەت یان AltGr بەردەستن',
      bad: 'د PitNus دا ب کلیلێن تایبەت یان AltGr بەرھەڤن',
      kmr: 'Li ser klavyeya Kurmancî hem rasterast hem bi AltGr tên nivîsandin',
      ar: 'متاحة مباشرة أو باستخدام AltGr في تخطيط الكرمانجية',
      en: 'Available directly on dedicated keys or via AltGr in Auto-Map',
    },
  },
  {
    keys: 'Esc',
    action: {
      ku: 'سەرلەنوێ دەستپێکردنەوەی تاقیکردنەوە',
      bad: 'دەستپێکرنەڤا تاقیکرنێ',
      kmr: 'Ceribandinê ji nû ve dest pê bike',
      ar: 'إعادة بدء الاختبار فوراً',
      en: 'Quick-restart typing session',
    },
    note: {
      ku: 'لە کاتی ڕاهێناندا ڕاستەوخۆ ڕیزێکی نوێ دەستپێدەکات',
      bad: 'د دەمێ ڕاهێنانێدا ڕاستەوخۆ دەم و نڤیسینێ نوی دکەت',
      kmr: 'Di dema rahênanê de dem û nivîsê zû nû dike',
      ar: 'يعيد ضبط المؤقت والنص بسرعة أثناء التدريب',
      en: 'Works anytime inside Practice or Lessons',
    },
  },
];
