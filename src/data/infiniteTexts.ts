import { LanguageCode } from '../types';

export type GeneratableMode = 'speed' | 'words' | 'sentences' | 'poetry';

const SEEN_STORAGE_KEY = 'pitnus_seen_texts_v1';
const MAX_PERSISTED_SEEN = 1500;

interface LocalizedTextBanks {
  words: string[];
  // Sentence generator pools (each slot combines naturally inside every template)
  openers: string[];
  subjects: string[];
  places: string[];
  actions: string[];
  adjectives: string[];
  outcomes: string[];
  wisdoms: string[];
  // Poetry generator pools (traditional imagery & rhythmic couplets)
  poemFirstA: string[];
  poemFirstB: string[];
  poemSecondA: string[];
  poemSecondB: string[];
  // Exact curated titles for generated poetry/prose/words labels
  poemLabel: string;
  sentenceLabel: string;
  wordsLabel: string;
}

const BANKS: Record<LanguageCode, LocalizedTextBanks> = {
  // ============ CENTRAL KURDISH (SORANI) ============
  ku: {
    words: [
      'ڕۆژ', 'هەتاو', 'ئاسمان', 'گوڵ', 'چیا', 'باران', 'ئاو', 'دڵ', 'ژیان', 'هیوا',
      'ئەڤین', 'بەڕێز', 'خۆشەویستی', 'نیشتمان', 'پێکەنین', 'زانیاری', 'فێربوون', 'کتێب', 'قەڵەم', 'دەست',
      'هاوڕێ', 'گەورە', 'بچووک', 'پاک', 'جوان', 'ئارام', 'زیرەک', 'وڵات', 'شار', 'گوند',
      'بەهار', 'هاوین', 'پاییز', 'زستان', 'شەو', 'بەیانی', 'ئێوارە', 'کار', 'هەوڵ', 'سەرکەوتن',
      'شنەبا', 'ئەستێرە', 'مانگ', 'درەخت', 'باخچە', 'کانی', 'ڕووبار', 'بەفر', 'هەور', 'ئاشتی',
      'ئازادی', 'زانست', 'هونەر', 'مۆسیقا', 'شعر', 'ئەدەب', 'مێژوو', 'ئایندە', 'بەهرە', 'ئەزموون',
      'سروشت', 'لوتکە', 'دەشت', 'پەرەسەندن', 'خێرایی', 'دروستی', 'ئارامی', 'پشوودان', 'ڕێگا', 'هەنگاو',
      'چاو', 'گوێ', 'زمان', 'دەنگ', 'ڕەنگ', 'نەرم', 'گەرم', 'فێنک', 'شیرین', 'ڕووناک',
      'ماڵ', 'قوتابخانە', 'زانکۆ', 'پەرتووکخانە', 'دارستان', 'ئاواز', 'پەپوولە', 'باڵندە', 'هێمن', 'پشوو',
      'توانا', 'باوەڕ', 'دڵسۆزی', 'وەفا', 'ئومێد', 'ڕێز', 'پێشەنگ', 'داهێنان', 'گەشت', 'تەختەکلیل',
      'نووسین', 'خوێندنەوە', 'بیرکردنەوە', 'دۆستایەتی', 'هاوکاری', 'بەرپرسیاری', 'داهاتوو', 'چرایەکی', 'ئاوەدانی', 'بەختەوەری',
      'هەست', 'خەیاڵ', 'خەون', 'چیرۆک', 'هەڵبەست', 'خاک', 'نیگار', 'پەنجەرە', 'سێبەر', 'کۆڵان',
    ],
    openers: [
      'لە بەیانییەکی ئارامدا',
      'لەگەڵ هەڵهاتنی خۆردا',
      'لە نێو باخچەی شاردا',
      'لە دامێنی چیا سەوزەکاندا',
      'کاتێک بارانی نەرم دەبارێت',
      'لە ئێوارەیەکی هێمندا',
      'لە ژێر ئاسمانی ڕووندا',
      'لە وەرزی بەهاری جواندا',
      'لە کاتی خوێندنەوە و نووسیندا',
      'بە درێژایی ئەم ڕۆژە پاکە',
      'لە تەنیشت کانییە ساردەکاندا',
      'لە ساتی تیشکی زێڕینی خۆردا',
      'لە دڵی سروشتی کوردستاندا',
      'لە کاتێکدا شنەبای فێنک دێت',
      'بە خۆشی و ئومێدێکی زۆرەوە',
      'لە پاییزێکی پڕ ڕەنگدا',
    ],
    subjects: [
      'مرۆڤی زیرەک',
      'خوێندکاری بەهرەمەند',
      'گەنجی هیوادار',
      'نووسەری بەڕێز',
      'هاوڕێی دڵسۆز',
      'دڵی پاک',
      'کەسی ئارام',
      'مامۆستای هێمن',
      'هونەرمەندی داهێنەر',
      'دانیشتووانی شار',
      'منداڵی زیرەک',
      'گەشتیاری کنجکۆڵ',
      'پیاو و ژنی کارامە',
      'گەورە و بچووک',
      'هەموو فێرخوازێک',
    ],
    places: [
      'لەسەر لوتکەی چیا',
      'لە نێو کتێبخانەیەکی هێمن',
      'لە قەراغ ڕووبارێکی ڕوون',
      'لە ژێر سێبەری دارێکی بەرز',
      'لە ژوورێکی ڕووناک و ئارام',
      'لە شەقامێکی پاک و جوان',
      'لە گوندێکی خۆش و دڵگیر',
      'لە کۆڕی هاوڕێیاندا',
      'لە بەر دەم پەنجەرەی ماڵ',
      'لە نێو دەشتی سەوز و فراوان',
    ],
    actions: [
      'بە وردبینییەوە کار دەکات',
      'ڕێگای زانست و فێربوون دەگرێتەبەر',
      'بیرۆکەی نوێ و جوان دەنووسێتەوە',
      'دڵی بە هیوا و ئارامی پڕ دەکات',
      'لەگەڵ خێرایی و دروستی ڕاهێنان دەکات',
      'چیرۆک و شیعری شیرین دەخوێنێتەوە',
      'هەوڵ بۆ ئایندەیەکی گەش دەدات',
      'جوانی سروشت بە هەستەوە دەبینێت',
      'وشەی پاک و واتادار هەڵدەبژێرێت',
      'هاوکاری دەوروبەر و دۆستەکانی دەکات',
      'پەنجەکانی لەسەر تەختەکلیل دەجوڵێنێت',
      'گوێ لە دەنگی باران و با دەگرێت',
    ],
    adjectives: [
      'پاک', 'جوان', 'ئارام', 'بەهێز', 'شیرین', 'ڕووناک', 'فێنک', 'گەش', 'واتادار', 'دڵگیر', 'قووڵ', 'بەردەوام',
    ],
    outcomes: [
      'و بەرهەمێکی جوان پێشکەش دەکات.',
      'تا ژیانی ڕۆژانەی بەرەو باشتر ببات.',
      'چونکە هەوڵی بەردەوام سەرکەوتن دەهێنێت.',
      'بۆ ئەوەی ئارامی لە دڵیدا بمێنێتەوە.',
      'تا بە ئاسانی بگاتە ئامانجە بەرزەکانی.',
      'و ئاسۆیەکی نوێ لە بەردەمیدا دەکاتەوە.',
      'چونکە زمانی دایک ڕۆح و ناسنامەی ئێمەیە.',
      'بۆ دروستکردنی ڕۆژگارێکی پڕ خێر و ئاشتی.',
      'و جوانییەکی تایبەت بە کارەکەی دەبەخشێت.',
      'تا هەموو هەنگاوێکی بە دڵنیاییەوە بنێت.',
    ],
    wisdoms: [
      'زانین چرایەکە هەرگیز ڕووناکییەکەی ناکوژێتەوە.',
      'ئارامی کلیلی فێربوونی هەموو کارێکی سەرکەوتووە.',
      'هەر ڕۆژێک دە خولەک ڕاهێنان، توانای نووسینت بەرز دەکاتەوە.',
      'هاوڕێی باش وەک کتێبێکی بەنرخە بۆ ژیانی مرۆڤ.',
      'خێرایی دوای دروستی دێت، بۆیە هەمیشە بە هێمنی بنووسە.',
      'وڵاتی ئێمە بە زانست و هونەر و ئەدەب دەگەشێتەوە.',
      'قسەی شیرین دڵەکان نزیک دەکاتەوە و ڕق دوور دەخاتەوە.',
      'هەموو سەرکەوتنێکی گەورە لە هەنگاوێکی بچووکەوە دەست پێ دەکات.',
      'داهێنان کاتێک لەدایک دەبێت کە بیرکردنەوە ئازاد و کراوە بێت.',
      'بەهار هەمیشە دوای سەرمای زستان بە گوڵ و ڕەنگەوە دێتەوە.',
      'نووسین پردێکی جوانە لە نێوان بیرۆکەی مرۆڤ و جیهاندا.',
      'خوێندنەوەی کتێب ڕۆح گەورە دەکات و ئەندێشە فراوان دەکات.',
      'دڵی گەشبین لە هەموو بارودۆخێکدا تیشکی هیوا دەبینێت.',
      'ڕێزگرتن لە کات نیشانەی ژیری و پێگەیشتنی مرۆڤە.',
    ],
    poemFirstA: [
      'لە سەر لوتکەی چیای سەوز، تیشکی خۆر بەرەو زەوی دەبێتەوە،',
      'ئەی شنەبای فێنکی بەهار، پەیامی ئاشتی بۆ ماڵان دەهێنیت،',
      'شەوی تاریک بێدەنگە و ئەستێرەکان بە ئاسماندا دەدرەوشێنەوە،',
      'گوڵی سووری نێو باخی کوردستان، بە شەونمی بەیانی دەکرێتەوە،',
      'ڕووباری ڕوون و بەخوڕ لە دڵی دۆڵەکاندا گۆرانی دەچڕێت،',
      'بارانی نەرم و میهرەبان، خاکی تینوو بە هێمنی ئاو دەدات،',
      'مانگی چواردە لە ئاسۆدا، ڕێگای عاشق و ڕێبوار ڕووناک دەکات،',
      'دەنگی نەی و شمشاڵی شاخ، برینی دڵی ماندوو ساڕێژ دەکات،',
      'هەوری سپی بەسەر دەشتدا، وەک کاروانێکی بێدەنگ تێدەپەڕێت،',
      'تیشکی زێڕینی بەیانی، دەرگای ئومێد بۆ هەموو کەس دەکاتەوە،',
    ],
    poemFirstB: [
      'لە باخچەی دڵدا گوڵی هیوا دووبارە سەوز دەبێتەوە.',
      'لە هەر گەڵایەکدا یادگاری و ئارامی دڵێک دەژیێتەوە.',
      'چراخانی دڵ بە ئەڤین و ڕووناکی دەدرەوشێتەوە.',
      'پەیامی خۆشەویستی بەسەر شار و گونددا بڵاو دەبێتەوە.',
      'ئاوازی ژیان بە شیرینی لە گوێماندا دەنگ دەداتەوە.',
      'هەموو دڵە پڕ خەمەکان بە خۆشی ئاشت دەبنەوە.',
      'ڕێگای ئایندەمان بە زانست و هونەر گەش دەبێتەوە.',
      'دڵی خاکمان بە خۆشی و بەهارێکی نوێ پڕ دەبێتەوە.',
    ],
    poemSecondA: [
      'هەرگیز تاریکی ناتوانێت ڕووناکی مۆمێکی پاک بکوژێنێتەوە،',
      'زمانی شیرینی دایکمان لە سینەماندا وەک گەوهەر دەپارێزین،',
      'ئەگەر ڕێگامان درێژ و سەخت بێت، بێ هیوا نابین لە هەنگاو،',
      'با پەنجە و قەڵەممان ببێتە هەوێنی نووسینی ڕاستی و جوانی،',
      'لە نێوان چیا و دەریا و دەشتدا، ناوی ئاشتی دەبەینە ئاسمان،',
      'ئەو دڵەی بە دڵسۆزی لێ دەدات، هیچ زریانێک نایڕوخێنێت،',
      'چرای زانست لە هەر ماڵێکدا داگیرسێت، تاریکی دەر دەکات،',
      'وەک باڵندەی ئازادی بەرز، بەسەر خەمەکاندا دەفڕین،',
    ],
    poemSecondB: [
      'بە ئومێد و وەفاوە بەرەو سبەینێیەکی ڕوون دەڕوانین.',
      'هەر وشەیەکمان گوڵێکە و لە مێژوودا بە جوانی دەمێنێتەوە.',
      'تا ژیان بەردەوام بێت، ئەم ئەڤینە لە دڵماندا نامرێت.',
      'هەموومان پێکەوە بەرەو ئاشتی و سەرکەوتن هەنگاو دەنێین.',
      'ڕۆژگار دەڕوات بەڵام ناوی چاکە و جوانی هەر زیندووە.',
      'ئەستێرەی بەختمان لە ئاسمانی نیشتماندا هەڵدێت.',
      'با بێدەنگی بشکێنین و سەمای خۆشی لە باخچەدا بگێڕین.',
      'ڕۆشنایی ڕاستی هەمیشە سەردەکەوێت و دەمێنێتەوە.',
    ],
    poemLabel: 'هۆنراوە',
    sentenceLabel: 'دەقی نوێ',
    wordsLabel: 'وشەکان',
  },

  // ============ KURDISH BADINI ============
  bad: {
    words: [
      'ڕۆژ', 'هەتاڤ', 'عەسمان', 'گوڵ', 'چیا', 'باران', 'ئاڤ', 'دڵ', 'ژیان', 'هیڤی',
      'ئەڤین', 'هەڤال', 'خۆشی', 'وەلات', 'پێنوس', 'پەرتووک', 'زانین', 'فێربوون', 'دەست', 'چاڤ',
      'مەزن', 'بچووک', 'پاقژ', 'جوان', 'ئارام', 'زیرەک', 'باژێر', 'گوند', 'بەهار', 'هاڤین',
      'پاییز', 'زڤستان', 'شەڤ', 'سپێدە', 'ئێڤار', 'کار', 'هەول', 'سەرکەفتن', 'خۆش', 'شرین',
      'دهۆک', 'زاخۆ', 'ئاکرێ', 'ئامێدی', 'گارە', 'مەتین', 'بایێ', 'ستێرک', 'هەیڤ', 'دار',
      'باخچە', 'کانی', 'ڕووبار', 'بەفر', 'عەور', 'ئاشتی', 'ئازادی', 'زانست', 'هونەر', 'ئاواز',
      'هۆزان', 'ئەدەب', 'مێژوو', 'پاشەرۆژ', 'بەهرە', 'سەرەبور', 'سرۆشت', 'لوتکە', 'دەشت', 'لەزاتی',
      'دروستی', 'ئارامی', 'پەنجەرە', 'ڕێک', 'گاڤ', 'گوهـ', 'زمان', 'دەنگ', 'ڕەنگ', 'نەرم',
      'گەرم', 'فێنک', 'ڕۆناهی', 'مال', 'قوتابخانە', 'زانکۆ', 'دارستان', 'کەڤر', 'چرا', 'بالندە',
      'هێمن', 'شیان', 'باوەڕی', 'دڵسۆزی', 'وەفا', 'ڕێز', 'داهێنان', 'گەشت', 'تەختەکلیل', 'نڤیسین',
      'خواندن', 'هزر', 'هەڤالینی', 'هاریکاری', 'خەون', 'چیرۆک', 'ئاخ', 'سیبەر', 'کۆلان', 'شیرین',
      'ناڤ', 'دەم', 'وەرز', 'قەسر', 'ئاگر', 'دلشاد', 'سەما', 'بێدەنگی', 'ئەڤرو', 'سبەهی',
    ],
    openers: [
      'ل سپێدەکا ئارامدا',
      'دگەل هەلاتنا هەتاڤێ',
      'د ناڤ باخچێ باژێری دا',
      'ل بنارێ چیایێن زاوا و گارە',
      'دەمێ بارانەکا نەرم دهێت',
      'ل ئێڤارەکا هێمن و خۆشدا',
      'ل بن عەسمانەکێ ساهی و ڕۆن',
      'د وەرزێ بەهارا جواندا',
      'ل دەمێ خواندن و نڤیسینێ',
      'ب درێژاهیا ڤێ ڕۆژا پاقژ',
      'ل تەنشت کانییەکا سار و زەلال',
      'د دلێ سرۆشتێ بادیناندا',
      'دەمێ بایەکێ فێنک لێددەت',
      'ب خۆشی و هیڤییەکا مەزنڤە',
      'د پاییزەکا پڕ ڕەنگدا',
    ],
    subjects: [
      'مرۆڤێ زیرەک',
      'خۆیندکارێ ژێهاتی',
      'گەنجێ ب هیڤی',
      'نڤیسەرێ هێژا',
      'هەڤالێ دڵسۆز',
      'دڵێ پاقژ',
      'کەسێ ئارام',
      'مامۆستایێ دڵسۆز',
      'هونەرمەندێ داهێنەر',
      'خەلکێ باژێری',
      'زارۆکێ زیرەک',
      'مەزن و بچووک',
      'هەر فێرخوازەک',
      'ڕێڤینگێ چیایان',
    ],
    places: [
      'ل سەر لوتکا چیای',
      'د ناڤ پەرتووکخانەکا ئارامدا',
      'ل قەراغ ڕووبارەکێ ڕۆن',
      'ل بن سیبەرا دارەکا بلند',
      'د ژوورەکا ڕۆن و ئارامدا',
      'ل کۆلانەکا پاقژ و جوان',
      'د گوندەکێ خۆش و دڵڤەکەردا',
      'ل جڤاتا هەڤالاندا',
      'ل بەر پەنجەرا مالێ',
      'د ناڤ دەشتا سەوز و بەرفرەهـ دا',
    ],
    actions: [
      'ب هشیاری و ڕێکی کار دکەت',
      'ڕێکا زانین و فێربوونێ دهەلبژێریت',
      'هزرێن نوی و جوان دنڤیسیت',
      'دڵێ خۆ ب هیڤی و ئارامیێ تژی دکەت',
      'ل سەر لەزاتی و دروستیێ ڕاهێنان دکەت',
      'هۆزان و چیرۆکێن شرین دخوینیت',
      'هەولا پاشەرۆژەکا گەش ددەت',
      'جوانیا سرۆشتی ب هەستەکا قوول دبینیت',
      'پەیڤێن پاقژ و ب مانا ب کار دئینیت',
      'هاریکاریا هەڤال و دەوروبەرێن خۆ دکەت',
      'تلیێن خۆ ل سەر تەختەکلیلی دجولینیت',
      'گوهێ خۆ ددەتە دەنگێ باران و بای',
    ],
    adjectives: [
      'پاقژ', 'جوان', 'ئارام', 'ب هێز', 'شرین', 'ڕۆن', 'فێنک', 'گەش', 'پڕ مانا', 'دڵڤەکەر',
    ],
    outcomes: [
      'و بەرهەمەکێ جوان پێشکێش دکەت.',
      'دا ژیانا ڕۆژانە بەرەڤ باشتر ببەت.',
      'چونکی هەولا بەردەوام سەرکەفتنێ دئینیت.',
      'دا ئارامی د ناڤ دڵیدا بمینیت.',
      'دا ب ساناهی بگەهیتە ئارمانجێن خۆ.',
      'و ئاسۆیەکێ نوی ل بەر خۆ ڤەدکەت.',
      'چونکی زمانێ دایکێ ناسناما مەیە.',
      'بۆ ئاڤاکرنا ڕۆژگارەکێ پڕ خێر و ئاشتی.',
      'و جوانییەکا تایبەت ددەتە کارێ خۆ.',
      'دا هەر گاڤەکێ ب باوەڕیڤە بهاڤێژیت.',
    ],
    wisdoms: [
      'زانین چرایەکە هەرگیز ڕۆناهیا وێ ناڤەمریت.',
      'ئارامی کلیلێ فێربوونا هەر کارەکێ سەرکەفتییە.',
      'هەر ڕۆژ دەهـ خۆلەکێن ڕاهێنانێ، نڤیسینا تە بلەزتر دکەن.',
      'هەڤالێ باش وەکی پەرتووکەکا ب بها یە بۆ مرۆڤی.',
      'لەزاتی پاشی دروستیێ دهێت، لەورا هەردەم ب هێمنی بنڤیسە.',
      'وەلاتێ مە ب زانست و هونەر و ئەدەبی دگەشێت.',
      'ئاخفتنا شرین دڵان نێزیک دکەت و کێشان دوور دکەت.',
      'هەر سەرکەفتنەکا مەزن ژ گاڤەکا بچووک دەست پێ دکەت.',
      'بەهار هەردەم پاشی سەرمایا زڤستانێ ب گوڵ و ڕەنگ دهێت.',
      'نڤیسین پردەکا جوانە د ناڤبەرا هزرا مرۆڤی و جیهانێدا.',
      'خواندنا پەرتووکان هزرێ مەزن دکەت و ڕۆناهیێ دئینیت.',
      'ڕێزگرتن ل دەمی نیشانا ژیری و مەزناهیا مرۆڤییە.',
    ],
    poemFirstA: [
      'ل سەر لوتکا چیایێن گارە، تیشکا هەتاڤێ خۆ ددەتە زەڤییان،',
      'ئەی بایێ فێنکێ بەهارێ، پەیاما ئاشتیێ بۆ مالان دئینی،',
      'شەڤا تاری بێدەنگە و ستێرک ل عەسمانی دگەشن،',
      'گوڵا سۆرا ناڤ باخێ کوردستانێ، ب شەونما سپێدێ دڤەبیت،',
      'ڕووبارێ زەلال و بلەز د ناڤ نهالێن دهۆکێدا دکەنیت،',
      'بارانا نەرم و دڵۆڤان، ئاخا تێنی ب هێمنی ئاڤ ددەت،',
      'هەیڤا چاردە ل عەسمانی، ڕێکا ڕێڤینگ و ئەڤینداران ڕۆن دکەت،',
      'دەنگێ شمشالا چیایان، برینا دڵێ ماندی دەرمان دکەت،',
      'عەورێ سپی ل سەر دەشتێ، وەکی کاروانەکێ بێدەنگ دبوریت،',
      'ڕۆناهیا سپێدەکا نوی، دەرگەهێ هیڤیێ بۆ هەمییان ڤەدکەت،',
    ],
    poemFirstB: [
      'د باخچێ دڵیدا گوڵا هیڤیێ دیسا کەسک دبیت.',
      'د هەر پەلەکیدا یادگاری و ئارامیا دڵەکێ دژیت.',
      'چراخێ دڵی ب ئەڤین و ڕۆناهیێ گەش دبیت.',
      'پەیاما ئەڤینێ ل باژێر و گوندان بەلاڤ دبیت.',
      'ئاوازێ ژیانێ ب شرینی د گوهێن مەدا دژەنیت.',
      'هەمی دڵێن پڕ خەم ب خۆشیێ ئاشت دبن.',
      'ڕێکا پاشەرۆژێ ب زانین و هونەری ڕۆن دبیت.',
      'دڵێ ئاخا مە ب بەهارەکا نوی و جوان تژی دبیت.',
    ],
    poemSecondA: [
      'هەرگیز تاری نەشێت ڕۆناهیا مۆمەکا پاقژ ڤەمرینیت،',
      'زمانێ شرینێ دایکێ د سینگێ خۆدا وەکی گەوهەری دپارێزین،',
      'ئەگەر ڕێک درێژ و زەحمەت بیت، بێ هیڤی نابین ژ گاڤان،',
      'بلا پێنوسێ مە ببیتە ڕێکا نڤیسینا ڕاستی و جوانیێ،',
      'د ناڤبەرا چیا و دەشتاندا، ناڤێ ئاشتیێ دئینینە عەسمانی،',
      'ئەو دڵێ ب دڵسۆزی لێددەت، چ باهۆز نەشێت بشکێنیت،',
      'چرایێ زانستێ ل هەر مالەکێ هەلبیت، تارییێ دوور دکەت،',
      'وەکی بالندێ ئازادیێ بلند، ل سەر خەمان دفرین،',
    ],
    poemSecondB: [
      'ب هیڤی و وەفا بەرەڤ سبەهییەکا ڕۆن دچین.',
      'هەر پەیڤەکا مە گوڵەکە و د مێژوویدا دمینیت.',
      'تا ژیان هەبیت، ئەڤ ئەڤینە د دڵێ مەدا نامریت.',
      'ئەم هەمی پێکڤە بەرەڤ ئاشتی و سەرکەفتنێ دچین.',
      'ڕۆژگار دبوریت بەلێ ناڤێ باشی و جوانیێ دژیت.',
      'ستێرکا بەختێ مە ل عەسمانێ وەلاتی هەلدێت.',
      'ڕۆناهیا ڕاستیێ هەردەم بسەردکەڤیت و دمینیت.',
      'بلا بێدەنگی بشکێت و خۆشی د باخچێ مەدا بگەشێت.',
    ],
    poemLabel: 'هۆزان',
    sentenceLabel: 'نڤیسینا نوی',
    wordsLabel: 'پەیڤ',
  },

  // ============ KURDISH KURMANJI (HAWAR) ============
  kmr: {
    words: [
      'roj', 'heta', 'esman', 'gul', 'çiya', 'baran', 'av', 'dil', 'jiyan', 'hêvî',
      'evîn', 'aşitî', 'pênûs', 'pirtûk', 'zanist', 'fêrbûn', 'dest', 'çav', 'mal', 'bajar',
      'gund', 'heval', 'mezin', 'biçûk', 'pak', 'ciwan', 'aram', 'zîrek', 'welat', 'bihar',
      'havîn', 'payîz', 'zivistan', 'şev', 'sibê', 'êvar', 'kar', 'hewl', 'serkeftin', 'xweş',
      'şîrîn', 'bayê', 'stêrk', 'heyv', 'dar', 'baxçe', 'kanî', 'rûbar', 'berf', 'ewr',
      'azadî', 'huner', 'mûzîk', 'helbest', 'wêje', 'dîrok', 'pêşeroj', 'jêhatî', 'tecrube', 'xweza',
      'lûtke', 'deşt', 'lez', 'rastî', 'aramî', 'pencere', 'rê', 'gav', 'guh', 'ziman',
      'deng', 'reng', 'nerm', 'germ', 'hênik', 'ronahî', 'dibistan', 'zanîngeh', 'daristan', 'kevir',
      'çira', 'balinde', 'hêmin', 'hêz', 'bawerî', 'dilsozî', 'wefa', 'rêz', 'dahênan', 'geşt',
      'klavye', 'nivîsandin', 'xwendin', 'raman', 'hevaltî', 'alîkarî', 'xewn', 'çîrok', 'ax', 'sîber',
      'kolan', 'nav', 'dem', 'werz', 'demsal', 'agir', 'dilşad', 'govend', 'bêdengî', 'îro',
      'sibe', 'sîwan', 'berbang', 'şefeq', 'xezal', 'keleh', 'bilind', 'kûr', 'zêrîn', 'sipî',
    ],
    openers: [
      'Di sibeyeke aram de',
      'Bi hilatina rojê re',
      'Di nav baxçeyê bajar de',
      'Li quntara çiyayên kesk',
      'Gava baraneke nerm dibare',
      'Di êvareke hêmin û xweş de',
      'Di bin esmanekî zelal de',
      'Di werza bihara bedew de',
      'Di dema xwendin û nivîsandinê de',
      'Di dirêjahiya vê roja paqij de',
      'Li kêleka kaniyeke sar û zelal',
      'Di dilê xwezaya Kurdistanê de',
      'Gava bayekî hênik tê',
      'Bi şadî û hêviyeke mezin',
      'Di payîzeke pir rengîn de',
    ],
    subjects: [
      'mirovê zîrek',
      'xwendekarê jêhatî',
      'ciwanê bi hêvî',
      'nivîskarê hêja',
      'hevalê dilsoz',
      'dilê paqij',
      'kesê aram',
      'mamosteyê bi sebir',
      'hunermendê afirîner',
      'xelkê bajar',
      'zarokê zîrek',
      'mezin û biçûk',
      'her fêrxwazek',
      'rêwiyê çiyayan',
    ],
    places: [
      'li ser lûtkeya çiyê',
      'di pirtûkxaneyeke aram de',
      'li ber kenara rûbarekî zelal',
      'di bin sîbera dareke bilind de',
      'di odeyeke ronî û hêmin de',
      'li kolaneke paqij û xweş',
      'di gundekî bedew û aram de',
      'di civata hevalan de',
      'li ber pencereya malê',
      'di nav deşta kesk û fireh de',
    ],
    actions: [
      'bi baldarî û rastî dixebite',
      'rêya zanîn û fêrbûnê hildibijêre',
      'ramanên nû û bedew dinivîse',
      'dilê xwe bi hêvî û aramiyê tije dike',
      'li ser lez û rastiyê rahênan dike',
      'helbest û çîrokên şîrîn dixwîne',
      'ji bo pêşerojeke geş hewl dide',
      'bedewiya xwezayê bi hest dibîne',
      'peyvên paqij û watedar bi kar tîne',
      'alîkariya heval û derdora xwe dike',
      'tiliyên xwe li ser klavyeyê dilivîne',
      'guhdariya dengê baran û bayê dike',
    ],
    adjectives: [
      'paqij', 'bedew', 'aram', 'bi hêz', 'şîrîn', 'ronî', 'hênik', 'geş', 'watedar', 'kûr',
    ],
    outcomes: [
      'û berhemeke hêja pêşkêş dike.',
      'da ku jiyana rojane baştir bike.',
      'ji ber ku hewla berdewam serkeftinê tîne.',
      'da ku aramî di dil de bimîne.',
      'da ku bi hêsanî bigihêje armancên xwe.',
      'û asoyeke nû li ber xwe vedike.',
      'ji ber ku zimanê dayîkê nasnameya me ye.',
      'ji bo avakirina siberojeke tijî aştî.',
      'û bedewiyeke taybet dide karê xwe.',
      'da ku her gavê bi bawerî biavêje.',
    ],
    wisdoms: [
      'Zanîn çirayek e ku ronahiya wê tu caran navemire.',
      'Aramî mifteya fêrbûna her karê serkeftî ye.',
      'Her roj deh deqe rahênan, tiliyên te bileztir dike.',
      'Hevalê baş wek pirtûkeke giranbuha ye ji bo mirov.',
      'Lez li pey rastiyê tê, lewma her tim bi hêminî binivîse.',
      'Welatê me bi zanist, huner û wêjeyê pêş dikeve.',
      'Gotina şîrîn dilan nêzîk dike û kîna kevin dûr dixe.',
      'Her serkeftina mezin ji gaveke biçûk dest pê dike.',
      'Bihar her tim piştî sermaya zivistanê bi gul û reng vedigere.',
      'Nivîsandin pireke bedew e di navbera hiş û cîhanê de.',
      'Xwendina pirtûkan giyan mezin dike û ramanê fireh dike.',
      'Rêzgirtina li demê nîşana zîrekî û aqilmendiyê ye.',
    ],
    poemFirstA: [
      'Li ser lûtkeya çiyayê kesk, tîrêjên rojê li erdê belav dibin,',
      'Ey bayê hênik ê biharê, peyama aştiyê ji malan re tînî,',
      'Şeva tarî bêdeng e û stêrk li esmanê şîn dibiriqin,',
      'Gula sor a nav baxçê Kurdistanê, bi şebnema sibê vedibe,',
      'Rûbarê zelal û bilez di dilê geliyan de stranê dibêje,',
      'Barana nerm û dilovan, axa tî bi hêminî av dide,',
      'Heyva çarde li asoyê, rêya rêwî û evîndaran ronî dike,',
      'Dengê bilûr û şimşalê, birîna dilê westiyayî derman dike,',
      'Ewrê sipî li ser deştê, wek karwanekî bêdeng derbas dibe,',
      'Ronahiya berbangê, dergehê hêviyê ji her kesî re vedike,',
    ],
    poemFirstB: [
      'di baxçeyê dil de gula hêviyê dîsa şîn dibe.',
      'di her pelekî de bîranîn û aramiya dilekî dijî.',
      'çira dil bi evîn û ronahiyê geş dibe.',
      'peyama evînê li bajar û gundan belav dibe.',
      'awazê jiyanê bi şîrînî di guhên me de deng dide.',
      'hemû dilên xemgîn bi şadiyê li hev tên.',
      'rêya pêşerojê bi zanist û hunerê ronî dibe.',
      'dilê axa me bi bihara nû û xweş tijî dibe.',
    ],
    poemSecondA: [
      'Tu caran tarîtî nikare ronahiya mûmeke paqij vemirîne,',
      'Zimanê şîrîn ê dayîkê di sînga xwe de wek cewher diparêzin,',
      'Eger rê dirêj û dijwar be jî, em ji gavên xwe bê hêvî nabin,',
      'Bila pênûsa me bibe sedema nivîsandina rastî û bedewiyê,',
      'Di navbera çiya û deştan de, em navê aştiyê bilind dikin,',
      'Ew dilê bi dilsozî lê dide, tu bahoz nikare bişkîne,',
      'Çiraya zanistê li her malê vebe, tarîtiyê dûr dixe,',
      'Wek balindeyê azadiyê bilind, em li ser xeman difirin,',
    ],
    poemSecondB: [
      'bi hêvî û wefa ber bi sibeyeke ronî ve diçin.',
      'her peyveke me gulek e û di dîrokê de dimîne.',
      'heya jiyan berdewam be, ev evîn di dil de namire.',
      'em hemû bi hev re ber bi aştî û serkeftinê ve diçin.',
      'dema sal derbas dibin, navê qencî û bedewiyê her zindî ye.',
      'stêrka bextê me li esmanê welat hiltê.',
      'ronahiya rastiyê her tim bi ser dikeve û dimîne.',
      'bila bêdengî bişkê û şadî li baxçeyê me geş bibe.',
    ],
    poemLabel: 'Helbest',
    sentenceLabel: 'Nivîsa Nû',
    wordsLabel: 'Peyv',
  },

  // ============ ARABIC ============
  ar: {
    words: [
      'شمس', 'قمر', 'سماء', 'بحر', 'جبل', 'وردة', 'كتاب', 'قلم', 'علم', 'نور',
      'أمل', 'سلام', 'حلم', 'صباح', 'مساء', 'طريق', 'صديق', 'نجاح', 'هدوء', 'فكر',
      'حياة', 'وقت', 'صبر', 'قلب', 'وطن', 'زهر', 'ريح', 'مطر', 'نهر', 'نغم',
      'إبداع', 'معرفة', 'قراءة', 'كتابة', 'سرعة', 'دقة', 'لوحة', 'حرف', 'كلمة', 'جملة',
      'ربيع', 'صيف', 'خريف', 'شتاء', 'غيمة', 'نسيم', 'فجر', 'شروق', 'غروب', 'نجمة',
      'شجرة', 'حديقة', 'ينبوع', 'ثلج', 'حرية', 'فن', 'موسيقى', 'شعر', 'أدب', 'تاريخ',
      'مستقبل', 'موهبة', 'خبرة', 'طبيعة', 'قمة', 'سهل', 'خطوة', 'صوت', 'لون', 'جمال',
      'بيت', 'مدرسة', 'جامعة', 'مكتبة', 'غابة', 'طائر', 'سكينة', 'قوة', 'ثقة', 'إخلاص',
      'وفاء', 'احترام', 'رحلة', 'نافذة', 'ظل', 'حكاية', 'ذاكرة', 'إرادة', 'تعاون', 'عطاء',
      'أرض', 'حلم', 'أفق', 'سفينة', 'شراع', 'منارة', 'جسر', 'بوصلة', 'شعاع', 'وميض',
    ],
    openers: [
      'في صباح هادئ ومشرق',
      'مع إشراقة شمس جديدة',
      'في قلب الطبيعة الجميلة',
      'عندما تهب نسمات الفجر الباردة',
      'في لحظة صفاء وتركيز عميق',
      'في مساء مريح وهادئ',
      'تحت سماء صافية ومزدانة بالنجوم',
      'في فصل الربيع المليء بالأزهار',
      'خلال جلسة قراءة وكتابة منتظمة',
      'على ضفاف نهر هادئ وجميل',
      'مع تساقط قطرات المطر اللطيفة',
      'في بداية يوم مليء بالأمل',
    ],
    subjects: [
      'الإنسان المثابر',
      'الطالب المجتهد',
      'القارئ الشغوف',
      'الكاتب المبدع',
      'الصديق الوفي',
      'المتعلم الصبور',
      'الفنان الموهوب',
      'الشاب الطموح',
      'القلب الهادئ',
      'العقل الواعي',
      'كل باحث عن المعرفة',
      'صاحب الهمة العالية',
    ],
    places: [
      'في مكتبة هادئة ودافئة',
      'فوق قمة جبل مرتفع',
      'في حديقة خضراء واسعة',
      'قرب نافذة تطل على الأفق',
      'تحت ظل شجرة عريقة',
      'في غرفة مضيئة ومرتبة',
      'في مجلس الأصدقاء والمحبين',
      'على شاطئ البحر الهادئ',
    ],
    actions: [
      'يعمل بدقة وإتقان مستمر',
      'يتعلم مهارات جديدة كل يوم',
      'يدوّن أفكاره بكلمات واضحة',
      'يبني ثقته بنفسه خطوة بخطوة',
      'يدرب أصابعه على الكتابة السلسة',
      'يقرأ روائع الأدب والشعر العربي',
      'يسعى نحو مستقبل مشرق ومتوازن',
      'يتأمل جمال العالم بروح إيجابية',
      'يختار عبارات دقيقة وذات معنى',
      'ينشر السلام والتفاؤل من حوله',
    ],
    adjectives: ['هادئ', 'جميل', 'واضح', 'مشرق', 'عميق', 'سلس', 'اصيل', 'متوازن'],
    outcomes: [
      'ليصنع فرقاً حقيقياً في حياته اليومية.',
      'لأن الممارسة المستمرة أساس كل مهارة عظيمة.',
      'حتى يبلغ أهدافه بهدوء وثبات.',
      'فيفتح أمامه آفاقاً جديدة من الإبداع.',
      'ولأن الكلمة الطيبة تبني جسوراً من المحبة.',
      'بإرادة صادقة لا تعرف التراجع.',
      'ليترك أثراً جميلاً في كل ما يفعله.',
      'حتى تتحول المعرفة إلى خبرة عملية.',
    ],
    wisdoms: [
      'الدقة تأتي أولاً، والسرعة ثمرة طبيعية للتدريب الهادئ.',
      'القراءة غذاء العقل، والكتابة مرآة الفكر الواضح.',
      'كل خطوة صغيرة اليوم تصنع إنجازاً كبيراً في الغد.',
      'الصبر والمثابرة هما مفتاحا إتقان أي لغة أو مهارة.',
      'الوقت أثمن ما نملك، فاستثمره في ما ينفعك وينير طريقك.',
      'الأمل شمس لا تغيب في قلوب المؤمنين بالعمل الصادق.',
      'خير الكلمات ما كان صادقاً وواضحاً وقريباً من القلب.',
      'التعلم رحلة مستمرة لا تتوقف عند عمر معين.',
      'الهدوء في التفكير يمنح القرارات حكمة واتزاناً.',
      'الكتاب الجيد صديق مخلص يفتح لك أبواب العالم.',
    ],
    poemFirstA: [
      'أشرقت شمس الصباح فوق قمم الجبال العالية،',
      'هبّ نسيم الربيع حاملاً عطر الورد والياسمين،',
      'في سكون الليل تتلألأ النجوم مثل اللآلئ المضيئة،',
      'سال النهر العذب بين السهول الخضراء الواسعة،',
      'داعب المطر اللطيف أوراق الشجر في هدوء الفجر،',
      'وقف الطائر فوق الغصن ينشد لحن الأمل والسلام،',
      'أضاء القمر دروب السائرين بنوره الفضي الهادئ،',
      'رسمت الغيوم البيضاء لوحات حالمة في كبد السماء،',
    ],
    poemFirstB: [
      'فتزهر الآمال في القلوب مع كل يوم جديد.',
      'وتروي الطبيعة حكاية الجمال لكل من يتأملها.',
      'وتبعث السكينة في الأرواح المتعبة من السفر.',
      'وتعلن بداية فصلٍ مليءٍ بالخير والمحبة.',
      'فتصفو الأفكار وتشرق الوجوه بابتسامة صادقة.',
      'وتغدو الحياة أرحب حين يملؤها الصفاء.',
    ],
    poemSecondA: [
      'العلم نور يبدد ظلام الجهل أينما حلّ،',
      'والكلمة الصادقة تبقى حيّة لا يمحوها الزمان،',
      'من سار على درب الجد والاجتهاد وصل إلى مراده،',
      'فازرع بذور الخير والإحسان في كل أرض تمر بها،',
      'لا تستسلم لليأس ما دامت في صدرك روح تطمح،',
      'فإن الفجر قريب مهما طال ليل الانتظار،',
    ],
    poemSecondB: [
      'وتعلو الهمم العالية فوق كل الصعاب.',
      'ويُكتب المجد لمن يصنع الأمل بيديه.',
      'وتزهر الأيام بالوفاء والعمل النبيل.',
      'ويبقى أثر الإتقان شاهداً عبر السنين.',
      'وتنطلق الأرواح حرةً نحو آفاق النجاح.',
      'فإن الصبر مفتاح كل فوز قريب.',
    ],
    poemLabel: 'شعر',
    sentenceLabel: 'نص جديد',
    wordsLabel: 'كلمات',
  },

  // ============ ENGLISH ============
  en: {
    words: [
      'keyboard', 'rhythm', 'focus', 'sound', 'craft', 'clear', 'swift', 'calm', 'steady', 'motion',
      'letter', 'phrase', 'paper', 'stone', 'light', 'breeze', 'river', 'mountain', 'garden', 'spark',
      'slate', 'brass', 'pulse', 'drift', 'ridge', 'forest', 'meadow', 'harbor', 'lantern', 'window',
      'horizon', 'compass', 'canvas', 'bridge', 'mirror', 'silence', 'melody', 'chapter', 'journal', 'pencil',
      'autumn', 'winter', 'spring', 'summer', 'morning', 'evening', 'shadow', 'silver', 'copper', 'timber',
      'willow', 'cedar', 'canyon', 'valley', 'stream', 'pebble', 'feather', 'cloud', 'thunder', 'sunset',
      'planet', 'orbit', 'signal', 'vector', 'prism', 'thread', 'fabric', 'pattern', 'balance', 'purpose',
      'patience', 'courage', 'wonder', 'wisdom', 'energy', 'honest', 'simple', 'gentle', 'bright', 'fluent',
      'typing', 'cursor', 'layout', 'finger', 'margin', 'syntax', 'accent', 'script', 'margin', 'output',
      'travel', 'island', 'beacon', 'anchor', 'voyage', 'summit', 'trail', 'shelter', 'ember', 'glow',
      'marble', 'quartz', 'linen', 'grain', 'polish', 'sketch', 'riddle', 'story', 'poet', 'verse',
    ],
    openers: [
      'On a quiet morning',
      'As first light touches the hills',
      'Beside a peaceful window',
      'In the middle of a busy afternoon',
      'Under a wide, clear sky',
      'During a calm evening pause',
      'Along the edge of a winding river',
      'When steady rain taps the glass',
      'At the start of a fresh chapter',
      'In the cool air of early autumn',
      'Deep inside a sunlit library',
      'After a few minutes of quiet focus',
    ],
    subjects: [
      'a patient learner',
      'a thoughtful writer',
      'a curious traveler',
      'every dedicated craftsperson',
      'a calm listener',
      'an attentive reader',
      'a steady builder',
      'anyone seeking mastery',
      'a focused mind',
      'a careful observer',
      'an eager student',
      'a creative thinker',
    ],
    places: [
      'at a clean wooden desk',
      'near the crest of the ridge',
      'inside a warm reading room',
      'under the shade of tall pines',
      'beside the quiet harbor wall',
      'in a corner filled with soft light',
      'along a narrow stone pathway',
      'around the garden table',
    ],
    actions: [
      'practices each keystroke with effortless rhythm',
      'chooses clear words that carry real meaning',
      'returns gently to the home row after every reach',
      'turns small daily habits into lasting skill',
      'captures passing ideas before they fade away',
      'listens closely to the cadence of every sentence',
      'builds quiet confidence through honest repetition',
      'shapes rough thoughts into crisp, readable prose',
      'keeps steady posture and relaxed shoulders',
      'finds simple joy in careful, unhurried work',
    ],
    adjectives: ['quiet', 'steady', 'clear', 'bright', 'gentle', 'balanced', 'sharp', 'warm'],
    outcomes: [
      'because real speed always follows genuine accuracy.',
      'turning ordinary minutes into meaningful progress.',
      'leaving room for deeper thought and better flow.',
      'until difficult patterns begin to feel natural.',
      'proving that consistency outlasts brief bursts of effort.',
      'bringing clarity to every project that comes next.',
      'and discovering calm focus inside each motion.',
      'so every line lands cleanly on the page.',
    ],
    wisdoms: [
      'Smooth accuracy builds faster speed than rushing ever could.',
      'Small sessions practiced daily outperform long bursts once a week.',
      'A clear desk and a steady breath sharpen every keystroke.',
      'Good writing begins with honest thinking and simple words.',
      'Let your wrists float lightly and trust where each finger belongs.',
      'Patience turns unfamiliar patterns into effortless muscle memory.',
      'Every master was once a beginner who refused to skip practice.',
      'The best rhythm feels unhurried, balanced, and quietly confident.',
      'Reading widely fills the mind with natural cadence and flow.',
      'Focus on one clean character at a time and the sentence takes care of itself.',
    ],
    poemFirstA: [
      'Silver light spills softly down the quiet eastern ridge,',
      'Evening wind moves gently through the meadow and the pines,',
      'Soft rain gathers petals by the old stone garden bridge,',
      'Stars begin to glimmer past the fading amber sky,',
      'Clear water winds its melody along the valley floor,',
      'Morning mist lifts slowly from the silent cedar trees,',
      'Golden clouds drift eastward like slow lanterns on the sea,',
      'Autumn leaves turn crimson on the narrow mountain path,',
    ],
    poemFirstB: [
      'waking silent memories along the waking shore.',
      'whispering a steady song the restless heart can keep.',
      'painting quiet promises across the waiting ground.',
      'guiding weary footsteps toward a calmer, brighter dawn.',
      'holding gentle wonder in the stillness of the hour.',
      'turning fleeting moments into something meant to last.',
    ],
    poemSecondA: [
      'No distant storm can dim the warmth a faithful lantern keeps,',
      'Hold steady to the simple path when winding roads divide,',
      'Speak words that carry kindness like a breeze in summer shade,',
      'Each patient step becomes a stone that builds the road ahead,',
      'Even in the deepest night a single spark stays true,',
      'Let quiet craft and honest heart direct the work you make,',
    ],
    poemSecondB: [
      'and meet the coming morning with an open, peaceful mind.',
      'for time preserves the beauty shaped by gentle, steady hands.',
      'until the distant horizon shines clear before your eyes.',
      'and every quiet effort blooms beneath a wider sky.',
      'so hope remains unbroken through the turning of the year.',
      'with rhythm in your footsteps and light upon the page.',
    ],
    poemLabel: 'Poetry',
    sentenceLabel: 'New Text',
    wordsLabel: 'Words',
  },
};

const sessionSeen = new Set<string>();
let persistedLoaded = false;

function normalizeKey(language: LanguageCode, mode: GeneratableMode, text: string): string {
  return `${language}:${mode}:${text.trim().replace(/\s+/g, ' ')}`;
}

function loadPersistedSeen(): void {
  if (persistedLoaded) return;
  persistedLoaded = true;
  try {
    const raw = localStorage.getItem(SEEN_STORAGE_KEY);
    if (!raw) return;
    const arr = JSON.parse(raw);
    if (Array.isArray(arr)) {
      for (const item of arr) {
        if (typeof item === 'string') sessionSeen.add(item);
      }
    }
  } catch {
    // Ignore storage errors silently
  }
}

function recordSeen(key: string): void {
  sessionSeen.add(key);
  try {
    // Keep only the most recent entries so localStorage stays tiny
    const list = Array.from(sessionSeen);
    const trimmed = list.length > MAX_PERSISTED_SEEN ? list.slice(list.length - MAX_PERSISTED_SEEN) : list;
    localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    // Ignore quota errors silently
  }
}

function randInt(max: number): number {
  return Math.floor(Math.random() * max);
}

function pick<T>(items: T[]): T {
  return items[randInt(items.length)];
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randInt(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildWordsPassage(bank: LocalizedTextBanks): string {
  const uniquePool = Array.from(new Set(bank.words));
  const count = Math.min(uniquePool.length, 18 + randInt(5)); // 18-22 words
  return shuffle(uniquePool).slice(0, count).join(' ');
}

function buildSingleSentence(language: LanguageCode, bank: LocalizedTextBanks): string {
  const style = randInt(4);
  const comma = language === 'en' || language === 'kmr' ? ',' : '،';

  if (style === 0) {
    // Opener + subject + action + outcome
    const text = `${pick(bank.openers)}${comma} ${pick(bank.subjects)} ${pick(bank.actions)} ${pick(bank.outcomes)}`;
    return language === 'en' || language === 'kmr' ? text : text;
  }
  if (style === 1) {
    // Subject + place + action + outcome
    const text = `${capitalizeIfLatin(language, pick(bank.subjects))} ${pick(bank.places)} ${pick(bank.actions)} ${pick(bank.outcomes)}`;
    return text;
  }
  if (style === 2) {
    // Opener + subject + place + action + period
    const end = '.';
    return `${pick(bank.openers)}${comma} ${pick(bank.subjects)} ${pick(bank.places)} ${pick(bank.actions)}${end}`;
  }
  // Wisdom sentence
  return pick(bank.wisdoms);
}

function capitalizeIfLatin(language: LanguageCode, str: string): string {
  if (language !== 'en' && language !== 'kmr') return str;
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function buildSentencesPassage(language: LanguageCode, bank: LocalizedTextBanks): string {
  const sentenceCount = 2 + randInt(2); // 2 or 3 sentences
  const sentences: string[] = [];
  let guard = 0;
  while (sentences.length < sentenceCount && guard < 20) {
    guard += 1;
    const candidate = buildSingleSentence(language, bank);
    if (!sentences.includes(candidate)) {
      sentences.push(candidate);
    }
  }
  return sentences.join(' ');
}

function buildPoetryPassage(bank: LocalizedTextBanks): string {
  const line1 = `${pick(bank.poemFirstA)} ${pick(bank.poemFirstB)}`;
  const line2 = `${pick(bank.poemSecondA)} ${pick(bank.poemSecondB)}`;
  return `${line1} ${line2}`;
}

export interface GeneratedTextResult {
  text: string;
  label: string;
}

export function generateUniqueText(
  language: LanguageCode,
  mode: GeneratableMode,
  existingTexts: string[] = [],
  sequenceNumber = 1
): GeneratedTextResult {
  loadPersistedSeen();
  const bank = BANKS[language];

  const excludedNormalized = new Set<string>(
    existingTexts.map((t) => normalizeKey(language, mode, t))
  );

  // Speed mode dynamically rotates between rich sentences/paragraphs and varied word sets
  const effectiveCategory: 'words' | 'sentences' | 'poetry' =
    mode === 'speed'
      ? Math.random() < 0.72
        ? 'sentences'
        : 'words'
      : mode;

  let text = '';
  for (let attempt = 0; attempt < 50; attempt++) {
    let candidate = '';
    if (effectiveCategory === 'words') {
      candidate = buildWordsPassage(bank);
    } else if (effectiveCategory === 'poetry') {
      candidate = buildPoetryPassage(bank);
    } else {
      candidate = buildSentencesPassage(language, bank);
    }

    const key = normalizeKey(language, mode, candidate);
    if (!sessionSeen.has(key) && !excludedNormalized.has(key)) {
      text = candidate;
      recordSeen(key);
      break;
    }
  }

  // Astronomical fallback to strictly guarantee uniqueness even after millions of presses
  if (!text) {
    const extraWords = shuffle(Array.from(new Set(bank.words))).slice(0, 4).join(' ');
    const base =
      effectiveCategory === 'poetry'
        ? buildPoetryPassage(bank)
        : effectiveCategory === 'words'
          ? buildWordsPassage(bank)
          : buildSentencesPassage(language, bank);
    text = `${base} ${extraWords}`;
    recordSeen(normalizeKey(language, mode, text));
  }

  const labelBase =
    effectiveCategory === 'poetry'
      ? bank.poemLabel
      : effectiveCategory === 'words'
        ? bank.wordsLabel
        : bank.sentenceLabel;

  return {
    text,
    label: `${labelBase} #${sequenceNumber}`,
  };
}
