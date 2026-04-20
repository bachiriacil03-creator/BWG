/* ═══════════════════════════════════════════════════════════════════
   BWG – BetaWebGuide | script.js
   Pure Vanilla JS — no dependencies, no frameworks
   ═══════════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════════
   1. TRANSLATIONS (i18n)
   ═══════════════════════════════════════════════════════════════════ */
const i18n = {
  en: {
    logoSub:          "BetaWebGuide",
    copyright:        "All rights reserved to Bachiri Acil & Beta Club 2026",
    heroBadge:        "Interactive Learning",
    heroDesc:         "Your beginner-friendly playground for HTML, CSS, and VS Code extensions.",
    htmlCardDesc:     "Tags & Attributes",
    cssCardDesc:      "Properties & Selectors",
    extLabel:         "VS Code Ext.",
    extCardDesc:      "Must-have tools",
    tagsTitle:        "Tags Explorer",
    htmlSubtitle:     "Click any tag to explore and edit it live",
    propsTitle:       "Properties Explorer",
    cssSubtitle:      "Tweak values and see instant visual changes",
    extPageTitle:     "Collection",
    extSubtitle:      "Essential extensions to supercharge your workflow",
    searchPlaceholder:"Search…",
    editorLabel:      "LIVE EDITOR",
    selectHint:       "← Select a tag to start exploring",
    previewLabel:     "Live Preview",
    generatedCode:    "GENERATED CODE",
    demoText:         "Hello, CSS!",
    noResults:        "No results found.",
  },
  ar: {
    logoSub:          "دليل الويب للمبتدئين",
    copyright:        "جميع الحقوق محفوظة لباشيري عقيل ونادي بيتا 2026",
    heroBadge:        "تعلّم تفاعلي",
    heroDesc:         "ملعبك التعليمي لتعلّم HTML وCSS وإضافات VS Code.",
    htmlCardDesc:     "الوسوم والسمات",
    cssCardDesc:      "الخصائص والمحددات",
    extLabel:         "إضافات VS Code",
    extCardDesc:      "أدوات أساسية",
    tagsTitle:        "مستكشف الوسوم",
    htmlSubtitle:     "انقر على أي وسم لاستكشافه وتعديله مباشرةً",
    propsTitle:       "مستكشف الخصائص",
    cssSubtitle:      "غيّر القيم وشاهد التغييرات فوراً",
    extPageTitle:     "المجموعة",
    extSubtitle:      "إضافات أساسية لتطوير سير عملك",
    searchPlaceholder:"بحث…",
    editorLabel:      "المحرر المباشر",
    selectHint:       "اختر وسمًا للبدء ←",
    previewLabel:     "معاينة مباشرة",
    generatedCode:    "الكود المُوّلَد",
    demoText:         "مرحباً، CSS!",
    noResults:        "لا توجد نتائج.",
  }
};

let currentLang = "en";

/** Apply translations to all [data-i18n] elements */
function applyTranslations() {
  const dict = i18n[currentLang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  // Placeholders
  document.querySelectorAll("[data-placeholder-i18n]").forEach(el => {
    const key = el.dataset.placeholderI18n;
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });
  // Rebuild lists in case descriptions need refresh
  renderHTMLList();
  renderCSSList();
}

/* ═══════════════════════════════════════════════════════════════════
   2. NAVIGATION
   ═══════════════════════════════════════════════════════════════════ */
const PAGES = ["home", "html", "css", "extensions"];

function navigate(target) {
  PAGES.forEach(p => {
    const el = document.getElementById(`page-${p}`);
    if (el) el.classList.remove("active");
  });
  const targetEl = document.getElementById(`page-${target}`);
  if (targetEl) {
    targetEl.classList.add("active");
    window.scrollTo(0, 0);
  }
}

/* ═══════════════════════════════════════════════════════════════════
   3. THEME TOGGLE
   ═══════════════════════════════════════════════════════════════════ */
const themeToggle = document.getElementById("themeToggle");
const themeIcon   = themeToggle.querySelector(".material-icons-round");

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "light_mode" : "dark_mode";
  localStorage.setItem("bwg-theme", theme);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  setTheme(current === "dark" ? "light" : "dark");
});

// Restore saved theme
const savedTheme = localStorage.getItem("bwg-theme") || "dark";
setTheme(savedTheme);

/* ═══════════════════════════════════════════════════════════════════
   4. LANGUAGE TOGGLE
   ═══════════════════════════════════════════════════════════════════ */
const langToggle = document.getElementById("langToggle");
const langLabel  = document.getElementById("langLabel");

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  langLabel.textContent = currentLang === "en" ? "AR" : "EN";
  document.documentElement.lang = currentLang;
  document.documentElement.dir  = currentLang === "ar" ? "rtl" : "ltr";
  applyTranslations();
  // Re-render CSS demo text
  const demoBox = document.getElementById("cssDemoBox");
  if (demoBox) demoBox.querySelector("span").textContent = i18n[currentLang].demoText;
});

/* ═══════════════════════════════════════════════════════════════════
   5. HTML TAGS DATA
   ═══════════════════════════════════════════════════════════════════ */
const htmlTags = [
  {
    tag: "input",
    desc: { en: "Creates an interactive control for forms — text boxes, checkboxes, buttons, etc.", ar: "ينشئ عنصر تحكم تفاعلي للنماذج — حقول نص، خانات اختيار، أزرار، إلخ." },
    attrs: [
      { name: "type",        type: "select", options: ["text","password","email","number","checkbox","radio","file","range","color","date"], default: "text",        desc: { en: "Defines the kind of input control.", ar: "يحدد نوع عنصر التحكم." } },
      { name: "placeholder", type: "text",   default: "Type here…",    desc: { en: "Hint text shown inside the field when empty.", ar: "نص توجيهي يظهر داخل الحقل عندما يكون فارغاً." } },
      { name: "value",       type: "text",   default: "",              desc: { en: "The initial/current value of the input.", ar: "القيمة الأولية أو الحالية للحقل." } },
      { name: "disabled",    type: "select", options: ["false","true"], default: "false", desc: { en: "When true, the input cannot be interacted with.", ar: "عندما تكون true لا يمكن التفاعل مع الحقل." } },
    ],
    build: (v) => {
      const disabled = v.disabled === "true" ? " disabled" : "";
      return `<input type="${v.type}" placeholder="${v.placeholder}" value="${v.value}"${disabled} style="padding:8px 12px;font-size:1rem;border:2px solid #5b8dee;border-radius:8px;outline:none;" />`;
    }
  },
  {
    tag: "button",
    desc: { en: "A clickable button that triggers actions in forms or JavaScript.", ar: "زر قابل للنقر يُشغّل الإجراءات في النماذج أو JavaScript." },
    attrs: [
      { name: "label",    type: "text",   default: "Click Me",  desc: { en: "The text displayed on the button.", ar: "النص المعروض على الزر." } },
      { name: "type",     type: "select", options: ["button","submit","reset"], default: "button", desc: { en: "Determines the button's behaviour in a form.", ar: "يحدد سلوك الزر داخل النموذج." } },
      { name: "disabled", type: "select", options: ["false","true"], default: "false", desc: { en: "Prevents the button from being clicked when true.", ar: "يمنع النقر على الزر عندما تكون true." } },
    ],
    build: (v) => {
      const disabled = v.disabled === "true" ? " disabled" : "";
      return `<button type="${v.type}"${disabled} style="padding:10px 24px;font-size:1rem;border:none;border-radius:8px;background:#5b8dee;color:#fff;cursor:pointer;">${v.label}</button>`;
    }
  },
  {
    tag: "img",
    desc: { en: "Embeds an image into the page. Always use the alt attribute for accessibility.", ar: "يُضمّن صورة داخل الصفحة. استخدم دائماً سمة alt للإتاحة." },
    attrs: [
      { name: "src",    type: "text",   default: "https://picsum.photos/200/150", desc: { en: "URL of the image to display.", ar: "رابط الصورة المراد عرضها." } },
      { name: "alt",    type: "text",   default: "A sample image",                desc: { en: "Alternative text — shown when image fails to load and read by screen readers.", ar: "نص بديل يُعرض عند فشل تحميل الصورة ويقرأه قارئ الشاشة." } },
      { name: "width",  type: "text",   default: "200",  desc: { en: "Width in pixels (or use CSS for flexibility).", ar: "العرض بالبكسل (أو استخدم CSS للمرونة)." } },
      { name: "height", type: "text",   default: "150",  desc: { en: "Height in pixels.", ar: "الارتفاع بالبكسل." } },
    ],
    build: (v) => `<img src="${v.src}" alt="${v.alt}" width="${v.width}" height="${v.height}" style="border-radius:8px;display:block;" />`
  },
  {
    tag: "a",
    desc: { en: "Creates a hyperlink — a clickable link to another URL, page section, or file.", ar: "ينشئ رابطاً تشعبياً — رابطاً قابلاً للنقر نحو URL آخر أو قسم من الصفحة أو ملف." },
    attrs: [
      { name: "href",   type: "text",   default: "https://example.com", desc: { en: "The destination URL of the link.", ar: "عنوان URL الوجهة للرابط." } },
      { name: "label",  type: "text",   default: "Visit Example",       desc: { en: "The visible text of the link.", ar: "النص المرئي للرابط." } },
      { name: "target", type: "select", options: ["_self","_blank","_parent","_top"], default: "_blank", desc: { en: "_blank opens in a new tab; _self opens in the same tab.", ar: "_blank يفتح في تبويب جديد؛ _self يفتح في نفس التبويب." } },
    ],
    build: (v) => `<a href="${v.href}" target="${v.target}" style="color:#5b8dee;font-size:1rem;text-decoration:underline;">${v.label}</a>`
  },
  {
    tag: "div",
    desc: { en: "A generic container with no visual meaning — used to group and style elements.", ar: "حاوية عامة بلا معنى بصري — تُستخدم لتجميع العناصر وتنسيقها." },
    attrs: [
      { name: "text",       type: "text",   default: "I am a div container", desc: { en: "Content inside the div.", ar: "المحتوى داخل الـ div." } },
      { name: "background", type: "text",   default: "#5b8dee",              desc: { en: "Background colour (any CSS colour value).", ar: "لون الخلفية (أي قيمة لون CSS)." } },
      { name: "padding",    type: "text",   default: "20px",                 desc: { en: "Inner spacing around the content.", ar: "المسافة الداخلية حول المحتوى." } },
      { name: "borderRadius",type:"text",   default: "8px",                  desc: { en: "Rounds the corners of the box.", ar: "يجعل زوايا الصندوق دائرية." } },
    ],
    build: (v) => `<div style="background:${v.background};padding:${v.padding};border-radius:${v.borderRadius};color:#fff;font-size:1rem;display:inline-block;">${v.text}</div>`
  },
  {
    tag: "form",
    desc: { en: "A container that collects user input and sends it to a server (or handles it with JS).", ar: "حاوية تجمع مدخلات المستخدم وترسلها إلى خادم (أو تُعالجها بـ JS)." },
    attrs: [
      { name: "inputLabel",  type: "text",   default: "Your name",     desc: { en: "Placeholder text for the text input.", ar: "النص التوجيهي لحقل الإدخال النصي." } },
      { name: "buttonLabel", type: "text",   default: "Submit",        desc: { en: "The submit button's text.", ar: "نص زر الإرسال." } },
      { name: "action",      type: "text",   default: "#",             desc: { en: "URL where the form data is sent.", ar: "عنوان URL الذي تُرسل إليه بيانات النموذج." } },
      { name: "method",      type: "select", options: ["get","post"],   default: "get", desc: { en: "GET appends data to the URL; POST sends it in the request body.", ar: "GET يُلحق البيانات بالـ URL؛ POST يرسلها في جسم الطلب." } },
    ],
    build: (v) => `<form action="${v.action}" method="${v.method}" style="display:flex;flex-direction:column;gap:10px;font-size:1rem;" onsubmit="event.preventDefault()"><input type="text" placeholder="${v.inputLabel}" style="padding:8px 12px;border:2px solid #5b8dee;border-radius:8px;outline:none;font-size:1rem;" /><button type="submit" style="padding:9px 20px;background:#5b8dee;color:#fff;border:none;border-radius:8px;cursor:pointer;">${v.buttonLabel}</button></form>`
  },
  {
    tag: "p",
    desc: { en: "Defines a paragraph of text — the most common way to add readable content.", ar: "يحدد فقرة نصية — الطريقة الأكثر شيوعاً لإضافة محتوى قابل للقراءة." },
    attrs: [
      { name: "text",      type: "text", default: "This is a paragraph of text in HTML.", desc: { en: "The text content of the paragraph.", ar: "المحتوى النصي للفقرة." } },
      { name: "color",     type: "text", default: "#333",  desc: { en: "Text colour.", ar: "لون النص." } },
      { name: "fontSize",  type: "text", default: "1rem",  desc: { en: "Font size (e.g. 1rem, 18px).", ar: "حجم الخط (مثل 1rem أو 18px)." } },
    ],
    build: (v) => `<p style="color:${v.color};font-size:${v.fontSize};max-width:320px;line-height:1.6;">${v.text}</p>`
  },
  {
    tag: "h1 – h6",
    desc: { en: "Heading elements: h1 is the largest/most important, h6 is the smallest.", ar: "عناصر العناوين: h1 هو الأكبر والأهم، وh6 هو الأصغر." },
    attrs: [
      { name: "level", type: "select", options: ["1","2","3","4","5","6"], default: "1", desc: { en: "Heading level — 1 is biggest, 6 is smallest.", ar: "مستوى العنوان — 1 هو الأكبر، 6 هو الأصغر." } },
      { name: "text",  type: "text",   default: "Hello World!",           desc: { en: "The heading text.", ar: "نص العنوان." } },
      { name: "color", type: "text",   default: "#111",                   desc: { en: "Text colour.", ar: "لون النص." } },
    ],
    build: (v) => `<h${v.level} style="color:${v.color};">${v.text}</h${v.level}>`
  },
  {
    tag: "ul / ol / li",
    desc: { en: "ul = unordered list (bullets), ol = ordered list (numbers), li = list item.", ar: "ul = قائمة غير مرتبة (نقاط)، ol = قائمة مرتبة (أرقام)، li = عنصر القائمة." },
    attrs: [
      { name: "type",  type: "select", options: ["ul","ol"], default: "ul", desc: { en: "Choose between unordered (bullets) and ordered (numbers).", ar: "اختر بين غير المرتبة (نقاط) والمرتبة (أرقام)." } },
      { name: "item1", type: "text",   default: "First item",  desc: { en: "First list item.", ar: "العنصر الأول في القائمة." } },
      { name: "item2", type: "text",   default: "Second item", desc: { en: "Second list item.", ar: "العنصر الثاني في القائمة." } },
      { name: "item3", type: "text",   default: "Third item",  desc: { en: "Third list item.", ar: "العنصر الثالث في القائمة." } },
    ],
    build: (v) => `<${v.type} style="padding-left:24px;font-size:1rem;line-height:1.9;"><li>${v.item1}</li><li>${v.item2}</li><li>${v.item3}</li></${v.type}>`
  },
  {
    tag: "table",
    desc: { en: "Displays data in rows and columns. thead = header, tbody = body, tr = row, td = cell.", ar: "يعرض البيانات في صفوف وأعمدة. thead = الرأس، tbody = الجسم، tr = صف، td = خلية." },
    attrs: [
      { name: "col1", type: "text", default: "Name",   desc: { en: "Header for column 1.", ar: "رأس العمود الأول." } },
      { name: "col2", type: "text", default: "Age",    desc: { en: "Header for column 2.", ar: "رأس العمود الثاني." } },
      { name: "row1c1",type:"text", default: "Alice",  desc: { en: "Row 1, Column 1.", ar: "الصف 1، العمود 1." } },
      { name: "row1c2",type:"text", default: "25",     desc: { en: "Row 1, Column 2.", ar: "الصف 1، العمود 2." } },
    ],
    build: (v) => `<table style="border-collapse:collapse;font-size:.95rem;"><thead><tr><th style="border:1px solid #5b8dee;padding:8px 16px;background:#5b8dee;color:#fff;">${v.col1}</th><th style="border:1px solid #5b8dee;padding:8px 16px;background:#5b8dee;color:#fff;">${v.col2}</th></tr></thead><tbody><tr><td style="border:1px solid #ccc;padding:8px 16px;">${v.row1c1}</td><td style="border:1px solid #ccc;padding:8px 16px;">${v.row1c2}</td></tr></tbody></table>`
  },
  {
    tag: "video",
    desc: { en: "Embeds a video player directly in the page — no plugins required.", ar: "يُضمّن مشغل فيديو مباشرةً في الصفحة — بدون حاجة لإضافات." },
    attrs: [
      { name: "src",      type: "text",   default: "https://www.w3schools.com/html/mov_bbb.mp4", desc: { en: "URL of the video file.", ar: "رابط ملف الفيديو." } },
      { name: "controls", type: "select", options: ["true","false"], default: "true", desc: { en: "Shows play/pause controls when true.", ar: "يعرض أزرار التشغيل/الإيقاف عندما تكون true." } },
      { name: "autoplay", type: "select", options: ["false","true"], default: "false",desc: { en: "Plays automatically on load when true.", ar: "يشغّل تلقائياً عند التحميل إذا كانت true." } },
      { name: "width",    type: "text",   default: "320",  desc: { en: "Width in pixels.", ar: "العرض بالبكسل." } },
    ],
    build: (v) => {
      const ctrl     = v.controls  === "true"  ? " controls"  : "";
      const autoplay = v.autoplay  === "true"   ? " autoplay muted" : "";
      return `<video src="${v.src}" width="${v.width}"${ctrl}${autoplay} style="border-radius:8px;display:block;"></video>`;
    }
  },
];

/* ═══════════════════════════════════════════════════════════════════
   6. CSS PROPERTIES DATA — COMPLETE REFERENCE
   ═══════════════════════════════════════════════════════════════════ */
const cssProps = [

  /* ── CATEGORY: TEXT & FONT ─────────────────────────────────────── */
  {
    prop: "color",
    category: "Text & Font",
    desc: { en: "Sets the foreground colour of text content.", ar: "يضبط لون المحتوى النصي." },
    attrs: [
      { name: "color", type: "text", default: "#5b8dee", desc: { en: "Any CSS colour: name, hex, rgb(), hsl().", ar: "أي لون CSS: اسم، hex، rgb()، hsl()." } },
    ],
    apply: (v, el) => { el.style.color = v.color; },
    code:  (v) => `.element {\n  color: ${v.color};\n}`
  },
  {
    prop: "font-size",
    category: "Text & Font",
    desc: { en: "Controls how large the text is. rem is relative to root font size, px is absolute.", ar: "يتحكم في حجم النص. rem نسبي إلى حجم خط العنصر الجذر، px مطلق." },
    attrs: [
      { name: "font-size", type: "text", default: "1.4rem", desc: { en: "e.g. 1rem, 18px, 1.5em, 120%", ar: "مثل 1rem أو 18px أو 1.5em أو 120%" } },
    ],
    apply: (v, el) => { el.style.fontSize = v["font-size"]; },
    code:  (v) => `.element {\n  font-size: ${v["font-size"]};\n}`
  },
  {
    prop: "font-weight",
    category: "Text & Font",
    desc: { en: "Sets the thickness/boldness of text.", ar: "يضبط سُمك النص." },
    attrs: [
      { name: "font-weight", type: "select", options: ["100","200","300","400","500","600","700","800","900","bold","normal","lighter","bolder"], default: "700", desc: { en: "400 = normal, 700 = bold.", ar: "400 = عادي، 700 = عريض." } },
    ],
    apply: (v, el) => { el.style.fontWeight = v["font-weight"]; },
    code:  (v) => `.element {\n  font-weight: ${v["font-weight"]};\n}`
  },
  {
    prop: "font-family",
    category: "Text & Font",
    desc: { en: "Specifies the typeface for text. Always list fallback fonts separated by commas.", ar: "يحدد نوع الخط للنص. ضع دائماً خطوطاً احتياطية مفصولة بفواصل." },
    attrs: [
      { name: "font-family", type: "select", options: ["Arial, sans-serif","Georgia, serif","'Courier New', monospace","Verdana, sans-serif","Impact, sans-serif","'Times New Roman', serif"], default: "Arial, sans-serif", desc: { en: "Font name(s). Wrap multi-word names in quotes.", ar: "اسم/أسماء الخط. ضع الأسماء المكونة من كلمتين داخل علامات اقتباس." } },
    ],
    apply: (v, el) => { el.style.fontFamily = v["font-family"]; },
    code:  (v) => `.element {\n  font-family: ${v["font-family"]};\n}`
  },
  {
    prop: "font-style",
    category: "Text & Font",
    desc: { en: "Sets the style of the font — normal, italic, or oblique.", ar: "يضبط أسلوب الخط — عادي أو مائل أو مائل قسراً." },
    attrs: [
      { name: "font-style", type: "select", options: ["normal","italic","oblique"], default: "italic", desc: { en: "italic uses the typeface's italic design; oblique slants the normal text.", ar: "italic يستخدم تصميم الخط المائل؛ oblique يميل النص العادي." } },
    ],
    apply: (v, el) => { el.style.fontStyle = v["font-style"]; },
    code:  (v) => `.element {\n  font-style: ${v["font-style"]};\n}`
  },
  {
    prop: "font-variant",
    category: "Text & Font",
    desc: { en: "Displays text in small-caps — lowercase letters appear as smaller uppercase letters.", ar: "يعرض النص بأحرف صغيرة كبيرة — الأحرف الصغيرة تظهر كأحرف كبيرة أصغر حجماً." },
    attrs: [
      { name: "font-variant", type: "select", options: ["normal","small-caps"], default: "small-caps", desc: { en: "small-caps renders lowercase as reduced uppercase letters.", ar: "small-caps يعرض الحروف الصغيرة كحروف كبيرة مُصغَّرة." } },
    ],
    apply: (v, el) => { el.style.fontVariant = v["font-variant"]; },
    code:  (v) => `.element {\n  font-variant: ${v["font-variant"]};\n}`
  },
  {
    prop: "line-height",
    category: "Text & Font",
    desc: { en: "Controls the vertical space between lines of text. A unitless value like 1.6 is recommended.", ar: "يتحكم في المسافة العمودية بين سطور النص. القيمة بلا وحدة مثل 1.6 هي الموصى بها." },
    attrs: [
      { name: "line-height", type: "text", default: "2", desc: { en: "Unitless (1.5), px, or em. 1.4–1.6 is ideal for body text.", ar: "بلا وحدة (1.5)، أو px، أو em. 1.4–1.6 مثالي للنص الأساسي." } },
    ],
    apply: (v, el) => { el.style.lineHeight = v["line-height"]; },
    code:  (v) => `.element {\n  line-height: ${v["line-height"]};\n}`
  },
  {
    prop: "letter-spacing",
    category: "Text & Font",
    desc: { en: "Adds or removes space between individual characters.", ar: "يضيف أو يزيل المسافة بين الأحرف الفردية." },
    attrs: [
      { name: "letter-spacing", type: "text", default: "3px", desc: { en: "Positive values spread letters apart, negative values compress them.", ar: "القيم الموجبة تباعد الأحرف، والقيم السالبة تقربها." } },
    ],
    apply: (v, el) => { el.style.letterSpacing = v["letter-spacing"]; },
    code:  (v) => `.element {\n  letter-spacing: ${v["letter-spacing"]};\n}`
  },
  {
    prop: "word-spacing",
    category: "Text & Font",
    desc: { en: "Adds extra space between words in text.", ar: "يضيف مسافة إضافية بين الكلمات في النص." },
    attrs: [
      { name: "word-spacing", type: "text", default: "8px", desc: { en: "Positive = more space, negative = less space between words.", ar: "موجب = مسافة أكثر، سالب = مسافة أقل بين الكلمات." } },
    ],
    apply: (v, el) => { el.style.wordSpacing = v["word-spacing"]; },
    code:  (v) => `.element {\n  word-spacing: ${v["word-spacing"]};\n}`
  },
  {
    prop: "text-align",
    category: "Text & Font",
    desc: { en: "Aligns text horizontally within a block-level element.", ar: "يحاذي النص أفقياً داخل عنصر على مستوى الكتلة." },
    attrs: [
      { name: "text-align", type: "select", options: ["left","center","right","justify"], default: "center", desc: { en: "Choose horizontal alignment direction.", ar: "اختر اتجاه المحاذاة الأفقية." } },
    ],
    apply: (v, el) => { el.style.textAlign = v["text-align"]; el.style.width = "200px"; },
    code:  (v) => `.element {\n  text-align: ${v["text-align"]};\n}`
  },
  {
    prop: "text-decoration",
    category: "Text & Font",
    desc: { en: "Adds decorative lines to text — underline, overline, line-through, or none.", ar: "يضيف خطوطاً زخرفية للنص — تحته، فوقه، يتوسطه، أو بدون خطوط." },
    attrs: [
      { name: "text-decoration", type: "select", options: ["none","underline","overline","line-through","underline dotted","underline wavy"], default: "underline", desc: { en: "none removes link underlines; underline is the default for <a> tags.", ar: "none يزيل خطوط التسطير؛ underline هو الافتراضي لعلامات <a>." } },
    ],
    apply: (v, el) => { el.style.textDecoration = v["text-decoration"]; },
    code:  (v) => `.element {\n  text-decoration: ${v["text-decoration"]};\n}`
  },
  {
    prop: "text-transform",
    category: "Text & Font",
    desc: { en: "Changes the capitalisation of text without editing the HTML.", ar: "يغير تكبير أحرف النص بدون تعديل HTML." },
    attrs: [
      { name: "text-transform", type: "select", options: ["none","uppercase","lowercase","capitalize"], default: "uppercase", desc: { en: "capitalize makes the first letter of each word uppercase.", ar: "capitalize يجعل الحرف الأول من كل كلمة كبيراً." } },
    ],
    apply: (v, el) => { el.style.textTransform = v["text-transform"]; },
    code:  (v) => `.element {\n  text-transform: ${v["text-transform"]};\n}`
  },
  {
    prop: "text-shadow",
    category: "Text & Font",
    desc: { en: "Adds a shadow effect behind text characters.", ar: "يضيف تأثير ظل خلف أحرف النص." },
    attrs: [
      { name: "x-offset", type: "text", default: "2px",  desc: { en: "Horizontal shadow offset.", ar: "الإزاحة الأفقية للظل." } },
      { name: "y-offset", type: "text", default: "2px",  desc: { en: "Vertical shadow offset.", ar: "الإزاحة الرأسية للظل." } },
      { name: "blur",     type: "text", default: "6px",  desc: { en: "Blur radius of the shadow.", ar: "نصف قطر تمويه الظل." } },
      { name: "color",    type: "text", default: "rgba(0,0,0,0.5)", desc: { en: "Shadow colour.", ar: "لون الظل." } },
    ],
    apply: (v, el) => { el.style.textShadow = `${v["x-offset"]} ${v["y-offset"]} ${v.blur} ${v.color}`; },
    code:  (v) => `.element {\n  text-shadow: ${v["x-offset"]} ${v["y-offset"]} ${v.blur} ${v.color};\n}`
  },
  {
    prop: "text-indent",
    category: "Text & Font",
    desc: { en: "Indents the first line of a text block — like a paragraph indent.", ar: "يضيف مسافة بادئة لأول سطر من كتلة النص — مثل مسافة بداية الفقرة." },
    attrs: [
      { name: "text-indent", type: "text", default: "30px", desc: { en: "Length value for the indent of the first line.", ar: "قيمة طول للمسافة البادئة للسطر الأول." } },
    ],
    apply: (v, el) => { el.style.textIndent = v["text-indent"]; el.style.width = "200px"; el.style.fontSize = "0.85rem"; },
    code:  (v) => `.element {\n  text-indent: ${v["text-indent"]};\n}`
  },
  {
    prop: "white-space",
    category: "Text & Font",
    desc: { en: "Controls how whitespace and line breaks inside text are handled.", ar: "يتحكم في كيفية معالجة المسافات البيضاء وفواصل الأسطر داخل النص." },
    attrs: [
      { name: "white-space", type: "select", options: ["normal","nowrap","pre","pre-wrap","pre-line"], default: "nowrap", desc: { en: "nowrap prevents line wrapping; pre preserves all whitespace.", ar: "nowrap يمنع التفاف السطور؛ pre يحفظ كل المسافات البيضاء." } },
    ],
    apply: (v, el) => { el.style.whiteSpace = v["white-space"]; el.style.overflow = "hidden"; el.style.textOverflow = "ellipsis"; },
    code:  (v) => `.element {\n  white-space: ${v["white-space"]};\n}`
  },
  {
    prop: "word-break",
    category: "Text & Font",
    desc: { en: "Specifies how words should break when they overflow their container.", ar: "يحدد كيفية كسر الكلمات عند تجاوزها لحاويتها." },
    attrs: [
      { name: "word-break", type: "select", options: ["normal","break-all","keep-all","break-word"], default: "break-all", desc: { en: "break-all forces a break at any character.", ar: "break-all يجبر على الكسر عند أي حرف." } },
    ],
    apply: (v, el) => { el.style.wordBreak = v["word-break"]; el.style.width = "120px"; el.style.fontSize = "0.8rem"; },
    code:  (v) => `.element {\n  word-break: ${v["word-break"]};\n}`
  },

  /* ── CATEGORY: BACKGROUND ──────────────────────────────────────── */
  {
    prop: "background-color",
    category: "Background",
    desc: { en: "Fills the element's background with a solid colour.", ar: "يملأ خلفية العنصر بلون صلب." },
    attrs: [
      { name: "background-color", type: "text", default: "#5b8dee", desc: { en: "Any CSS colour value.", ar: "أي قيمة لون CSS." } },
    ],
    apply: (v, el) => { el.style.backgroundColor = v["background-color"]; },
    code:  (v) => `.element {\n  background-color: ${v["background-color"]};\n}`
  },
  {
    prop: "background-image",
    category: "Background",
    desc: { en: "Sets an image or gradient as the element's background.", ar: "يضبط صورة أو تدرجاً كخلفية للعنصر." },
    attrs: [
      { name: "type",   type: "select", options: ["linear-gradient","radial-gradient","conic-gradient"], default: "linear-gradient", desc: { en: "Type of gradient.", ar: "نوع التدرج." } },
      { name: "color1", type: "text",   default: "#5b8dee", desc: { en: "First colour stop.", ar: "نقطة اللون الأولى." } },
      { name: "color2", type: "text",   default: "#8b5cf6", desc: { en: "Second colour stop.", ar: "نقطة اللون الثانية." } },
      { name: "angle",  type: "text",   default: "135deg",  desc: { en: "Direction angle (for linear gradient).", ar: "زاوية الاتجاه (للتدرج الخطي)." } },
    ],
    apply: (v, el) => {
      if (v.type === "linear-gradient") el.style.backgroundImage = `linear-gradient(${v.angle}, ${v.color1}, ${v.color2})`;
      else if (v.type === "radial-gradient") el.style.backgroundImage = `radial-gradient(circle, ${v.color1}, ${v.color2})`;
      else el.style.backgroundImage = `conic-gradient(${v.color1}, ${v.color2}, ${v.color1})`;
      el.style.backgroundColor = "transparent";
    },
    code:  (v) => {
      if (v.type === "linear-gradient") return `.element {\n  background-image: linear-gradient(${v.angle}, ${v.color1}, ${v.color2});\n}`;
      if (v.type === "radial-gradient") return `.element {\n  background-image: radial-gradient(circle, ${v.color1}, ${v.color2});\n}`;
      return `.element {\n  background-image: conic-gradient(${v.color1}, ${v.color2}, ${v.color1});\n}`;
    }
  },
  {
    prop: "background-size",
    category: "Background",
    desc: { en: "Controls the size of background images. cover fills the element; contain fits inside it.", ar: "يتحكم في حجم صور الخلفية. cover يملأ العنصر؛ contain يتناسب معه من الداخل." },
    attrs: [
      { name: "background-size", type: "select", options: ["auto","cover","contain","50% 50%","100px 100px"], default: "cover", desc: { en: "cover = fills element (may crop). contain = fits inside without cropping.", ar: "cover = يملأ العنصر (قد يقص). contain = يتناسب من الداخل دون قص." } },
    ],
    apply: (v, el) => {
      el.style.backgroundImage = "url('https://picsum.photos/300/200')";
      el.style.backgroundSize  = v["background-size"];
      el.style.backgroundRepeat = "no-repeat";
      el.style.backgroundPosition = "center";
    },
    code:  (v) => `.element {\n  background-size: ${v["background-size"]};\n}`
  },
  {
    prop: "background-position",
    category: "Background",
    desc: { en: "Sets the starting position of a background image.", ar: "يحدد موضع بداية صورة الخلفية." },
    attrs: [
      { name: "background-position", type: "select", options: ["center","top","bottom","left","right","top left","top right","bottom left","bottom right"], default: "center", desc: { en: "Use keywords or x% y% or x y pixel values.", ar: "استخدم الكلمات المفتاحية أو x% y% أو قيم pixel." } },
    ],
    apply: (v, el) => {
      el.style.backgroundImage    = "url('https://picsum.photos/300/200')";
      el.style.backgroundSize     = "200%";
      el.style.backgroundRepeat   = "no-repeat";
      el.style.backgroundPosition = v["background-position"];
    },
    code:  (v) => `.element {\n  background-position: ${v["background-position"]};\n}`
  },
  {
    prop: "background-repeat",
    category: "Background",
    desc: { en: "Controls whether and how a background image repeats.", ar: "يتحكم في ما إذا كانت صورة الخلفية تتكرر وكيف." },
    attrs: [
      { name: "background-repeat", type: "select", options: ["repeat","no-repeat","repeat-x","repeat-y","space","round"], default: "repeat", desc: { en: "repeat tiles the image in both directions.", ar: "repeat يُبلّط الصورة في الاتجاهين." } },
    ],
    apply: (v, el) => {
      el.style.backgroundImage  = "url('https://picsum.photos/60/60')";
      el.style.backgroundRepeat = v["background-repeat"];
      el.style.backgroundSize   = "60px 60px";
    },
    code:  (v) => `.element {\n  background-repeat: ${v["background-repeat"]};\n}`
  },
  {
    prop: "background-attachment",
    category: "Background",
    desc: { en: "Determines if the background scrolls with the page or stays fixed.", ar: "يحدد ما إذا كانت الخلفية تتمرر مع الصفحة أو تبقى ثابتة." },
    attrs: [
      { name: "background-attachment", type: "select", options: ["scroll","fixed","local"], default: "fixed", desc: { en: "fixed creates a parallax-like effect.", ar: "fixed ينشئ تأثيراً يشبه البارالاكس." } },
    ],
    apply: (v, el) => {
      el.style.backgroundImage      = "url('https://picsum.photos/300/200')";
      el.style.backgroundSize       = "cover";
      el.style.backgroundAttachment = v["background-attachment"];
    },
    code:  (v) => `.element {\n  background-attachment: ${v["background-attachment"]};\n}`
  },
  {
    prop: "backdrop-filter",
    category: "Background",
    desc: { en: "Applies graphical effects (blur, brightness, etc.) to the area behind an element — great for glassmorphism.", ar: "يطبق تأثيرات رسومية (تمويه، سطوع...) على المنطقة خلف العنصر — رائع للزجاجية." },
    attrs: [
      { name: "effect", type: "select", options: ["blur(8px)","blur(16px)","brightness(0.5)","contrast(1.5)","saturate(2)","blur(8px) brightness(0.8)"], default: "blur(8px)", desc: { en: "One or more filter functions.", ar: "دالة تصفية واحدة أو أكثر." } },
    ],
    apply: (v, el) => {
      el.style.backgroundImage = "url('https://picsum.photos/300/200')";
      el.style.backgroundSize  = "cover";
      el.style.position        = "relative";
      el.style.overflow        = "hidden";
      const overlay = document.createElement("div");
      overlay.style.cssText = `position:absolute;inset:0;background:rgba(255,255,255,0.2);backdrop-filter:${v.effect};display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:0.9rem;`;
      overlay.textContent = "Backdrop Filter";
      el.innerHTML = "";
      el.appendChild(overlay);
    },
    code:  (v) => `.element {\n  backdrop-filter: ${v.effect};\n}`
  },

  /* ── CATEGORY: BOX MODEL ───────────────────────────────────────── */
  {
    prop: "padding",
    category: "Box Model",
    desc: { en: "Adds inner spacing between the element's content and its border.", ar: "يضيف مسافة داخلية بين محتوى العنصر وحدوده." },
    attrs: [
      { name: "padding", type: "text", default: "24px", desc: { en: "Can be: 10px (all sides), 10px 20px (top/bottom left/right), or 4 values (top right bottom left).", ar: "يمكن أن يكون: 10px (كل الجوانب)، أو 10px 20px، أو 4 قيم (أعلى يمين أسفل يسار)." } },
    ],
    apply: (v, el) => { el.style.padding = v.padding; },
    code:  (v) => `.element {\n  padding: ${v.padding};\n}`
  },
  {
    prop: "margin",
    category: "Box Model",
    desc: { en: "Adds outer spacing between the element and surrounding elements.", ar: "يضيف مسافة خارجية بين العنصر والعناصر المجاورة." },
    attrs: [
      { name: "margin", type: "text", default: "20px", desc: { en: "Works the same way as padding but outside the border. Use 'auto' to centre block elements.", ar: "يعمل بنفس طريقة padding لكن خارج الحدود. استخدم 'auto' لتوسيط عناصر الكتلة." } },
    ],
    apply: (v, el) => { el.style.margin = v.margin; },
    code:  (v) => `.element {\n  margin: ${v.margin};\n}`
  },
  {
    prop: "border",
    category: "Box Model",
    desc: { en: "Draws a line around the element. Shorthand for border-width, border-style, and border-color.", ar: "يرسم خطاً حول العنصر. اختصار لـ border-width وborder-style وborder-color." },
    attrs: [
      { name: "width", type: "text",   default: "2px",    desc: { en: "Thickness of the border.", ar: "سُمك الحد." } },
      { name: "style", type: "select", options: ["solid","dashed","dotted","double","groove","ridge","inset","outset"], default: "solid", desc: { en: "Visual style of the border line.", ar: "الأسلوب البصري لخط الحد." } },
      { name: "color", type: "text",   default: "#5b8dee", desc: { en: "Border colour.", ar: "لون الحد." } },
    ],
    apply: (v, el) => { el.style.border = `${v.width} ${v.style} ${v.color}`; },
    code:  (v) => `.element {\n  border: ${v.width} ${v.style} ${v.color};\n}`
  },
  {
    prop: "border-radius",
    category: "Box Model",
    desc: { en: "Rounds the corners of an element. 50% on a square element creates a circle.", ar: "يجعل زوايا العنصر دائرية. 50% على عنصر مربع يُكوّن دائرة." },
    attrs: [
      { name: "border-radius", type: "text", default: "16px", desc: { en: "e.g. 8px, 50%, 1rem. Each corner can differ: top-left top-right bottom-right bottom-left.", ar: "مثل 8px أو 50% أو 1rem. كل زاوية يمكن أن تختلف." } },
    ],
    apply: (v, el) => { el.style.borderRadius = v["border-radius"]; },
    code:  (v) => `.element {\n  border-radius: ${v["border-radius"]};\n}`
  },
  {
    prop: "outline",
    category: "Box Model",
    desc: { en: "Draws a line outside the border without affecting layout. Commonly used for focus indicators.", ar: "يرسم خطاً خارج الحدود دون التأثير على التخطيط. يُستخدم غالباً لمؤشرات التركيز." },
    attrs: [
      { name: "width", type: "text",   default: "3px",    desc: { en: "Outline thickness.", ar: "سُمك المخطط الخارجي." } },
      { name: "style", type: "select", options: ["solid","dashed","dotted","double"], default: "solid", desc: { en: "Outline line style.", ar: "أسلوب خط المخطط الخارجي." } },
      { name: "color", type: "text",   default: "#34d399", desc: { en: "Outline colour.", ar: "لون المخطط الخارجي." } },
      { name: "outline-offset", type: "text", default: "4px", desc: { en: "Gap between the outline and the border edge.", ar: "المسافة بين المخطط الخارجي وحافة الحد." } },
    ],
    apply: (v, el) => { el.style.outline = `${v.width} ${v.style} ${v.color}`; el.style.outlineOffset = v["outline-offset"]; },
    code:  (v) => `.element {\n  outline: ${v.width} ${v.style} ${v.color};\n  outline-offset: ${v["outline-offset"]};\n}`
  },
  {
    prop: "box-sizing",
    category: "Box Model",
    desc: { en: "Determines whether padding and border are included in the element's total width/height.", ar: "يحدد ما إذا كانت padding والـ border تُحتسب ضمن العرض/الارتفاع الكلي للعنصر." },
    attrs: [
      { name: "box-sizing", type: "select", options: ["content-box","border-box"], default: "border-box", desc: { en: "border-box is far more intuitive — the declared width IS the total width.", ar: "border-box أكثر بداهةً — العرض المُعلَن هو العرض الإجمالي." } },
      { name: "width",      type: "text", default: "160px", desc: { en: "Element width to show the difference.", ar: "عرض العنصر لإظهار الفرق." } },
      { name: "padding",    type: "text", default: "20px",  desc: { en: "Padding to demonstrate box-sizing effect.", ar: "padding لإظهار تأثير box-sizing." } },
    ],
    apply: (v, el) => { el.style.boxSizing = v["box-sizing"]; el.style.width = v.width; el.style.padding = v.padding; el.style.border = "2px solid #5b8dee"; },
    code:  (v) => `.element {\n  box-sizing: ${v["box-sizing"]};\n  width: ${v.width};\n  padding: ${v.padding};\n}`
  },
  {
    prop: "width & height",
    category: "Box Model",
    desc: { en: "Sets the explicit width and height of an element.", ar: "يضبط العرض والارتفاع الصريحَين للعنصر." },
    attrs: [
      { name: "width",  type: "text", default: "140px", desc: { en: "Can be px, %, em, rem, vw, or auto.", ar: "يمكن أن يكون px أو % أو em أو rem أو vw أو auto." } },
      { name: "height", type: "text", default: "140px", desc: { en: "Can be px, %, em, rem, vh, or auto.", ar: "يمكن أن يكون px أو % أو em أو rem أو vh أو auto." } },
    ],
    apply: (v, el) => { el.style.width = v.width; el.style.height = v.height; },
    code:  (v) => `.element {\n  width: ${v.width};\n  height: ${v.height};\n}`
  },
  {
    prop: "max-width / min-width",
    category: "Box Model",
    desc: { en: "Constrains an element so it never exceeds a maximum width or shrinks below a minimum.", ar: "يُقيّد العنصر ليلا يتجاوز عرضاً أقصى أو يصغر عن عرض أدنى." },
    attrs: [
      { name: "max-width", type: "text", default: "200px", desc: { en: "Element won't grow wider than this.", ar: "لن يكبر العنصر أكثر من هذا العرض." } },
      { name: "min-width", type: "text", default: "80px",  desc: { en: "Element won't shrink narrower than this.", ar: "لن يصغر العنصر عن هذا العرض." } },
    ],
    apply: (v, el) => { el.style.maxWidth = v["max-width"]; el.style.minWidth = v["min-width"]; el.style.width = "100%"; },
    code:  (v) => `.element {\n  max-width: ${v["max-width"]};\n  min-width: ${v["min-width"]};\n}`
  },
  {
    prop: "overflow",
    category: "Box Model",
    desc: { en: "Controls what happens to content that is too large to fit in its container.", ar: "يتحكم في ما يحدث للمحتوى الذي يفوق حجم حاويته." },
    attrs: [
      { name: "overflow", type: "select", options: ["visible","hidden","scroll","auto","clip"], default: "hidden", desc: { en: "hidden clips the overflow; scroll always shows scrollbars; auto shows them only when needed.", ar: "hidden يقص الفائض؛ scroll يُظهر أشرطة التمرير دائماً؛ auto يُظهرها عند الحاجة فقط." } },
    ],
    apply: (v, el) => { el.style.overflow = v.overflow; el.style.width = "120px"; el.style.height = "60px"; el.innerHTML = `<span style="white-space:nowrap;font-size:0.8rem;">This text is very long and overflows</span>`; },
    code:  (v) => `.element {\n  overflow: ${v.overflow};\n}`
  },
  {
    prop: "box-shadow",
    category: "Box Model",
    desc: { en: "Adds a shadow effect around an element. Supports multiple comma-separated shadows.", ar: "يضيف تأثير ظل حول العنصر. يدعم ظلالاً متعددة مفصولة بفواصل." },
    attrs: [
      { name: "x-offset", type: "text", default: "0px",   desc: { en: "Horizontal offset (positive = right, negative = left).", ar: "الإزاحة الأفقية (موجب = يمين، سالب = يسار)." } },
      { name: "y-offset", type: "text", default: "8px",   desc: { en: "Vertical offset (positive = down, negative = up).", ar: "الإزاحة الرأسية (موجب = أسفل، سالب = أعلى)." } },
      { name: "blur",     type: "text", default: "20px",  desc: { en: "Blur radius — higher = softer shadow.", ar: "نصف قطر التمويه — كلما زاد كان الظل أكثر نعومة." } },
      { name: "spread",   type: "text", default: "0px",   desc: { en: "Spread radius — positive expands, negative contracts.", ar: "نصف قطر الانتشار — موجب يوسّع، سالب يُضيّق." } },
      { name: "color",    type: "text", default: "rgba(0,0,0,0.4)", desc: { en: "Shadow colour (rgba for transparency).", ar: "لون الظل (rgba للشفافية)." } },
    ],
    apply: (v, el) => { el.style.boxShadow = `${v["x-offset"]} ${v["y-offset"]} ${v.blur} ${v.spread} ${v.color}`; },
    code:  (v) => `.element {\n  box-shadow: ${v["x-offset"]} ${v["y-offset"]} ${v.blur} ${v.spread} ${v.color};\n}`
  },

  /* ── CATEGORY: LAYOUT ──────────────────────────────────────────── */
  {
    prop: "display",
    category: "Layout",
    desc: { en: "Controls how an element is rendered in the layout — block, inline, flex, grid, etc.", ar: "يتحكم في طريقة عرض العنصر في التخطيط — block وinline وflex وgrid وغيرها." },
    attrs: [
      { name: "display", type: "select", options: ["block","inline","inline-block","flex","inline-flex","grid","inline-grid","none","contents","table"], default: "flex", desc: { en: "flex and grid are the most powerful modern layout tools.", ar: "flex وgrid هما أقوى أدوات التخطيط الحديثة." } },
    ],
    apply: (v, el) => { el.style.display = v.display; },
    code:  (v) => `.element {\n  display: ${v.display};\n}`
  },
  {
    prop: "position",
    category: "Layout",
    desc: { en: "Controls how an element is positioned in the document flow.", ar: "يتحكم في كيفية تحديد موضع العنصر في تدفق المستند." },
    attrs: [
      { name: "position", type: "select", options: ["static","relative","absolute","fixed","sticky"], default: "relative", desc: { en: "static = default. relative = offset from normal. absolute = relative to nearest positioned ancestor. sticky = scroll-aware.", ar: "static = الافتراضي. relative = إزاحة من الطبيعي. absolute = نسبة للأب المُحدَّد الموضع. sticky = يدرك التمرير." } },
      { name: "top",  type: "text", default: "10px", desc: { en: "Offset from the top (for non-static).", ar: "الإزاحة من الأعلى (للعناصر غير الساكنة)." } },
      { name: "left", type: "text", default: "10px", desc: { en: "Offset from the left.", ar: "الإزاحة من اليسار." } },
    ],
    apply: (v, el) => { el.style.position = v.position; if (v.position !== "static") { el.style.top = v.top; el.style.left = v.left; } },
    code:  (v) => `.element {\n  position: ${v.position};\n  top: ${v.top};\n  left: ${v.left};\n}`
  },
  {
    prop: "z-index",
    category: "Layout",
    desc: { en: "Controls the stacking order of positioned elements. Higher values appear in front.", ar: "يتحكم في ترتيب تراص العناصر المُحدَّدة المواضع. القيم الأعلى تظهر في الأمام." },
    attrs: [
      { name: "z-index", type: "text", default: "10", desc: { en: "Integer value (can be negative). Only works on positioned elements.", ar: "قيمة صحيحة (يمكن أن تكون سالبة). تعمل فقط على العناصر المُحدَّدة الموضع." } },
    ],
    apply: (v, el) => {
      el.style.position = "relative";
      el.style.zIndex   = v["z-index"];
      el.innerHTML = `<div style="position:absolute;top:10px;left:10px;width:60px;height:60px;background:#8b5cf6;border-radius:8px;z-index:1;"></div><div style="position:absolute;top:20px;left:20px;width:60px;height:60px;background:#5b8dee;border-radius:8px;z-index:${v["z-index"]};"></div>`;
    },
    code:  (v) => `.element {\n  position: relative;\n  z-index: ${v["z-index"]};\n}`
  },
  {
    prop: "float",
    category: "Layout",
    desc: { en: "Floats an element to the left or right, allowing text to wrap around it.", ar: "يطفو العنصر إلى اليسار أو اليمين مما يسمح للنص بالالتفاف حوله." },
    attrs: [
      { name: "float", type: "select", options: ["none","left","right","inline-start","inline-end"], default: "left", desc: { en: "left/right removes the element from normal flow and floats it to that side.", ar: "left/right يُخرج العنصر من التدفق الطبيعي ويُطفوه نحو ذلك الجانب." } },
    ],
    apply: (v, el) => {
      el.innerHTML = `<img src="https://picsum.photos/70/70" style="float:${v.float};margin:0 8px 4px 0;border-radius:6px;" /><span style="font-size:0.75rem;">Text wraps around the floated image just like in magazines and newspapers.</span>`;
    },
    code:  (v) => `.image {\n  float: ${v.float};\n}`
  },
  {
    prop: "clear",
    category: "Layout",
    desc: { en: "Forces an element to move below floated elements — clears the float.", ar: "يجبر العنصر على الانتقال إلى أسفل العناصر العائمة — يُلغي التطويف." },
    attrs: [
      { name: "clear", type: "select", options: ["none","left","right","both"], default: "both", desc: { en: "both clears floats from both sides.", ar: "both يُلغي التطويف من كلا الجانبين." } },
    ],
    apply: (v, el) => { el.style.clear = v.clear; },
    code:  (v) => `.element {\n  clear: ${v.clear};\n}`
  },
  {
    prop: "visibility",
    category: "Layout",
    desc: { en: "Shows or hides an element while still keeping its space in the layout.", ar: "يُظهر أو يُخفي العنصر مع الاحتفاظ بمساحته في التخطيط." },
    attrs: [
      { name: "visibility", type: "select", options: ["visible","hidden","collapse"], default: "hidden", desc: { en: "Unlike display:none, hidden keeps the element's space reserved.", ar: "بخلاف display:none، يحتفظ hidden بالمساحة المحجوزة للعنصر." } },
    ],
    apply: (v, el) => { el.style.visibility = v.visibility; },
    code:  (v) => `.element {\n  visibility: ${v.visibility};\n}`
  },

  /* ── CATEGORY: FLEXBOX ─────────────────────────────────────────── */
  {
    prop: "flexbox",
    category: "Flexbox",
    desc: { en: "A one-dimensional layout system for distributing space and aligning items in a row or column.", ar: "نظام تخطيط أحادي الأبعاد لتوزيع المساحة ومحاذاة العناصر في صف أو عمود." },
    attrs: [
      { name: "flex-direction",  type: "select", options: ["row","column","row-reverse","column-reverse"], default: "row",    desc: { en: "Direction items are placed in the flex container.", ar: "اتجاه وضع العناصر داخل حاوية flex." } },
      { name: "justify-content", type: "select", options: ["flex-start","center","flex-end","space-between","space-around","space-evenly"], default: "center", desc: { en: "Aligns items along the main axis.", ar: "يحاذي العناصر على المحور الرئيسي." } },
      { name: "align-items",     type: "select", options: ["flex-start","center","flex-end","stretch","baseline"], default: "center", desc: { en: "Aligns items along the cross axis.", ar: "يحاذي العناصر على المحور العرضي." } },
      { name: "flex-wrap",       type: "select", options: ["nowrap","wrap","wrap-reverse"], default: "wrap", desc: { en: "wrap allows items to move to the next line if they overflow.", ar: "wrap يسمح للعناصر بالانتقال للسطر التالي إذا فاضت." } },
      { name: "gap",             type: "text",   default: "10px", desc: { en: "Space between flex children.", ar: "المسافة بين العناصر الأبناء." } },
    ],
    apply: (v, el) => {
      el.style.display        = "flex";
      el.style.flexDirection  = v["flex-direction"];
      el.style.justifyContent = v["justify-content"];
      el.style.alignItems     = v["align-items"];
      el.style.flexWrap       = v["flex-wrap"];
      el.style.gap            = v.gap;
      el.innerHTML = `<div style="background:#5b8dee;width:40px;height:40px;border-radius:6px;flex-shrink:0;"></div><div style="background:#8b5cf6;width:40px;height:40px;border-radius:6px;flex-shrink:0;"></div><div style="background:#34d399;width:40px;height:40px;border-radius:6px;flex-shrink:0;"></div>`;
    },
    code:  (v) => `.container {\n  display: flex;\n  flex-direction: ${v["flex-direction"]};\n  justify-content: ${v["justify-content"]};\n  align-items: ${v["align-items"]};\n  flex-wrap: ${v["flex-wrap"]};\n  gap: ${v.gap};\n}`
  },
  {
    prop: "flex-grow",
    category: "Flexbox",
    desc: { en: "Defines how much a flex item can grow relative to its siblings when extra space is available.", ar: "يحدد بأي قدر يمكن لعنصر flex النمو نسبةً لإخوته عند توفر مساحة إضافية." },
    attrs: [
      { name: "flex-grow", type: "text", default: "2", desc: { en: "0 = don't grow. 1 = take equal share. 2 = take twice as much as a flex-grow:1 sibling.", ar: "0 = لا تنمو. 1 = خذ حصة متساوية. 2 = خذ ضعف الأخ ذو flex-grow:1." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.gap = "6px";
      el.innerHTML = `<div style="background:#8b5cf6;height:50px;border-radius:6px;flex-grow:1;display:flex;align-items:center;justify-content:center;color:#fff;font-size:.7rem;">grow:1</div><div style="background:#5b8dee;height:50px;border-radius:6px;flex-grow:${v["flex-grow"]};display:flex;align-items:center;justify-content:center;color:#fff;font-size:.7rem;">grow:${v["flex-grow"]}</div><div style="background:#34d399;height:50px;border-radius:6px;flex-grow:1;display:flex;align-items:center;justify-content:center;color:#fff;font-size:.7rem;">grow:1</div>`;
    },
    code:  (v) => `.item {\n  flex-grow: ${v["flex-grow"]};\n}`
  },
  {
    prop: "flex-shrink",
    category: "Flexbox",
    desc: { en: "Defines how much a flex item shrinks when there isn't enough space in the container.", ar: "يحدد بأي قدر يتقلص عنصر flex عندما لا تكفي المساحة في الحاوية." },
    attrs: [
      { name: "flex-shrink", type: "text", default: "0", desc: { en: "0 = don't shrink (overflow instead). 1 = shrink proportionally (default).", ar: "0 = لا تتقلص (بدلاً من ذلك تفيض). 1 = تقلص بشكل متناسب (الافتراضي)." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.gap = "6px"; el.style.overflow = "hidden";
      el.innerHTML = `<div style="background:#8b5cf6;height:50px;border-radius:6px;min-width:80px;flex-shrink:1;display:flex;align-items:center;justify-content:center;color:#fff;font-size:.65rem;">shrink:1</div><div style="background:#5b8dee;height:50px;border-radius:6px;min-width:80px;flex-shrink:${v["flex-shrink"]};display:flex;align-items:center;justify-content:center;color:#fff;font-size:.65rem;">shrink:${v["flex-shrink"]}</div><div style="background:#34d399;height:50px;border-radius:6px;min-width:80px;flex-shrink:1;display:flex;align-items:center;justify-content:center;color:#fff;font-size:.65rem;">shrink:1</div>`;
    },
    code:  (v) => `.item {\n  flex-shrink: ${v["flex-shrink"]};\n}`
  },
  {
    prop: "align-self",
    category: "Flexbox",
    desc: { en: "Overrides the align-items value for a single flex child.", ar: "يتجاوز قيمة align-items لعنصر flex فردي." },
    attrs: [
      { name: "align-self", type: "select", options: ["auto","flex-start","center","flex-end","stretch","baseline"], default: "flex-end", desc: { en: "Overrides the parent's align-items for this specific child.", ar: "يتجاوز align-items الخاصة بالأب لهذا الطفل المحدد." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.gap = "6px"; el.style.alignItems = "flex-start"; el.style.height = "80px";
      el.innerHTML = `<div style="background:#8b5cf6;width:40px;height:30px;border-radius:6px;"></div><div style="background:#5b8dee;width:40px;border-radius:6px;align-self:${v["align-self"]};height:40px;"></div><div style="background:#34d399;width:40px;height:20px;border-radius:6px;"></div>`;
    },
    code:  (v) => `.item {\n  align-self: ${v["align-self"]};\n}`
  },
  {
    prop: "order",
    category: "Flexbox",
    desc: { en: "Changes the visual order of a flex or grid item without changing the HTML source order.", ar: "يغير الترتيب البصري لعنصر flex أو grid دون تغيير ترتيب مصدر HTML." },
    attrs: [
      { name: "order", type: "text", default: "-1", desc: { en: "Default is 0. Lower numbers appear first. Can be negative.", ar: "الافتراضي هو 0. الأرقام الأصغر تظهر أولاً. يمكن أن تكون سالبة." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.gap = "8px";
      el.innerHTML = `<div style="background:#8b5cf6;padding:8px 12px;border-radius:6px;color:#fff;font-size:.75rem;order:1;">Item A</div><div style="background:#5b8dee;padding:8px 12px;border-radius:6px;color:#fff;font-size:.75rem;order:${v.order};">Item B (order:${v.order})</div><div style="background:#34d399;padding:8px 12px;border-radius:6px;color:#fff;font-size:.75rem;order:2;">Item C</div>`;
    },
    code:  (v) => `.item-b {\n  order: ${v.order};\n}`
  },

  /* ── CATEGORY: GRID ────────────────────────────────────────────── */
  {
    prop: "CSS Grid",
    category: "Grid",
    desc: { en: "A two-dimensional layout system that controls both rows and columns simultaneously.", ar: "نظام تخطيط ثنائي الأبعاد يتحكم في الصفوف والأعمدة في نفس الوقت." },
    attrs: [
      { name: "grid-template-columns", type: "text",   default: "1fr 1fr 1fr",      desc: { en: "Column sizes. fr = fraction of free space. e.g. 200px 1fr 2fr", ar: "أحجام الأعمدة. fr = جزء من المساحة الحرة." } },
      { name: "grid-template-rows",    type: "text",   default: "auto auto",         desc: { en: "Row sizes. auto = fit content.", ar: "أحجام الصفوف. auto = يتناسب مع المحتوى." } },
      { name: "gap",                   type: "text",   default: "10px",              desc: { en: "Space between rows and columns.", ar: "المسافة بين الصفوف والأعمدة." } },
      { name: "justify-items",         type: "select", options: ["start","center","end","stretch"], default: "stretch", desc: { en: "Horizontal alignment of items inside their cells.", ar: "المحاذاة الأفقية للعناصر داخل خلاياها." } },
    ],
    apply: (v, el) => {
      el.style.display               = "grid";
      el.style.gridTemplateColumns   = v["grid-template-columns"];
      el.style.gridTemplateRows      = v["grid-template-rows"];
      el.style.gap                   = v.gap;
      el.style.justifyItems          = v["justify-items"];
      el.innerHTML = ["#5b8dee","#8b5cf6","#34d399","#f97316","#f43f5e","#06b6d4"].map((c,i) => `<div style="background:${c};height:36px;border-radius:6px;"></div>`).join("");
    },
    code:  (v) => `.container {\n  display: grid;\n  grid-template-columns: ${v["grid-template-columns"]};\n  grid-template-rows: ${v["grid-template-rows"]};\n  gap: ${v.gap};\n  justify-items: ${v["justify-items"]};\n}`
  },
  {
    prop: "grid-column / grid-row",
    category: "Grid",
    desc: { en: "Makes a grid item span across multiple columns or rows.", ar: "يجعل عنصر الشبكة يمتد عبر أعمدة أو صفوف متعددة." },
    attrs: [
      { name: "col-start", type: "text", default: "1", desc: { en: "Column line to start at.", ar: "خط العمود للبدء منه." } },
      { name: "col-end",   type: "text", default: "3", desc: { en: "Column line to end at. span 2 = span across 2 columns.", ar: "خط العمود للانتهاء عنده. span 2 = امتد عبر عمودين." } },
    ],
    apply: (v, el) => {
      el.style.display = "grid"; el.style.gridTemplateColumns = "1fr 1fr 1fr"; el.style.gap = "6px";
      el.innerHTML = `<div style="background:#5b8dee;height:40px;border-radius:6px;grid-column:${v["col-start"]} / ${v["col-end"]};"></div><div style="background:#8b5cf6;height:40px;border-radius:6px;"></div><div style="background:#34d399;height:40px;border-radius:6px;"></div><div style="background:#f97316;height:40px;border-radius:6px;"></div>`;
    },
    code:  (v) => `.item {\n  grid-column: ${v["col-start"]} / ${v["col-end"]};\n}`
  },

  /* ── CATEGORY: TRANSFORM ───────────────────────────────────────── */
  {
    prop: "transform",
    category: "Transform",
    desc: { en: "Applies 2D/3D transformations — rotate, scale, translate, skew — without affecting layout.", ar: "يطبق تحويلات ثنائية/ثلاثية الأبعاد — تدوير، تحجيم، إزاحة، إمالة — دون التأثير على التخطيط." },
    attrs: [
      { name: "function", type: "select", options: ["rotate","scale","translateX","translateY","skewX","skewY","scaleX","scaleY"], default: "rotate", desc: { en: "Which transform function to apply.", ar: "دالة التحويل المراد تطبيقها." } },
      { name: "value",    type: "text",   default: "45deg",  desc: { en: "rotate/skew → degrees. scale → number. translate → px/%.", ar: "rotate/skew → درجات. scale → رقم. translate → px/%." } },
    ],
    apply: (v, el) => { el.style.transform = `${v.function}(${v.value})`; },
    code:  (v) => `.element {\n  transform: ${v.function}(${v.value});\n}`
  },
  {
    prop: "transform: matrix",
    category: "Transform",
    desc: { en: "Applies a 2D transformation matrix — combines translate, rotate, scale and skew in one declaration.", ar: "يطبق مصفوفة تحويل ثنائية الأبعاد — يجمع الإزاحة والتدوير والتحجيم والإمالة في إعلان واحد." },
    attrs: [
      { name: "scale",    type: "text", default: "1.2",  desc: { en: "Scale factor (first two diagonal values).", ar: "معامل التحجيم (أول قيمتين قطريتين)." } },
      { name: "rotate",   type: "text", default: "20deg", desc: { en: "Rotation in degrees.", ar: "التدوير بالدرجات." } },
      { name: "translateX",type:"text", default: "10px",  desc: { en: "Horizontal translation.", ar: "الإزاحة الأفقية." } },
    ],
    apply: (v, el) => { el.style.transform = `scale(${v.scale}) rotate(${v.rotate}) translateX(${v.translateX})`; },
    code:  (v) => `.element {\n  transform: scale(${v.scale}) rotate(${v.rotate}) translateX(${v.translateX});\n}`
  },
  {
    prop: "transform-origin",
    category: "Transform",
    desc: { en: "Sets the pivot point for transforms. By default it's the centre of the element.", ar: "يحدد نقطة المحور للتحويلات. افتراضياً هي مركز العنصر." },
    attrs: [
      { name: "transform-origin", type: "select", options: ["center","top left","top right","bottom left","bottom right","left","right","top","bottom"], default: "top left", desc: { en: "The point around which the transform pivots.", ar: "النقطة التي يدور حولها التحويل." } },
    ],
    apply: (v, el) => { el.style.transform = "rotate(30deg)"; el.style.transformOrigin = v["transform-origin"]; },
    code:  (v) => `.element {\n  transform: rotate(30deg);\n  transform-origin: ${v["transform-origin"]};\n}`
  },
  {
    prop: "perspective",
    category: "Transform",
    desc: { en: "Defines the distance between the viewer and the z=0 plane for 3D transforms.", ar: "يحدد المسافة بين المشاهد ومستوى z=0 للتحويلات الثلاثية الأبعاد." },
    attrs: [
      { name: "perspective", type: "text", default: "300px", desc: { en: "Smaller values = more dramatic 3D effect.", ar: "القيم الأصغر = تأثير ثلاثي الأبعاد أكثر دراماتيكية." } },
      { name: "rotateY",     type: "text", default: "45deg", desc: { en: "Y-axis rotation to show 3D effect.", ar: "تدوير على محور Y لإظهار التأثير ثلاثي الأبعاد." } },
    ],
    apply: (v, el) => {
      el.style.perspective = v.perspective;
      el.innerHTML = `<div style="width:80px;height:80px;background:linear-gradient(135deg,#5b8dee,#8b5cf6);border-radius:8px;transform:rotateY(${v.rotateY});transform-style:preserve-3d;"></div>`;
    },
    code:  (v) => `.container {\n  perspective: ${v.perspective};\n}\n.item {\n  transform: rotateY(${v.rotateY});\n}`
  },

  /* ── CATEGORY: TRANSITION & ANIMATION ─────────────────────────── */
  {
    prop: "transition",
    category: "Transition & Animation",
    desc: { en: "Animates CSS property changes smoothly over time when triggered by state changes (e.g. :hover).", ar: "يُحرّك تغييرات خاصية CSS بسلاسة عبر الزمن عند إثارتها بتغييرات الحالة (مثل :hover)." },
    attrs: [
      { name: "property", type: "select", options: ["all","background-color","color","transform","opacity","width","height","border-radius"], default: "all", desc: { en: "Which CSS property to animate.", ar: "خاصية CSS المراد تحريكها." } },
      { name: "duration", type: "text",   default: "0.4s",      desc: { en: "How long the transition takes.", ar: "المدة الزمنية للانتقال." } },
      { name: "timing",   type: "select", options: ["ease","linear","ease-in","ease-out","ease-in-out","cubic-bezier(0.34,1.56,0.64,1)"], default: "ease", desc: { en: "Speed curve of the animation.", ar: "منحنى سرعة الحركة." } },
      { name: "delay",    type: "text",   default: "0s",         desc: { en: "Time to wait before starting.", ar: "وقت الانتظار قبل البدء." } },
    ],
    apply: (v, el) => {
      el.style.transition = `${v.property} ${v.duration} ${v.timing} ${v.delay}`;
      el.style.cursor     = "pointer";
      el.title            = "Hover me!";
      el.onmouseenter     = () => { el.style.backgroundColor = "#34d399"; el.style.transform = "scale(1.1) rotate(5deg)"; el.style.borderRadius = "50%"; };
      el.onmouseleave     = () => { el.style.backgroundColor = "#5b8dee"; el.style.transform = "scale(1) rotate(0deg)"; el.style.borderRadius = "8px"; };
    },
    code:  (v) => `.element {\n  transition: ${v.property} ${v.duration} ${v.timing} ${v.delay};\n}`
  },
  {
    prop: "animation",
    category: "Transition & Animation",
    desc: { en: "Applies a keyframe animation to an element — runs automatically without user interaction.", ar: "يطبق رسوماً متحركة بإطارات مفتاحية على عنصر — يعمل تلقائياً بدون تفاعل المستخدم." },
    attrs: [
      { name: "name",      type: "select", options: ["spin","pulse","bounce","fadeIn","slideIn","shake"], default: "spin",     desc: { en: "Keyframe animation name.", ar: "اسم الرسوم المتحركة بالإطارات المفتاحية." } },
      { name: "duration",  type: "text",   default: "1.2s",    desc: { en: "Length of one animation cycle.", ar: "مدة دورة رسوم متحركة واحدة." } },
      { name: "timing",    type: "select", options: ["linear","ease","ease-in-out","steps(5)"], default: "linear", desc: { en: "Speed curve.", ar: "منحنى السرعة." } },
      { name: "iteration", type: "select", options: ["1","2","3","infinite"], default: "infinite", desc: { en: "How many times to repeat the animation.", ar: "عدد مرات تكرار الرسوم المتحركة." } },
      { name: "direction",  type: "select", options: ["normal","reverse","alternate","alternate-reverse"], default: "normal", desc: { en: "Whether animation plays forward, backward, or alternates.", ar: "ما إذا كانت الرسوم المتحركة تعمل للأمام أو للخلف أو بالتناوب." } },
    ],
    apply: (v, el) => {
      const styleId = "bwg-anim-styles";
      let s = document.getElementById(styleId);
      if (!s) { s = document.createElement("style"); s.id = styleId; document.head.appendChild(s); }
      s.textContent = `
        @keyframes spin    { to { transform: rotate(360deg); } }
        @keyframes pulse   { 0%,100%{transform:scale(1);}50%{transform:scale(1.25);} }
        @keyframes bounce  { 0%,100%{transform:translateY(0);}50%{transform:translateY(-30px);} }
        @keyframes fadeIn  { from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);} }
        @keyframes slideIn { from{transform:translateX(-60px);opacity:0;}to{transform:translateX(0);opacity:1;} }
        @keyframes shake   { 0%,100%{transform:translateX(0);}20%,60%{transform:translateX(-8px);}40%,80%{transform:translateX(8px);} }
      `;
      el.style.animation = `${v.name} ${v.duration} ${v.timing} ${v.iteration} ${v.direction}`;
    },
    code:  (v) => `@keyframes ${v.name} { /* ... */ }\n\n.element {\n  animation: ${v.name} ${v.duration} ${v.timing} ${v.iteration} ${v.direction};\n}`
  },
  {
    prop: "animation-fill-mode",
    category: "Transition & Animation",
    desc: { en: "Determines how an animation affects the element before it starts and after it ends.", ar: "يحدد كيف تؤثر الرسوم المتحركة على العنصر قبل بدئها وبعد انتهائها." },
    attrs: [
      { name: "animation-fill-mode", type: "select", options: ["none","forwards","backwards","both"], default: "forwards", desc: { en: "forwards keeps the final keyframe state after animation ends.", ar: "forwards يحتفظ بحالة الإطار المفتاحي النهائي بعد انتهاء الرسوم المتحركة." } },
    ],
    apply: (v, el) => {
      const styleId = "bwg-fill-styles";
      let s = document.getElementById(styleId);
      if (!s) { s = document.createElement("style"); s.id = styleId; document.head.appendChild(s); }
      s.textContent = `@keyframes growBig { from{transform:scale(0.3);opacity:0.2;} to{transform:scale(1.2);opacity:1;} }`;
      el.style.animation          = `growBig 1.5s ease`;
      el.style.animationFillMode  = v["animation-fill-mode"];
      el.style.animationIterationCount = "1";
    },
    code:  (v) => `.element {\n  animation: myAnim 1.5s ease;\n  animation-fill-mode: ${v["animation-fill-mode"]};\n}`
  },

  /* ── CATEGORY: VISUAL EFFECTS ──────────────────────────────────── */
  {
    prop: "opacity",
    category: "Visual Effects",
    desc: { en: "Sets the transparency of an element AND all its children. 1 = fully visible, 0 = invisible.", ar: "يضبط شفافية العنصر وجميع أبنائه. 1 = مرئي بالكامل، 0 = غير مرئي." },
    attrs: [
      { name: "opacity", type: "text", default: "0.5", desc: { en: "A value between 0 (invisible) and 1 (fully opaque). Affects the entire element including text.", ar: "قيمة بين 0 (غير مرئي) و1 (معتم بالكامل). يؤثر على العنصر بالكامل بما في ذلك النص." } },
    ],
    apply: (v, el) => { el.style.opacity = v.opacity; },
    code:  (v) => `.element {\n  opacity: ${v.opacity};\n}`
  },
  {
    prop: "filter",
    category: "Visual Effects",
    desc: { en: "Applies graphical effects like blur, brightness, contrast, or hue-rotation to an element.", ar: "يطبق تأثيرات رسومية مثل التمويه والسطوع والتباين ودوران تدرج اللون على العنصر." },
    attrs: [
      { name: "function", type: "select", options: ["blur","brightness","contrast","grayscale","hue-rotate","invert","saturate","sepia","drop-shadow"], default: "blur", desc: { en: "CSS filter function to apply.", ar: "دالة تصفية CSS المراد تطبيقها." } },
      { name: "value",    type: "text",   default: "4px", desc: { en: "blur → px. brightness/contrast/saturate → 0–2 or %. grayscale/invert/sepia → 0–1. hue-rotate → deg.", ar: "blur → px. brightness/contrast/saturate → 0–2 أو %. grayscale/invert/sepia → 0–1. hue-rotate → درجة." } },
    ],
    apply: (v, el) => {
      el.style.backgroundImage = "url('https://picsum.photos/160/80')";
      el.style.backgroundSize  = "cover";
      el.style.backgroundPosition = "center";
      el.innerHTML = "";
      if (v.function === "drop-shadow") el.style.filter = `drop-shadow(3px 3px 6px rgba(0,0,0,0.6))`;
      else el.style.filter = `${v.function}(${v.value})`;
    },
    code:  (v) => `.element {\n  filter: ${v.function}(${v.value});\n}`
  },
  {
    prop: "mix-blend-mode",
    category: "Visual Effects",
    desc: { en: "Defines how an element's content blends with the content of the element below it.", ar: "يحدد كيف يمتزج محتوى العنصر مع محتوى العنصر الموجود تحته." },
    attrs: [
      { name: "mix-blend-mode", type: "select", options: ["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","soft-light","difference","exclusion","hue","saturation","color","luminosity"], default: "multiply", desc: { en: "Blend modes borrowed from photo editing — multiply darkens, screen lightens.", ar: "أوضاع المزج مستعارة من تحرير الصور — multiply يُعتّم، screen يُضيء." } },
    ],
    apply: (v, el) => {
      el.style.position = "relative"; el.style.overflow = "hidden";
      el.style.backgroundImage = "url('https://picsum.photos/160/80')";
      el.style.backgroundSize  = "cover";
      const overlay = document.createElement("div");
      overlay.style.cssText = `position:absolute;inset:0;background:linear-gradient(135deg,#5b8dee,#8b5cf6);mix-blend-mode:${v["mix-blend-mode"]};`;
      el.innerHTML = ""; el.appendChild(overlay);
    },
    code:  (v) => `.overlay {\n  mix-blend-mode: ${v["mix-blend-mode"]};\n}`
  },
  {
    prop: "clip-path",
    category: "Visual Effects",
    desc: { en: "Clips an element to a custom shape using geometric or polygon values.", ar: "يقص العنصر بشكل مخصص باستخدام قيم هندسية أو متعددة الأضلاع." },
    attrs: [
      { name: "clip-path", type: "select", options: ["circle(50%)","ellipse(60% 40%)","polygon(50% 0%, 100% 100%, 0% 100%)","polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)","inset(10%)"], default: "circle(50%)", desc: { en: "Defines the clipping shape.", ar: "يحدد شكل القص." } },
    ],
    apply: (v, el) => { el.style.clipPath = v["clip-path"]; },
    code:  (v) => `.element {\n  clip-path: ${v["clip-path"]};\n}`
  },
  {
    prop: "cursor",
    category: "Visual Effects",
    desc: { en: "Changes the mouse cursor when hovering over an element.", ar: "يغير مؤشر الماوس عند التمرير فوق عنصر." },
    attrs: [
      { name: "cursor", type: "select", options: ["default","pointer","text","move","grab","grabbing","crosshair","not-allowed","wait","zoom-in","zoom-out","help","cell","col-resize","row-resize"], default: "pointer", desc: { en: "Choose the cursor style to display.", ar: "اختر نمط المؤشر المراد عرضه." } },
    ],
    apply: (v, el) => { el.style.cursor = v.cursor; },
    code:  (v) => `.element {\n  cursor: ${v.cursor};\n}`
  },
  {
    prop: "user-select",
    category: "Visual Effects",
    desc: { en: "Controls whether the user can select/highlight text in an element.", ar: "يتحكم في ما إذا كان بإمكان المستخدم تحديد النص في العنصر." },
    attrs: [
      { name: "user-select", type: "select", options: ["auto","none","text","all"], default: "none", desc: { en: "none prevents text selection — useful for UI labels.", ar: "none يمنع تحديد النص — مفيد لتسميات واجهة المستخدم." } },
    ],
    apply: (v, el) => { el.style.userSelect = v["user-select"]; el.innerHTML = `<span style="font-size:0.85rem;">Try to select this text</span>`; },
    code:  (v) => `.element {\n  user-select: ${v["user-select"]};\n}`
  },
  {
    prop: "pointer-events",
    category: "Visual Effects",
    desc: { en: "Controls whether an element can receive mouse/touch events.", ar: "يتحكم في ما إذا كان العنصر يمكنه استقبال أحداث الماوس/اللمس." },
    attrs: [
      { name: "pointer-events", type: "select", options: ["auto","none"], default: "none", desc: { en: "none makes the element click-through — events pass to elements below.", ar: "none يجعل العنصر شفافاً للنقرات — الأحداث تمر للعناصر الموجودة تحته." } },
    ],
    apply: (v, el) => { el.style.pointerEvents = v["pointer-events"]; el.style.cursor = v["pointer-events"] === "none" ? "not-allowed" : "pointer"; el.title = v["pointer-events"] === "none" ? "Can't click me!" : "Can click!"; },
    code:  (v) => `.element {\n  pointer-events: ${v["pointer-events"]};\n}`
  },

  /* ── CATEGORY: PSEUDO-CLASSES ──────────────────────────────────── */
  {
    prop: ":hover",
    category: "Pseudo-Classes",
    desc: { en: "Applies styles when the user's mouse pointer is over the element.", ar: "يطبق الأنماط عندما يكون مؤشر الماوس فوق العنصر." },
    attrs: [
      { name: "hover-bg",        type: "text", default: "#34d399",  desc: { en: "Background colour on hover.", ar: "لون الخلفية عند التمرير." } },
      { name: "hover-scale",     type: "text", default: "1.1",      desc: { en: "Scale transform on hover.", ar: "تحجيم التحويل عند التمرير." } },
      { name: "transition-time", type: "text", default: "0.3s",     desc: { en: "Transition duration.", ar: "مدة الانتقال." } },
    ],
    apply: (v, el) => {
      el.style.transition = `all ${v["transition-time"]} ease`;
      el.style.cursor     = "pointer";
      el.onmouseenter     = () => { el.style.backgroundColor = v["hover-bg"]; el.style.transform = `scale(${v["hover-scale"]})`; };
      el.onmouseleave     = () => { el.style.backgroundColor = "#5b8dee"; el.style.transform = "scale(1)"; };
    },
    code:  (v) => `.element {\n  background: #5b8dee;\n  transition: all ${v["transition-time"]} ease;\n}\n.element:hover {\n  background: ${v["hover-bg"]};\n  transform: scale(${v["hover-scale"]});\n}`
  },
  {
    prop: ":focus",
    category: "Pseudo-Classes",
    desc: { en: "Applies styles when an element receives keyboard or programmatic focus.", ar: "يطبق الأنماط عندما يتلقى العنصر التركيز عبر لوحة المفاتيح أو برمجياً." },
    attrs: [
      { name: "outline-color", type: "text", default: "#5b8dee", desc: { en: "Outline colour when focused.", ar: "لون المخطط الخارجي عند التركيز." } },
      { name: "outline-width", type: "text", default: "3px",     desc: { en: "Outline thickness.", ar: "سُمك المخطط الخارجي." } },
    ],
    apply: (v, el) => {
      el.innerHTML = `<input type="text" placeholder="Click here to focus" style="padding:8px 12px;border:2px solid #555;border-radius:8px;outline:none;font-size:0.85rem;background:transparent;color:inherit;width:100%;cursor:text;" onfocus="this.style.outline='${v["outline-width"]} solid ${v["outline-color"]}'" onblur="this.style.outline='none'" />`;
    },
    code:  (v) => `.element:focus {\n  outline: ${v["outline-width"]} solid ${v["outline-color"]};\n}`
  },
  {
    prop: ":active",
    category: "Pseudo-Classes",
    desc: { en: "Applies styles while the element is being clicked/activated.", ar: "يطبق الأنماط أثناء النقر على العنصر/تفعيله." },
    attrs: [
      { name: "active-bg",    type: "text", default: "#f43f5e", desc: { en: "Background colour while active (pressed).", ar: "لون الخلفية أثناء النشاط (الضغط)." } },
      { name: "active-scale", type: "text", default: "0.94",    desc: { en: "Scale while pressed — creates a press-down effect.", ar: "التحجيم أثناء الضغط — ينشئ تأثير الضغط للأسفل." } },
    ],
    apply: (v, el) => {
      el.innerHTML = `<button style="padding:10px 24px;background:#5b8dee;color:#fff;border:none;border-radius:8px;cursor:pointer;font-size:0.9rem;transition:all 0.15s ease;" onmousedown="this.style.background='${v["active-bg"]}';this.style.transform='scale(${v["active-scale"]})';" onmouseup="this.style.background='#5b8dee';this.style.transform='scale(1)';" onmouseleave="this.style.background='#5b8dee';this.style.transform='scale(1)';">Press Me</button>`;
    },
    code:  (v) => `.button:active {\n  background: ${v["active-bg"]};\n  transform: scale(${v["active-scale"]});\n}`
  },
  {
    prop: ":visited",
    category: "Pseudo-Classes",
    desc: { en: "Applies styles to links that the user has already visited.", ar: "يطبق الأنماط على الروابط التي زارها المستخدم من قبل." },
    attrs: [
      { name: "visited-color", type: "text", default: "#8b5cf6", desc: { en: "Colour of visited links.", ar: "لون الروابط المزارة." } },
    ],
    apply: (v, el) => {
      el.innerHTML = `<a href="#" style="color:#5b8dee;font-size:0.9rem;" onclick="this.style.color='${v["visited-color"]}';return false;">Click to simulate visited link</a>`;
    },
    code:  (v) => `a:visited {\n  color: ${v["visited-color"]};\n}`
  },
  {
    prop: ":nth-child()",
    category: "Pseudo-Classes",
    desc: { en: "Selects elements based on their position among siblings. Works with numbers, keywords (odd/even), or formulas (2n+1).", ar: "يختار العناصر بناءً على موضعها بين أشقائها. يعمل مع الأرقام، الكلمات المفتاحية (odd/even)، أو الصيغ (2n+1)." },
    attrs: [
      { name: "pattern",    type: "select", options: ["odd","even","2","3","2n+1","3n","4n+2"], default: "odd",      desc: { en: "Which children to select.", ar: "الأبناء المراد اختيارهم." } },
      { name: "color",      type: "text",   default: "#34d399", desc: { en: "Highlight colour for matched children.", ar: "لون التمييز للأبناء المطابقين." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.flexDirection = "column"; el.style.gap = "4px";
      const items = ["Item 1","Item 2","Item 3","Item 4","Item 5","Item 6"];
      // Simulate nth-child pattern
      const matchPattern = (i) => {
        const n = i + 1;
        const p = v.pattern;
        if (p === "odd")  return n % 2 !== 0;
        if (p === "even") return n % 2 === 0;
        if (/^\d+$/.test(p)) return n === parseInt(p);
        if (p === "2n+1") return n % 2 !== 0;
        if (p === "3n")   return n % 3 === 0;
        if (p === "4n+2") return (n - 2) % 4 === 0;
        return false;
      };
      el.innerHTML = items.map((t,i) => `<div style="padding:4px 10px;border-radius:6px;font-size:.78rem;background:${matchPattern(i) ? v.color : "var(--surface)"};color:${matchPattern(i) ? "#fff" : "var(--text)"};">${t}</div>`).join("");
    },
    code:  (v) => `.list-item:nth-child(${v.pattern}) {\n  background: ${v.color};\n}`
  },
  {
    prop: ":first-child / :last-child",
    category: "Pseudo-Classes",
    desc: { en: ":first-child selects the first element among its siblings; :last-child selects the last one.", ar: ":first-child يختار العنصر الأول بين أشقائه؛ :last-child يختار الأخير." },
    attrs: [
      { name: "first-color", type: "text", default: "#5b8dee",  desc: { en: "Colour applied to first-child.", ar: "اللون المطبق على first-child." } },
      { name: "last-color",  type: "text", default: "#f43f5e",  desc: { en: "Colour applied to last-child.", ar: "اللون المطبق على last-child." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.gap = "6px";
      const colors = [v["first-color"],"#8b5cf6","#34d399", v["last-color"]];
      el.innerHTML = colors.map((c,i) => `<div style="width:40px;height:40px;border-radius:8px;background:${c};"></div>`).join("");
    },
    code:  (v) => `.item:first-child {\n  background: ${v["first-color"]};\n}\n.item:last-child {\n  background: ${v["last-color"]};\n}`
  },
  {
    prop: ":not()",
    category: "Pseudo-Classes",
    desc: { en: "Selects all elements that do NOT match the given selector.", ar: "يختار جميع العناصر التي لا تطابق المحدد المُعطى." },
    attrs: [
      { name: "excluded-color", type: "text", default: "#f43f5e", desc: { en: "Colour for the excluded item.", ar: "لون العنصر المستثنى." } },
      { name: "rest-color",     type: "text", default: "#5b8dee", desc: { en: "Colour for all other items.", ar: "لون جميع العناصر الأخرى." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.gap = "6px";
      el.innerHTML = `<div style="width:40px;height:40px;border-radius:8px;background:${v["rest-color"]};"></div><div style="width:40px;height:40px;border-radius:8px;background:${v["excluded-color"]};" title=".excluded"></div><div style="width:40px;height:40px;border-radius:8px;background:${v["rest-color"]};"></div><div style="width:40px;height:40px;border-radius:8px;background:${v["rest-color"]};"></div>`;
    },
    code:  (v) => `.item:not(.excluded) {\n  background: ${v["rest-color"]};\n}\n.excluded {\n  background: ${v["excluded-color"]};\n}`
  },
  {
    prop: ":checked",
    category: "Pseudo-Classes",
    desc: { en: "Applies styles to checkbox or radio inputs that are checked.", ar: "يطبق الأنماط على مدخلات مربع الاختيار أو زر الاختيار المحددة." },
    attrs: [
      { name: "checked-color", type: "text", default: "#34d399", desc: { en: "Colour when checked.", ar: "اللون عند التحديد." } },
    ],
    apply: (v, el) => {
      const styleId = "bwg-checked-styles";
      let s = document.getElementById(styleId);
      if (!s) { s = document.createElement("style"); s.id = styleId; document.head.appendChild(s); }
      s.textContent = `.bwg-check-demo:checked { accent-color: ${v["checked-color"]}; outline: 2px solid ${v["checked-color"]}; }`;
      el.innerHTML = `<label style="display:flex;align-items:center;gap:8px;font-size:0.85rem;cursor:pointer;"><input type="checkbox" class="bwg-check-demo" style="width:18px;height:18px;cursor:pointer;" checked /> Check me!</label>`;
    },
    code:  (v) => `input:checked {\n  accent-color: ${v["checked-color"]};\n}`
  },
  {
    prop: ":disabled / :enabled",
    category: "Pseudo-Classes",
    desc: { en: ":disabled targets form elements that are disabled; :enabled targets those that are not.", ar: ":disabled يستهدف عناصر النموذج المعطلة؛ :enabled يستهدف العناصر النشطة." },
    attrs: [
      { name: "disabled-opacity", type: "text", default: "0.4", desc: { en: "Opacity for the disabled state.", ar: "الشفافية لحالة التعطيل." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.flexDirection = "column"; el.style.gap = "8px";
      el.innerHTML = `<input type="text" value="Enabled input" style="padding:6px 10px;border:2px solid #5b8dee;border-radius:6px;font-size:0.8rem;background:transparent;color:inherit;" /><input type="text" value="Disabled input" disabled style="padding:6px 10px;border:2px solid #888;border-radius:6px;font-size:0.8rem;opacity:${v["disabled-opacity"]};cursor:not-allowed;background:transparent;color:inherit;" />`;
    },
    code:  (v) => `input:disabled {\n  opacity: ${v["disabled-opacity"]};\n  cursor: not-allowed;\n}`
  },
  {
    prop: ":empty",
    category: "Pseudo-Classes",
    desc: { en: "Selects elements that have no children (including no text nodes).", ar: "يختار العناصر التي ليس لها أبناء (بما في ذلك عدم وجود عقد نصية)." },
    attrs: [
      { name: "empty-bg",    type: "text", default: "#f43f5e33", desc: { en: "Background for empty elements.", ar: "الخلفية للعناصر الفارغة." } },
      { name: "empty-border",type: "text", default: "#f43f5e",   desc: { en: "Border colour for empty elements.", ar: "لون الحد للعناصر الفارغة." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.gap = "8px"; el.style.alignItems = "center";
      el.innerHTML = `<div style="width:60px;height:40px;border-radius:8px;background:${v["empty-bg"]};border:2px dashed ${v["empty-border"]};"></div><div style="width:60px;height:40px;border-radius:8px;background:#5b8dee;display:flex;align-items:center;justify-content:center;color:#fff;font-size:.7rem;">text</div>`;
    },
    code:  (v) => `.element:empty {\n  background: ${v["empty-bg"]};\n  border: 2px dashed ${v["empty-border"]};\n}`
  },
  {
    prop: ":is() / :where()",
    category: "Pseudo-Classes",
    desc: { en: ":is() matches any element from a selector list — reduces repetition. :where() is the same but has zero specificity.", ar: ":is() يطابق أي عنصر من قائمة محددات — يقلل التكرار. :where() هو نفسه لكن له صفر خصوصية." },
    attrs: [
      { name: "color", type: "text", default: "#34d399", desc: { en: "Applied colour to matched elements.", ar: "اللون المطبق على العناصر المطابقة." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.flexDirection = "column"; el.style.gap = "4px";
      el.innerHTML = `<h4 style="margin:0;color:${v.color};font-size:.9rem;">Heading matched</h4><p style="margin:0;color:${v.color};font-size:.8rem;">Paragraph matched</p><span style="color:var(--text-2);font-size:.75rem;">span not matched</span>`;
    },
    code:  (v) => `:is(h1, h2, h3, h4, p) {\n  color: ${v.color};\n}`
  },
  {
    prop: ":has()",
    category: "Pseudo-Classes",
    desc: { en: "Selects a parent element that contains a specific child — the CSS 'parent selector'.", ar: "يختار العنصر الأب الذي يحتوي على ابن محدد — 'محدد الأب' في CSS." },
    attrs: [
      { name: "has-color",    type: "text", default: "#5b8dee33", desc: { en: "Background for the parent that HAS the child.", ar: "الخلفية للأب الذي يحتوي على الابن." } },
      { name: "border-color", type: "text", default: "#5b8dee",   desc: { en: "Border for the matching parent.", ar: "الحد للأب المطابق." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.flexDirection = "column"; el.style.gap = "8px";
      el.innerHTML = `<div style="padding:8px 12px;border-radius:8px;background:${v["has-color"]};border:2px solid ${v["border-color"]};font-size:.8rem;">Card <strong>with</strong> a button: <button style="padding:2px 8px;background:#5b8dee;color:#fff;border:none;border-radius:4px;font-size:.7rem;">Btn</button></div><div style="padding:8px 12px;border-radius:8px;border:2px solid transparent;font-size:.8rem;">Card without a button</div>`;
    },
    code:  (v) => `.card:has(button) {\n  background: ${v["has-color"]};\n  border: 2px solid ${v["border-color"]};\n}`
  },

  /* ── CATEGORY: PSEUDO-ELEMENTS ─────────────────────────────────── */
  {
    prop: "::before",
    category: "Pseudo-Elements",
    desc: { en: "Inserts generated content as the first child of an element — purely decorative, not in the DOM.", ar: "يُدرج محتوى مُولَّداً كأول ابن للعنصر — زخرفي بحت، غير موجود في DOM." },
    attrs: [
      { name: "content",    type: "text", default: "★ ", desc: { en: "The text or symbol to insert before the element.", ar: "النص أو الرمز المراد إدراجه قبل العنصر." } },
      { name: "color",      type: "text", default: "#f97316", desc: { en: "Colour of the ::before content.", ar: "لون محتوى ::before." } },
    ],
    apply: (v, el) => {
      const styleId = "bwg-before-styles";
      let s = document.getElementById(styleId);
      if (!s) { s = document.createElement("style"); s.id = styleId; document.head.appendChild(s); }
      s.textContent = `.bwg-before-demo::before { content: "${v.content.replace(/"/g,"'")}"; color: ${v.color}; font-size:1rem; }`;
      el.innerHTML = `<span class="bwg-before-demo" style="font-size:.9rem;">Hello World</span>`;
    },
    code:  (v) => `.element::before {\n  content: "${v.content}";\n  color: ${v.color};\n}`
  },
  {
    prop: "::after",
    category: "Pseudo-Elements",
    desc: { en: "Inserts generated content as the last child of an element. Commonly used for decorative shapes and icons.", ar: "يُدرج محتوى مُولَّداً كآخر ابن للعنصر. يُستخدم عادةً للأشكال الزخرفية والأيقونات." },
    attrs: [
      { name: "content", type: "text", default: " ✓",    desc: { en: "Content to insert after.", ar: "المحتوى المراد إدراجه بعد." } },
      { name: "color",   type: "text", default: "#34d399", desc: { en: "Colour of ::after content.", ar: "لون محتوى ::after." } },
    ],
    apply: (v, el) => {
      const styleId = "bwg-after-styles";
      let s = document.getElementById(styleId);
      if (!s) { s = document.createElement("style"); s.id = styleId; document.head.appendChild(s); }
      s.textContent = `.bwg-after-demo::after { content: "${v.content.replace(/"/g,"'")}"; color: ${v.color}; font-size:1rem; font-weight:700; }`;
      el.innerHTML = `<span class="bwg-after-demo" style="font-size:.9rem;">Task done</span>`;
    },
    code:  (v) => `.element::after {\n  content: "${v.content}";\n  color: ${v.color};\n}`
  },
  {
    prop: "::first-line",
    category: "Pseudo-Elements",
    desc: { en: "Applies styles to only the first rendered line of a text block.", ar: "يطبق الأنماط على السطر الأول المُعرَض فقط من كتلة النص." },
    attrs: [
      { name: "color",       type: "text",   default: "#5b8dee",  desc: { en: "Colour of the first line.", ar: "لون السطر الأول." } },
      { name: "font-weight", type: "select", options: ["400","600","700","900"], default: "700", desc: { en: "Font weight for the first line.", ar: "وزن الخط للسطر الأول." } },
    ],
    apply: (v, el) => {
      const styleId = "bwg-firstline-styles";
      let s = document.getElementById(styleId);
      if (!s) { s = document.createElement("style"); s.id = styleId; document.head.appendChild(s); }
      s.textContent = `.bwg-firstline-demo::first-line { color: ${v.color}; font-weight: ${v["font-weight"]}; }`;
      el.innerHTML = `<p class="bwg-firstline-demo" style="font-size:.8rem;line-height:1.6;width:180px;margin:0;">The first line of this paragraph is styled differently using the ::first-line pseudo-element.</p>`;
    },
    code:  (v) => `.element::first-line {\n  color: ${v.color};\n  font-weight: ${v["font-weight"]};\n}`
  },
  {
    prop: "::first-letter",
    category: "Pseudo-Elements",
    desc: { en: "Styles only the first letter of a text block — classic drop-cap effect.", ar: "ينسّق الحرف الأول فقط من كتلة النص — تأثير الحرف الأكبر الكلاسيكي." },
    attrs: [
      { name: "font-size", type: "text", default: "2.5rem",  desc: { en: "Size of the first letter.", ar: "حجم الحرف الأول." } },
      { name: "color",     type: "text", default: "#f97316",  desc: { en: "Colour of the first letter.", ar: "لون الحرف الأول." } },
      { name: "float",     type: "select", options: ["left","none"], default: "left", desc: { en: "left creates a drop-cap.", ar: "left ينشئ حرفاً هابطاً." } },
    ],
    apply: (v, el) => {
      const styleId = "bwg-firstletter-styles";
      let s = document.getElementById(styleId);
      if (!s) { s = document.createElement("style"); s.id = styleId; document.head.appendChild(s); }
      s.textContent = `.bwg-fl-demo::first-letter { font-size: ${v["font-size"]}; color: ${v.color}; float: ${v.float}; line-height: 1; margin-right: 4px; font-weight:900; }`;
      el.innerHTML = `<p class="bwg-fl-demo" style="font-size:.82rem;line-height:1.5;width:170px;margin:0;">Once upon a time in a land of CSS styling...</p>`;
    },
    code:  (v) => `.element::first-letter {\n  font-size: ${v["font-size"]};\n  color: ${v.color};\n  float: ${v.float};\n}`
  },
  {
    prop: "::placeholder",
    category: "Pseudo-Elements",
    desc: { en: "Styles the placeholder text inside input and textarea elements.", ar: "ينسّق النص التوجيهي داخل عناصر input وtextarea." },
    attrs: [
      { name: "color",      type: "text",   default: "#8b5cf6",  desc: { en: "Colour of the placeholder text.", ar: "لون النص التوجيهي." } },
      { name: "font-style", type: "select", options: ["normal","italic"], default: "italic", desc: { en: "Style of placeholder text.", ar: "أسلوب النص التوجيهي." } },
    ],
    apply: (v, el) => {
      const styleId = "bwg-placeholder-styles";
      let s = document.getElementById(styleId);
      if (!s) { s = document.createElement("style"); s.id = styleId; document.head.appendChild(s); }
      s.textContent = `.bwg-ph-demo::placeholder { color: ${v.color}; font-style: ${v["font-style"]}; }`;
      el.innerHTML = `<input class="bwg-ph-demo" type="text" placeholder="Styled placeholder…" style="padding:8px 12px;border:2px solid #5b8dee;border-radius:8px;outline:none;font-size:0.85rem;width:100%;background:transparent;color:inherit;" />`;
    },
    code:  (v) => `input::placeholder {\n  color: ${v.color};\n  font-style: ${v["font-style"]};\n}`
  },
  {
    prop: "::selection",
    category: "Pseudo-Elements",
    desc: { en: "Styles the highlighted portion of text when a user selects it.", ar: "ينسّق الجزء المُظلَّل من النص عندما يحدده المستخدم." },
    attrs: [
      { name: "background", type: "text", default: "#5b8dee",  desc: { en: "Highlight background colour.", ar: "لون خلفية التظليل." } },
      { name: "color",      type: "text", default: "#ffffff",  desc: { en: "Text colour when selected.", ar: "لون النص عند التحديد." } },
    ],
    apply: (v, el) => {
      const styleId = "bwg-selection-styles";
      let s = document.getElementById(styleId);
      if (!s) { s = document.createElement("style"); s.id = styleId; document.head.appendChild(s); }
      s.textContent = `.bwg-sel-demo::selection { background: ${v.background}; color: ${v.color}; }`;
      el.innerHTML = `<p class="bwg-sel-demo" style="font-size:.82rem;margin:0;line-height:1.6;">Try selecting this text with your mouse to see the custom selection colour in action!</p>`;
    },
    code:  (v) => `::selection {\n  background: ${v.background};\n  color: ${v.color};\n}`
  },
  {
    prop: "::marker",
    category: "Pseudo-Elements",
    desc: { en: "Styles the bullet or number marker of list items.", ar: "ينسّق علامة النقطة أو الرقم في عناصر القائمة." },
    attrs: [
      { name: "color",   type: "text", default: "#f97316",  desc: { en: "Colour of the list marker.", ar: "لون علامة القائمة." } },
      { name: "content", type: "text", default: "▶ ",       desc: { en: "Custom marker character (overrides default bullet).", ar: "حرف العلامة المخصص (يُستبدل به النقطة الافتراضية)." } },
    ],
    apply: (v, el) => {
      const styleId = "bwg-marker-styles";
      let s = document.getElementById(styleId);
      if (!s) { s = document.createElement("style"); s.id = styleId; document.head.appendChild(s); }
      s.textContent = `.bwg-marker-demo li::marker { color: ${v.color}; content: "${v.content.replace(/"/g,"'")}"; }`;
      el.innerHTML = `<ul class="bwg-marker-demo" style="padding-left:28px;font-size:.82rem;line-height:2;margin:0;"><li>First item</li><li>Second item</li><li>Third item</li></ul>`;
    },
    code:  (v) => `li::marker {\n  color: ${v.color};\n  content: "${v.content}";\n}`
  },
  {
    prop: "::scrollbar",
    category: "Pseudo-Elements",
    desc: { en: "Styles the scrollbar appearance in WebKit browsers (Chrome, Safari, Edge).", ar: "ينسّق مظهر شريط التمرير في متصفحات WebKit (Chrome وSafari وEdge)." },
    attrs: [
      { name: "width",      type: "text", default: "8px",     desc: { en: "Width of the scrollbar track.", ar: "عرض مسار شريط التمرير." } },
      { name: "track-color",type: "text", default: "#1a1e2a",  desc: { en: "Background colour of the scrollbar track.", ar: "لون خلفية مسار شريط التمرير." } },
      { name: "thumb-color",type: "text", default: "#5b8dee",  desc: { en: "Colour of the scrollbar thumb (the draggable part).", ar: "لون المقبض المتحرك لشريط التمرير." } },
    ],
    apply: (v, el) => {
      const styleId = "bwg-scrollbar-styles";
      let s = document.getElementById(styleId);
      if (!s) { s = document.createElement("style"); s.id = styleId; document.head.appendChild(s); }
      s.textContent = `.bwg-sb-demo::-webkit-scrollbar{width:${v.width};} .bwg-sb-demo::-webkit-scrollbar-track{background:${v["track-color"]};border-radius:4px;} .bwg-sb-demo::-webkit-scrollbar-thumb{background:${v["thumb-color"]};border-radius:4px;}`;
      el.innerHTML = `<div class="bwg-sb-demo" style="height:80px;overflow-y:scroll;padding:6px 10px;font-size:.75rem;line-height:2;border:1px solid var(--border);border-radius:8px;">Line 1 of content<br>Line 2 of content<br>Line 3 of content<br>Line 4 of content<br>Line 5 of content<br>Line 6 of content</div>`;
    },
    code:  (v) => `.element::-webkit-scrollbar {\n  width: ${v.width};\n}\n.element::-webkit-scrollbar-track {\n  background: ${v["track-color"]};\n}\n.element::-webkit-scrollbar-thumb {\n  background: ${v["thumb-color"]};\n  border-radius: 4px;\n}`
  },

  /* ── CATEGORY: @KEYFRAMES ANIMATIONS ──────────────────────────── */
  {
    prop: "@keyframes spin",
    category: "@Keyframes",
    desc: { en: "Rotates an element continuously — the classic loading spinner animation.", ar: "يدور العنصر باستمرار — رسوم متحركة كلاسيكية لمحاكاة التحميل." },
    attrs: [
      { name: "duration",  type: "text",   default: "1s",      desc: { en: "Duration of one full rotation.", ar: "مدة دوران كامل واحد." } },
      { name: "timing",    type: "select", options: ["linear","ease-in-out"], default: "linear", desc: { en: "linear makes it smooth; ease-in-out gives a more natural feel.", ar: "linear يجعله سلساً؛ ease-in-out يعطي إحساساً أكثر طبيعية." } },
      { name: "border-color", type: "text", default: "#5b8dee", desc: { en: "Spinner border colour.", ar: "لون حدود الدوار." } },
    ],
    apply: (v, el) => {
      injectKeyframes("spin-demo", "@keyframes spin-demo { to { transform: rotate(360deg); } }");
      el.style.border          = `4px solid ${v["border-color"]}33`;
      el.style.borderTopColor  = v["border-color"];
      el.style.borderRadius    = "50%";
      el.style.width           = "60px";
      el.style.height          = "60px";
      el.style.animation       = `spin-demo ${v.duration} ${v.timing} infinite`;
      el.innerHTML             = "";
    },
    code: (v) => `@keyframes spin {\n  to { transform: rotate(360deg); }\n}\n\n.spinner {\n  border: 4px solid ${v["border-color"]}33;\n  border-top-color: ${v["border-color"]};\n  border-radius: 50%;\n  width: 60px;\n  height: 60px;\n  animation: spin ${v.duration} ${v.timing} infinite;\n}`
  },
  {
    prop: "@keyframes pulse",
    category: "@Keyframes",
    desc: { en: "Scales an element up and down rhythmically — great for drawing attention to a button or icon.", ar: "يُكبّر العنصر ويُصغّره بإيقاع — رائع للفت الانتباه إلى زر أو أيقونة." },
    attrs: [
      { name: "duration",   type: "text", default: "1.4s",  desc: { en: "Duration of one pulse cycle.", ar: "مدة دورة نبض واحدة." } },
      { name: "scale",      type: "text", default: "1.2",   desc: { en: "Maximum scale at the peak of the pulse.", ar: "الحجم الأقصى عند ذروة النبض." } },
      { name: "color",      type: "text", default: "#f43f5e", desc: { en: "Element colour.", ar: "لون العنصر." } },
    ],
    apply: (v, el) => {
      injectKeyframes("pulse-demo", `@keyframes pulse-demo { 0%,100%{transform:scale(1);} 50%{transform:scale(${v.scale});} }`);
      el.style.backgroundColor = v.color;
      el.style.animation       = `pulse-demo ${v.duration} ease-in-out infinite`;
    },
    code: (v) => `@keyframes pulse {\n  0%, 100% { transform: scale(1); }\n  50%       { transform: scale(${v.scale}); }\n}\n\n.element {\n  animation: pulse ${v.duration} ease-in-out infinite;\n}`
  },
  {
    prop: "@keyframes bounce",
    category: "@Keyframes",
    desc: { en: "Makes an element jump up and down with a spring-like easing.", ar: "يجعل العنصر يقفز لأعلى ولأسفل بتسريع يشبه الزنبرك." },
    attrs: [
      { name: "duration",    type: "text", default: "0.9s",  desc: { en: "Duration of one bounce cycle.", ar: "مدة دورة ارتداد واحدة." } },
      { name: "height",      type: "text", default: "40px",  desc: { en: "How high it bounces (translateY amount).", ar: "ارتفاع الارتداد (مقدار translateY)." } },
    ],
    apply: (v, el) => {
      injectKeyframes("bounce-demo", `@keyframes bounce-demo { 0%,100%{transform:translateY(0);animation-timing-function:cubic-bezier(0.8,0,1,1);} 50%{transform:translateY(-${v.height});animation-timing-function:cubic-bezier(0,0,0.2,1);} }`);
      el.style.animation = `bounce-demo ${v.duration} infinite`;
    },
    code: (v) => `@keyframes bounce {\n  0%, 100% { transform: translateY(0); }\n  50%       { transform: translateY(-${v.height}); }\n}\n\n.element {\n  animation: bounce ${v.duration} infinite;\n}`
  },
  {
    prop: "@keyframes fadeIn",
    category: "@Keyframes",
    desc: { en: "Fades an element in from transparent while sliding it up from below.", ar: "يُظهر العنصر تدريجياً من الشفافية مع انزلاقه للأعلى من الأسفل." },
    attrs: [
      { name: "duration",   type: "text", default: "0.8s",  desc: { en: "Fade-in duration.", ar: "مدة الظهور التدريجي." } },
      { name: "translateY", type: "text", default: "24px",  desc: { en: "Starting vertical offset.", ar: "الإزاحة الرأسية الابتدائية." } },
      { name: "timing",     type: "select", options: ["ease","ease-out","cubic-bezier(0.34,1.56,0.64,1)"], default: "ease-out", desc: { en: "Easing function.", ar: "دالة التسريع." } },
    ],
    apply: (v, el) => {
      injectKeyframes("fadeIn-demo", `@keyframes fadeIn-demo { from{opacity:0;transform:translateY(${v.translateY});} to{opacity:1;transform:translateY(0);} }`);
      el.style.animation = `fadeIn-demo ${v.duration} ${v.timing}`;
      el.style.animationFillMode = "both";
    },
    code: (v) => `@keyframes fadeIn {\n  from { opacity: 0; transform: translateY(${v.translateY}); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n\n.element {\n  animation: fadeIn ${v.duration} ${v.timing};\n  animation-fill-mode: both;\n}`
  },
  {
    prop: "@keyframes slideIn",
    category: "@Keyframes",
    desc: { en: "Slides an element in from outside the screen on the left.", ar: "يُحرّك العنصر للداخل من خارج الشاشة على الجانب الأيسر." },
    attrs: [
      { name: "duration",    type: "text",   default: "0.6s",  desc: { en: "Slide duration.", ar: "مدة الانزلاق." } },
      { name: "from",        type: "select", options: ["left","right","top","bottom"], default: "left", desc: { en: "Direction to slide in from.", ar: "الاتجاه الذي ينزلق منه." } },
    ],
    apply: (v, el) => {
      const fromMap = { left: "translateX(-80px)", right: "translateX(80px)", top: "translateY(-80px)", bottom: "translateY(80px)" };
      injectKeyframes("slideIn-demo", `@keyframes slideIn-demo { from{opacity:0;transform:${fromMap[v.from]};} to{opacity:1;transform:translate(0);} }`);
      el.style.animation         = `slideIn-demo ${v.duration} ease-out`;
      el.style.animationFillMode = "both";
    },
    code: (v) => {
      const fromMap = { left: "translateX(-80px)", right: "translateX(80px)", top: "translateY(-80px)", bottom: "translateY(80px)" };
      return `@keyframes slideIn {\n  from { opacity: 0; transform: ${fromMap[v.from]}; }\n  to   { opacity: 1; transform: translate(0); }\n}\n\n.element {\n  animation: slideIn ${v.duration} ease-out;\n}`;
    }
  },
  {
    prop: "@keyframes shake",
    category: "@Keyframes",
    desc: { en: "Shakes an element left and right — typically used for error/validation feedback.", ar: "يُحرّك العنصر يساراً ويميناً — يُستخدم عادةً لتغذية الراجعة عن الأخطاء والتحقق." },
    attrs: [
      { name: "duration",  type: "text", default: "0.5s",  desc: { en: "Duration of the shake.", ar: "مدة الاهتزاز." } },
      { name: "intensity", type: "text", default: "10px",  desc: { en: "How far it shakes to each side.", ar: "مدى الاهتزاز لكل جانب." } },
    ],
    apply: (v, el) => {
      injectKeyframes("shake-demo", `@keyframes shake-demo { 0%,100%{transform:translateX(0);} 20%,60%{transform:translateX(-${v.intensity});} 40%,80%{transform:translateX(${v.intensity});} }`);
      el.style.animation = `shake-demo ${v.duration} ease-in-out`;
      el.style.animationIterationCount = "infinite";
    },
    code: (v) => `@keyframes shake {\n  0%,100% { transform: translateX(0); }\n  20%,60% { transform: translateX(-${v.intensity}); }\n  40%,80% { transform: translateX(${v.intensity}); }\n}\n\n.element {\n  animation: shake ${v.duration} ease-in-out;\n}`
  },
  {
    prop: "@keyframes typewriter",
    category: "@Keyframes",
    desc: { en: "Creates a typewriter reveal effect where text appears one character at a time using width animation and a blinking caret.", ar: "ينشئ تأثير كشف الآلة الكاتبة حيث يظهر النص حرفاً بحرف باستخدام رسوم متحركة للعرض وعلامة إدراج وامضة." },
    attrs: [
      { name: "duration", type: "text", default: "3s",   desc: { en: "Time to fully reveal the text.", ar: "الوقت اللازم للكشف الكامل عن النص." } },
      { name: "steps",    type: "text", default: "20",   desc: { en: "Number of characters in the text (controls step count).", ar: "عدد الأحرف في النص (يتحكم في عدد الخطوات)." } },
      { name: "color",    type: "text", default: "#34d399", desc: { en: "Caret (cursor) colour.", ar: "لون مؤشر الإدراج." } },
    ],
    apply: (v, el) => {
      injectKeyframes("typewriter-demo", `@keyframes typewriter-demo { from{width:0;} to{width:100%;} } @keyframes blink-demo { 0%,100%{border-color:transparent;} 50%{border-color:${v.color};} }`);
      el.innerHTML = `<span style="display:inline-block;overflow:hidden;white-space:nowrap;border-right:3px solid ${v.color};font-family:monospace;font-size:.85rem;animation:typewriter-demo ${v.duration} steps(${v.steps}) forwards, blink-demo 0.75s step-end infinite;">Hello, World!</span>`;
    },
    code: (v) => `@keyframes typewriter {\n  from { width: 0; }\n  to   { width: 100%; }\n}\n@keyframes blink {\n  50% { border-color: transparent; }\n}\n\n.element {\n  overflow: hidden;\n  white-space: nowrap;\n  border-right: 3px solid ${v.color};\n  animation: typewriter ${v.duration} steps(${v.steps}) forwards,\n             blink 0.75s step-end infinite;\n}`
  },
  {
    prop: "@keyframes gradient-shift",
    category: "@Keyframes",
    desc: { en: "Continuously shifts the background-position of a gradient to create an animated gradient flow effect.", ar: "يُغيّر باستمرار موضع خلفية التدرج لإنشاء تأثير تدفق التدرج المتحرك." },
    attrs: [
      { name: "duration",  type: "text", default: "4s",      desc: { en: "Duration of one full gradient cycle.", ar: "مدة دورة تدرج كاملة واحدة." } },
      { name: "color1",    type: "text", default: "#5b8dee",  desc: { en: "First gradient colour.", ar: "لون التدرج الأول." } },
      { name: "color2",    type: "text", default: "#8b5cf6",  desc: { en: "Second gradient colour.", ar: "لون التدرج الثاني." } },
      { name: "color3",    type: "text", default: "#34d399",  desc: { en: "Third gradient colour.", ar: "لون التدرج الثالث." } },
    ],
    apply: (v, el) => {
      injectKeyframes("grad-demo", `@keyframes grad-demo { 0%{background-position:0% 50%;} 50%{background-position:100% 50%;} 100%{background-position:0% 50%;} }`);
      el.style.backgroundImage  = `linear-gradient(135deg, ${v.color1}, ${v.color2}, ${v.color3}, ${v.color1})`;
      el.style.backgroundSize   = "300% 300%";
      el.style.animation        = `grad-demo ${v.duration} ease infinite`;
    },
    code: (v) => `@keyframes gradient-shift {\n  0%   { background-position: 0% 50%; }\n  50%  { background-position: 100% 50%; }\n  100% { background-position: 0% 50%; }\n}\n\n.element {\n  background-image: linear-gradient(135deg, ${v.color1}, ${v.color2}, ${v.color3});\n  background-size: 300% 300%;\n  animation: gradient-shift ${v.duration} ease infinite;\n}`
  },
  {
    prop: "@keyframes flip",
    category: "@Keyframes",
    desc: { en: "Flips an element 180° around the Y-axis — the classic card flip animation.", ar: "يقلب العنصر 180 درجة حول المحور Y — رسوم متحركة كلاسيكية لقلب البطاقة." },
    attrs: [
      { name: "duration",   type: "text", default: "0.8s",   desc: { en: "Duration of one flip.", ar: "مدة قلبة واحدة." } },
      { name: "front-color",type: "text", default: "#5b8dee", desc: { en: "Front face colour.", ar: "لون الوجه الأمامي." } },
      { name: "back-color", type: "text", default: "#8b5cf6", desc: { en: "Back face colour.", ar: "لون الوجه الخلفي." } },
    ],
    apply: (v, el) => {
      injectKeyframes("flip-demo", `@keyframes flip-demo { 0%{transform:rotateY(0deg);} 50%{transform:rotateY(90deg);} 51%{transform:rotateY(-90deg);} 100%{transform:rotateY(0deg);} }`);
      el.style.perspective = "400px";
      el.innerHTML = `<div style="animation:flip-demo ${v.duration} ease-in-out infinite;transform-style:preserve-3d;width:80px;height:80px;border-radius:12px;background:linear-gradient(135deg,${v["front-color"]},${v["back-color"]});display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:.8rem;">Flip!</div>`;
    },
    code: (v) => `@keyframes flip {\n  0%   { transform: rotateY(0deg);   }\n  50%  { transform: rotateY(90deg);  }\n  51%  { transform: rotateY(-90deg); }\n  100% { transform: rotateY(0deg);   }\n}\n\n.element {\n  animation: flip ${v.duration} ease-in-out infinite;\n}`
  },
  {
    prop: "@keyframes morph",
    category: "@Keyframes",
    desc: { en: "Morphs the border-radius of a shape through organic blob-like forms.", ar: "يُحوّل شكل border-radius عبر أشكال تشبه الكتلة العضوية." },
    attrs: [
      { name: "duration", type: "text", default: "5s",    desc: { en: "Duration of one morph cycle.", ar: "مدة دورة تحوّل واحدة." } },
      { name: "color",    type: "text", default: "#5b8dee", desc: { en: "Fill colour of the morphing shape.", ar: "لون تعبئة الشكل المتحوّل." } },
    ],
    apply: (v, el) => {
      injectKeyframes("morph-demo", `@keyframes morph-demo { 0%,100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%;} 25%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%;} 50%{border-radius:70% 30% 50% 50%/30% 30% 70% 70%;} 75%{border-radius:40% 60% 30% 70%/60% 40% 70% 30%;} }`);
      el.style.background = `linear-gradient(135deg, ${v.color}, #8b5cf6)`;
      el.style.animation  = `morph-demo ${v.duration} ease-in-out infinite`;
    },
    code: (v) => `@keyframes morph {\n  0%,100% { border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%; }\n  50%     { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }\n}\n\n.element {\n  animation: morph ${v.duration} ease-in-out infinite;\n}`
  },
  {
    prop: "@keyframes counter",
    category: "@Keyframes",
    desc: { en: "Uses CSS custom properties and animation to count a number up from zero.", ar: "يستخدم الخصائص المخصصة في CSS والرسوم المتحركة لعدّ رقم من الصفر للأعلى." },
    attrs: [
      { name: "target",   type: "text", default: "100",  desc: { en: "Target number to count up to.", ar: "الرقم المستهدف للعدّ حتى الوصول إليه." } },
      { name: "duration", type: "text", default: "3s",   desc: { en: "Time to reach the target.", ar: "الوقت اللازم للوصول إلى الهدف." } },
      { name: "color",    type: "text", default: "#5b8dee", desc: { en: "Number colour.", ar: "لون الرقم." } },
    ],
    apply: (v, el) => {
      let start = null;
      const target = parseInt(v.target) || 100;
      const duration = parseFloat(v.duration) * 1000 || 3000;
      el.innerHTML = `<div style="font-size:2.5rem;font-weight:900;color:${v.color};font-family:monospace;">0</div>`;
      const num = el.querySelector("div");
      function step(ts) {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        num.textContent = Math.floor(progress * target);
        if (progress < 1) requestAnimationFrame(step);
        else { num.textContent = target; start = null; setTimeout(() => { start = null; requestAnimationFrame(step); }, 1200); }
      }
      requestAnimationFrame(step);
    },
    code: (v) => `/* CSS counter animation with @property */\n@property --num {\n  syntax: "<integer>";\n  initial-value: 0;\n  inherits: false;\n}\n@keyframes counter {\n  from { --num: 0; }\n  to   { --num: ${v.target}; }\n}\n.element {\n  animation: counter ${v.duration} ease-out forwards;\n  counter-reset: num var(--num);\n}\n.element::after {\n  content: counter(num);\n  color: ${v.color};\n  font-size: 2.5rem;\n  font-weight: 900;\n}`
  },

  /* ── CATEGORY: CSS VARIABLES & SELECTORS ──────────────────────── */
  {
    prop: "CSS Variables (--custom)",
    category: "Variables & Selectors",
    desc: { en: "Custom properties (CSS variables) store values that can be reused throughout the stylesheet with var().", ar: "الخصائص المخصصة (متغيرات CSS) تخزن قيماً يمكن إعادة استخدامها في جميع أنحاء ورقة الأنماط باستخدام var()." },
    attrs: [
      { name: "--primary",   type: "text", default: "#5b8dee", desc: { en: "Define a custom color variable.", ar: "تعريف متغير لون مخصص." } },
      { name: "--spacing",   type: "text", default: "16px",    desc: { en: "Define a custom spacing variable.", ar: "تعريف متغير مسافة مخصص." } },
      { name: "--radius",    type: "text", default: "12px",    desc: { en: "Define a custom radius variable.", ar: "تعريف متغير نصف قطر مخصص." } },
    ],
    apply: (v, el) => {
      el.style.setProperty("--demo-primary",  v["--primary"]);
      el.style.setProperty("--demo-spacing",  v["--spacing"]);
      el.style.setProperty("--demo-radius",   v["--radius"]);
      el.style.background    = v["--primary"];
      el.style.padding       = v["--spacing"];
      el.style.borderRadius  = v["--radius"];
      el.innerHTML           = `<span style="font-size:.78rem;color:#fff;font-family:monospace;">var(--primary)<br>var(--spacing)<br>var(--radius)</span>`;
    },
    code: (v) => `:root {\n  --primary: ${v["--primary"]};\n  --spacing: ${v["--spacing"]};\n  --radius:  ${v["--radius"]};\n}\n\n.element {\n  background:    var(--primary);\n  padding:       var(--spacing);\n  border-radius: var(--radius);\n}`
  },
  {
    prop: "* (universal selector)",
    category: "Variables & Selectors",
    desc: { en: "The universal selector (*) matches every element on the page — use sparingly for global resets.", ar: "المحدد الشامل (*) يطابق كل عنصر في الصفحة — استخدمه باعتدال لإعادة الضبط الشاملة." },
    attrs: [
      { name: "box-sizing", type: "select", options: ["border-box","content-box"], default: "border-box", desc: { en: "Most common use: global box-sizing reset.", ar: "الاستخدام الأكثر شيوعاً: إعادة ضبط box-sizing الشاملة." } },
    ],
    apply: (v, el) => {
      el.innerHTML = `<div style="font-size:.8rem;line-height:1.8;font-family:monospace;padding:4px;">* { box-sizing: ${v["box-sizing"]}; }<br>* { margin: 0; padding: 0; }</div>`;
    },
    code: (v) => `*, *::before, *::after {\n  box-sizing: ${v["box-sizing"]};\n  margin: 0;\n  padding: 0;\n}`
  },
  {
    prop: "> (child combinator)",
    category: "Variables & Selectors",
    desc: { en: "Selects only direct children of an element — not grandchildren or deeper descendants.", ar: "يختار الأبناء المباشرين فقط للعنصر — لا الأحفاد أو الأعمق منهم." },
    attrs: [
      { name: "direct-color", type: "text", default: "#5b8dee", desc: { en: "Colour applied to direct children only.", ar: "اللون المطبق على الأبناء المباشرين فقط." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.flexDirection = "column"; el.style.gap = "4px";
      el.innerHTML = `<div style="padding:5px 10px;border-radius:6px;background:${v["direct-color"]};color:#fff;font-size:.75rem;">Direct child</div><div style="padding:5px 10px;border-radius:6px;background:${v["direct-color"]};color:#fff;font-size:.75rem;">Direct child<div style="margin-top:4px;padding:4px 8px;border-radius:4px;background:#8b5cf6;font-size:.7rem;">Nested grandchild — NOT selected</div></div>`;
    },
    code: (v) => `.parent > .child {\n  background: ${v["direct-color"]};\n}`
  },
  {
    prop: "+ (adjacent sibling)",
    category: "Variables & Selectors",
    desc: { en: "Selects the immediately following sibling element that shares the same parent.", ar: "يختار عنصر الأخ التالي مباشرةً الذي يشارك نفس الأب." },
    attrs: [
      { name: "sibling-color", type: "text", default: "#34d399", desc: { en: "Colour for the adjacent sibling.", ar: "اللون للأخ المجاور." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.flexDirection = "column"; el.style.gap = "4px";
      el.innerHTML = `<div style="padding:5px 10px;border-radius:6px;background:#5b8dee;color:#fff;font-size:.75rem;">First element</div><div style="padding:5px 10px;border-radius:6px;background:${v["sibling-color"]};color:#fff;font-size:.75rem;">Adjacent sibling (+)</div><div style="padding:5px 10px;border-radius:6px;background:#8b5cf6;color:#fff;font-size:.75rem;">Not immediately adjacent</div>`;
    },
    code: (v) => `.element + .adjacent {\n  background: ${v["sibling-color"]};\n}`
  },
  {
    prop: "~ (general sibling)",
    category: "Variables & Selectors",
    desc: { en: "Selects all following siblings of an element, not just the immediate one.", ar: "يختار جميع الأشقاء التالين للعنصر، وليس المجاور الفوري فقط." },
    attrs: [
      { name: "sibling-color", type: "text", default: "#f97316", desc: { en: "Colour for all following siblings.", ar: "اللون لجميع الأشقاء التالين." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.flexDirection = "column"; el.style.gap = "4px";
      el.innerHTML = `<div style="padding:5px 10px;border-radius:6px;background:#5b8dee;color:#fff;font-size:.75rem;">Source element (~)</div><div style="padding:5px 10px;border-radius:6px;background:${v["sibling-color"]};color:#fff;font-size:.75rem;">All following sibling 1</div><div style="padding:5px 10px;border-radius:6px;background:${v["sibling-color"]};color:#fff;font-size:.75rem;">All following sibling 2</div>`;
    },
    code: (v) => `.element ~ .sibling {\n  background: ${v["sibling-color"]};\n}`
  },
  {
    prop: "[attr] (attribute selector)",
    category: "Variables & Selectors",
    desc: { en: "Selects elements based on the presence or value of an HTML attribute.", ar: "يختار العناصر بناءً على وجود سمة HTML أو قيمتها." },
    attrs: [
      { name: "type",   type: "select", options: ["[type]","[type=\"text\"]","[type^=\"p\"]","[href$=\".com\"]","[class*=\"btn\"]"], default: "[type=\"text\"]", desc: { en: "[attr=val] exact match. [attr^=val] starts with. [attr$=val] ends with. [attr*=val] contains.", ar: "[attr=val] مطابقة تامة. [attr^=val] يبدأ بـ. [attr$=val] ينتهي بـ. [attr*=val] يحتوي على." } },
      { name: "color",  type: "text",   default: "#5b8dee", desc: { en: "Highlight colour for matched elements.", ar: "لون التمييز للعناصر المطابقة." } },
    ],
    apply: (v, el) => {
      el.style.display = "flex"; el.style.flexDirection = "column"; el.style.gap = "8px";
      el.innerHTML = `<input type="text" placeholder='[type="text"] matched' style="padding:6px 10px;border:2px solid ${v.color};border-radius:6px;font-size:.78rem;background:transparent;color:inherit;outline:none;" /><input type="password" placeholder='[type="password"] not matched' style="padding:6px 10px;border:2px solid #555;border-radius:6px;font-size:.78rem;background:transparent;color:inherit;outline:none;" />`;
    },
    code: (v) => `input${v.type} {\n  border-color: ${v.color};\n}`
  },
  {
    prop: "@media (responsive)",
    category: "Variables & Selectors",
    desc: { en: "Media queries apply different styles based on device characteristics like screen width.", ar: "استفسارات الوسائط تطبق أنماطاً مختلفة بناءً على خصائص الجهاز مثل عرض الشاشة." },
    attrs: [
      { name: "breakpoint",   type: "select", options: ["480px","768px","1024px","1200px"], default: "768px", desc: { en: "Screen width at which styles change.", ar: "عرض الشاشة الذي تتغير عنده الأنماط." } },
      { name: "mobile-color",   type: "text", default: "#f97316", desc: { en: "Colour on small screens (below breakpoint).", ar: "اللون على الشاشات الصغيرة (أسفل نقطة الكسر)." } },
      { name: "desktop-color",  type: "text", default: "#5b8dee", desc: { en: "Colour on large screens (above breakpoint).", ar: "اللون على الشاشات الكبيرة (فوق نقطة الكسر)." } },
    ],
    apply: (v, el) => {
      const isMobile = window.innerWidth < parseInt(v.breakpoint);
      el.style.backgroundColor = isMobile ? v["mobile-color"] : v["desktop-color"];
      el.innerHTML = `<span style="font-size:.78rem;color:#fff;">${isMobile ? `📱 Mobile (<${v.breakpoint})` : `🖥️ Desktop (≥${v.breakpoint})`}</span>`;
    },
    code: (v) => `.element {\n  background: ${v["desktop-color"]};\n}\n\n@media (max-width: ${v.breakpoint}) {\n  .element {\n    background: ${v["mobile-color"]};\n  }\n}`
  },

  /* ── CATEGORY: ADVANCED / MISC ─────────────────────────────────── */
  {
    prop: "object-fit",
    category: "Advanced",
    desc: { en: "Controls how an image or video fills its container — like background-size but for replaced elements.", ar: "يتحكم في كيفية ملء صورة أو فيديو لحاويته — مثل background-size لكن للعناصر المستبدلة." },
    attrs: [
      { name: "object-fit",      type: "select", options: ["fill","contain","cover","none","scale-down"], default: "cover", desc: { en: "cover is most common — fills the box without distortion.", ar: "cover هو الأكثر شيوعاً — يملأ الصندوق دون تشويه." } },
      { name: "object-position", type: "select", options: ["center","top","bottom","left","right"], default: "center", desc: { en: "Where to anchor the image within the box.", ar: "أين تثبت الصورة داخل الصندوق." } },
    ],
    apply: (v, el) => {
      el.style.width = "160px"; el.style.height = "80px"; el.style.overflow = "hidden"; el.style.borderRadius = "8px";
      el.innerHTML = `<img src="https://picsum.photos/300/200" style="width:100%;height:100%;object-fit:${v["object-fit"]};object-position:${v["object-position"]};" />`;
    },
    code: (v) => `img {\n  object-fit: ${v["object-fit"]};\n  object-position: ${v["object-position"]};\n}`
  },
  {
    prop: "aspect-ratio",
    category: "Advanced",
    desc: { en: "Sets the preferred aspect ratio (width/height ratio) of an element.", ar: "يضبط نسبة الأبعاد المفضلة (العرض/الارتفاع) للعنصر." },
    attrs: [
      { name: "aspect-ratio", type: "select", options: ["1 / 1","16 / 9","4 / 3","3 / 2","2 / 1"], default: "16 / 9", desc: { en: "Width ratio / Height ratio. The element maintains this proportion.", ar: "نسبة العرض / نسبة الارتفاع. يحافظ العنصر على هذه النسبة." } },
      { name: "width",        type: "text",   default: "160px", desc: { en: "Element width — height auto-calculated.", ar: "عرض العنصر — يُحسب الارتفاع تلقائياً." } },
    ],
    apply: (v, el) => { el.style.aspectRatio = v["aspect-ratio"]; el.style.width = v.width; el.style.height = "auto"; el.style.backgroundImage = "url('https://picsum.photos/300/200')"; el.style.backgroundSize = "cover"; el.style.borderRadius = "8px"; el.innerHTML = ""; },
    code: (v) => `.element {\n  aspect-ratio: ${v["aspect-ratio"]};\n  width: ${v.width};\n}`
  },
  {
    prop: "will-change",
    category: "Advanced",
    desc: { en: "Hints to the browser which properties are about to change so it can optimise rendering in advance.", ar: "يُلمّح للمتصفح بالخصائص التي ستتغير قريباً ليتمكن من تحسين التصيير مسبقاً." },
    attrs: [
      { name: "will-change", type: "select", options: ["auto","transform","opacity","scroll-position","contents"], default: "transform", desc: { en: "Use sparingly — overuse wastes memory.", ar: "استخدمه باعتدال — الإفراط في استخدامه يهدر الذاكرة." } },
    ],
    apply: (v, el) => { el.style.willChange = v["will-change"]; el.innerHTML = `<span style="font-size:.78rem;">will-change: ${v["will-change"]}<br><span style="color:var(--text-2);font-size:.7rem;">GPU layer hint active</span></span>`; },
    code: (v) => `.element {\n  will-change: ${v["will-change"]};\n}`
  },
  {
    prop: "scroll-behavior",
    category: "Advanced",
    desc: { en: "Enables smooth scrolling for anchor links and JavaScript scroll methods.", ar: "يُمكّن التمرير السلس لروابط الارتساء وأساليب JavaScript للتمرير." },
    attrs: [
      { name: "scroll-behavior", type: "select", options: ["auto","smooth"], default: "smooth", desc: { en: "smooth animates the scroll; auto jumps instantly.", ar: "smooth يُحرّك التمرير؛ auto ينتقل فورياً." } },
    ],
    apply: (v, el) => { el.innerHTML = `<div style="font-size:.8rem;">html { scroll-behavior: ${v["scroll-behavior"]}; }</div>`; },
    code: (v) => `html {\n  scroll-behavior: ${v["scroll-behavior"]};\n}`
  },
  {
    prop: "content-visibility",
    category: "Advanced",
    desc: { en: "Improves page rendering performance by skipping rendering of off-screen content until it's needed.", ar: "يُحسّن أداء تصيير الصفحة من خلال تخطي تصيير المحتوى خارج الشاشة حتى يُحتاج إليه." },
    attrs: [
      { name: "content-visibility", type: "select", options: ["visible","auto","hidden"], default: "auto", desc: { en: "auto lets the browser skip rendering off-screen elements.", ar: "auto يتيح للمتصفح تخطي تصيير العناصر خارج الشاشة." } },
    ],
    apply: (v, el) => { el.style.contentVisibility = v["content-visibility"]; el.innerHTML = `<span style="font-size:.78rem;">content-visibility: ${v["content-visibility"]}<br><span style="color:var(--text-2);font-size:.7rem;">Performance property</span></span>`; },
    code: (v) => `.section {\n  content-visibility: ${v["content-visibility"]};\n}`
  },
  {
    prop: "accent-color",
    category: "Advanced",
    desc: { en: "Sets the accent colour used by browser-rendered form controls like checkboxes, radio buttons, and range inputs.", ar: "يضبط اللون المميز المستخدم في عناصر تحكم النموذج التي يُصيّرها المتصفح مثل مربعات الاختيار والأزرار الراديوية." },
    attrs: [
      { name: "accent-color", type: "text", default: "#5b8dee", desc: { en: "Colour applied to native form controls.", ar: "اللون المطبق على عناصر تحكم النموذج الأصلية." } },
    ],
    apply: (v, el) => {
      el.style.accentColor = v["accent-color"];
      el.style.display = "flex"; el.style.flexDirection = "column"; el.style.gap = "8px"; el.style.padding = "8px";
      el.innerHTML = `<label style="display:flex;align-items:center;gap:6px;font-size:.82rem;cursor:pointer;"><input type="checkbox" checked />Checkbox</label><label style="display:flex;align-items:center;gap:6px;font-size:.82rem;cursor:pointer;"><input type="radio" checked />Radio</label><input type="range" value="60" style="width:100%;" />`;
      el.querySelectorAll("input").forEach(i => i.style.accentColor = v["accent-color"]);
    },
    code: (v) => `:root {\n  accent-color: ${v["accent-color"]};\n}`
  },
  {
    prop: "caret-color",
    category: "Advanced",
    desc: { en: "Changes the colour of the text input cursor (caret) inside input and textarea elements.", ar: "يغير لون مؤشر الإدراج النصي (الـ caret) داخل عناصر input وtextarea." },
    attrs: [
      { name: "caret-color", type: "text", default: "#f97316", desc: { en: "Colour of the blinking cursor.", ar: "لون المؤشر الوامض." } },
    ],
    apply: (v, el) => {
      el.innerHTML = `<input type="text" placeholder="Click and see cursor colour" style="padding:8px 12px;border:2px solid #5b8dee;border-radius:8px;outline:none;font-size:.85rem;caret-color:${v["caret-color"]};width:100%;background:transparent;color:inherit;" />`;
    },
    code: (v) => `input {\n  caret-color: ${v["caret-color"]};\n}`
  },
  {
    prop: "gap",
    category: "Advanced",
    desc: { en: "Sets the gap between rows and columns in flex and grid layouts — replaces margin hacks.", ar: "يضبط الفجوة بين الصفوف والأعمدة في تخطيطات flex وgrid — يُلغي حيل margin." },
    attrs: [
      { name: "gap", type: "text", default: "20px", desc: { en: "Single value = same gap for rows and columns. Two values = row-gap column-gap.", ar: "قيمة واحدة = نفس الفجوة للصفوف والأعمدة. قيمتان = فجوة الصف فجوة العمود." } },
    ],
    apply: (v, el) => {
      el.style.display = "grid"; el.style.gridTemplateColumns = "1fr 1fr 1fr"; el.style.gap = v.gap;
      el.innerHTML = ["#5b8dee","#8b5cf6","#34d399","#f97316","#f43f5e","#06b6d4"].map(c => `<div style="background:${c};height:32px;border-radius:6px;"></div>`).join("");
    },
    code: (v) => `.container {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: ${v.gap};\n}`
  },
  {
    prop: "resize",
    category: "Advanced",
    desc: { en: "Allows the user to resize an element by dragging its corner handle.", ar: "يسمح للمستخدم بتغيير حجم العنصر عن طريق سحب مقبض الزاوية." },
    attrs: [
      { name: "resize", type: "select", options: ["none","both","horizontal","vertical"], default: "both", desc: { en: "both = resize in any direction. Requires overflow to not be visible.", ar: "both = تغيير الحجم في أي اتجاه. يتطلب أن لا يكون overflow مرئياً." } },
    ],
    apply: (v, el) => { el.style.resize = v.resize; el.style.overflow = "auto"; el.style.minWidth = "80px"; el.style.minHeight = "60px"; el.style.border = "2px dashed #5b8dee"; el.style.borderRadius = "8px"; el.innerHTML = `<span style="font-size:.75rem;color:var(--text-2);">Drag the corner ↘</span>`; },
    code: (v) => `.element {\n  resize: ${v.resize};\n  overflow: auto;\n}`
  },
];

/* ─── helper to inject @keyframe styles once ─────────────────────── */
function injectKeyframes(id, css) {
  const existing = document.getElementById("bwg-kf-" + id);
  if (!existing) {
    const s = document.createElement("style");
    s.id = "bwg-kf-" + id;
    s.textContent = css;
    document.head.appendChild(s);
  }
}

/* ═══════════════════════════════════════════════════════════════════
   7. EXTENSIONS DATA
   ═══════════════════════════════════════════════════════════════════ */
const extensions = [
  {
    name: "Live Server",
    image: "🌐",
    description: { en: "Launch a local development server with live reload for static and dynamic pages.", ar: "يُشغّل خادم تطوير محلي مع إعادة تحميل تلقائية للصفحات الثابتة والديناميكية." },
    tag: "Must-have"
  },
  {
    name: "Prettier",
    image: "✨",
    description: { en: "An opinionated code formatter that keeps your code consistently styled.", ar: "منسّق كود احترافي يحافظ على نمط موحد لكودك تلقائياً." },
    tag: "Formatting"
  },
  {
    name: "ESLint",
    image: "🔍",
    description: { en: "Identifies and fixes problems in your JavaScript code before they become bugs.", ar: "يكتشف مشاكل JavaScript ويصلحها قبل أن تتحول إلى أخطاء." },
    tag: "Linting"
  },
  {
    name: "GitLens",
    image: "🔎",
    description: { en: "Supercharges Git inside VS Code — see who changed what and why at a glance.", ar: "يُعزّز قدرات Git داخل VS Code — اعرف من غيّر ماذا ولماذا في لمحة." },
    tag: "Git"
  },
  {
    name: "Auto Rename Tag",
    image: "🏷️",
    description: { en: "Automatically renames the matching HTML/XML tag when you rename its pair.", ar: "يُعيد تسمية وسم HTML/XML المطابق تلقائياً عند تغيير الوسم الآخر." },
    tag: "HTML"
  },
  {
    name: "CSS Peek",
    image: "👁️",
    description: { en: "Peek and jump to CSS definitions by hovering over class or ID names in HTML.", ar: "اعرض وانتقل إلى تعريفات CSS بمجرد التمرير على أسماء الفئات أو المعرّفات في HTML." },
    tag: "CSS"
  },
  {
    name: "IntelliCode",
    image: "🤖",
    description: { en: "AI-assisted code completion that learns from your coding patterns.", ar: "إكمال تلقائي للكود بمساعدة الذكاء الاصطناعي يتعلم من أنماطك البرمجية." },
    tag: "AI"
  },
  {
    name: "Color Highlight",
    image: "🎨",
    description: { en: "Highlights CSS colours (hex, rgb, hsl) directly in your code with a visual swatch.", ar: "يُبرز ألوان CSS (hex وrgb وhsl) مباشرةً في كودك بعينة لونية مرئية." },
    tag: "CSS"
  },
  {
    name: "Bracket Pair Colorizer",
    image: "🔣",
    description: { en: "Colours matching brackets to make nested code much easier to read.", ar: "يُلوّن الأقواس المتطابقة لجعل الكود المتداخل أسهل في القراءة." },
    tag: "Readability"
  },
  {
    name: "Path Intellisense",
    image: "📂",
    description: { en: "Autocompletes filenames and paths as you type them in your code.", ar: "يُكمل أسماء الملفات والمسارات تلقائياً أثناء كتابتها في الكود." },
    tag: "Productivity"
  },
  {
    name: "Thunder Client",
    image: "⚡",
    description: { en: "A lightweight REST API client built into VS Code — test APIs without leaving the editor.", ar: "عميل REST API خفيف مدمج في VS Code — اختبر الـ API دون مغادرة المحرر." },
    tag: "API"
  },
  {
    name: "Material Icon Theme",
    image: "🖼️",
    description: { en: "Replaces VS Code file icons with beautiful Material Design icons for every file type.", ar: "يُبدّل أيقونات ملفات VS Code بأيقونات Material Design جميلة لكل نوع ملف." },
    tag: "UI"
  },
];

/* ═══════════════════════════════════════════════════════════════════
   8. RENDER HTML LIST
   ═══════════════════════════════════════════════════════════════════ */
let activeHTMLTag   = null;
let htmlAttrValues  = {};

function renderHTMLList(filter = "") {
  const list = document.getElementById("htmlTagList");
  list.innerHTML = "";
  const q = filter.toLowerCase();
  let anyVisible = false;

  htmlTags.forEach((t, i) => {
    const descText = t.desc[currentLang] || t.desc.en;
    const visible  = t.tag.toLowerCase().includes(q) || descText.toLowerCase().includes(q);
    const item     = document.createElement("div");
    item.className = "tag-item" + (visible ? "" : " hidden") + (activeHTMLTag === i ? " active" : "");
    item.innerHTML = `<div class="tag-dot"></div><div class="tag-info"><span class="tag-name">&lt;${t.tag}&gt;</span><span class="tag-short">${descText}</span></div>`;
    item.addEventListener("click", () => selectHTMLTag(i));
    list.appendChild(item);
    if (visible) anyVisible = true;
  });

  if (!anyVisible) {
    const nr = document.createElement("div");
    nr.className = "no-results";
    nr.textContent = i18n[currentLang].noResults;
    list.appendChild(nr);
  }
}

function selectHTMLTag(index) {
  activeHTMLTag  = index;
  htmlAttrValues = {};
  const tag      = htmlTags[index];

  // Set defaults
  tag.attrs.forEach(a => { htmlAttrValues[a.name] = a.default; });

  renderHTMLList(document.getElementById("htmlSearch").value);
  buildHTMLEditor(tag);
  updateHTMLPreview(tag);
}

function buildHTMLEditor(tag) {
  const area = document.getElementById("htmlEditorArea");
  area.innerHTML = "";

  // Description
  const desc = document.createElement("div");
  desc.className = "field-desc";
  desc.textContent = tag.desc[currentLang] || tag.desc.en;
  area.appendChild(desc);

  tag.attrs.forEach(attr => {
    const row   = document.createElement("div");
    row.className = "field-row";

    const lbl   = document.createElement("div");
    lbl.className = "field-label";
    lbl.textContent = attr.name;

    let input;
    if (attr.type === "select") {
      input = document.createElement("select");
      input.className = "field-select";
      attr.options.forEach(opt => {
        const o = document.createElement("option");
        o.value = opt; o.textContent = opt;
        if (opt === attr.default) o.selected = true;
        input.appendChild(o);
      });
    } else {
      input = document.createElement("input");
      input.className = "field-input";
      input.type  = "text";
      input.value = attr.default;
    }

    input.addEventListener("input", () => {
      htmlAttrValues[attr.name] = input.value;
      updateHTMLPreview(tag);
    });
    input.addEventListener("change", () => {
      htmlAttrValues[attr.name] = input.value;
      updateHTMLPreview(tag);
    });

    row.appendChild(lbl);
    row.appendChild(input);
    area.appendChild(row);

    // Attr description
    const attrDesc = document.createElement("div");
    attrDesc.className = "field-desc";
    attrDesc.style.marginBottom = "4px";
    attrDesc.textContent = attr.desc[currentLang] || attr.desc.en;
    area.appendChild(attrDesc);
  });
}

function updateHTMLPreview(tag) {
  const html    = tag.build(htmlAttrValues);
  const frame   = document.getElementById("htmlPreviewFrame");
  const codeOut = document.getElementById("htmlCodeOut");
  const body    = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{display:flex;align-items:center;justify-content:center;min-height:100px;font-family:sans-serif;padding:20px;}</style></head><body>${html}</body></html>`;
  frame.srcdoc  = body;
  codeOut.textContent = html;
}

/* ═══════════════════════════════════════════════════════════════════
   9. RENDER CSS LIST  (now with category badges)
   ═══════════════════════════════════════════════════════════════════ */
let activeCSSProp  = null;
let cssAttrValues  = {};

function renderCSSList(filter = "") {
  const list = document.getElementById("cssTagList");
  list.innerHTML = "";
  const q = filter.toLowerCase();
  let anyVisible = false;

  // Group by category
  const groups = {};
  cssProps.forEach((p, i) => {
    const cat = p.category || "General";
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push({ prop: p, index: i });
  });

  Object.entries(groups).forEach(([cat, items]) => {
    let catVisible = false;
    const catItems = [];

    items.forEach(({ prop: p, index: i }) => {
      const descText = p.desc[currentLang] || p.desc.en;
      const visible  = p.prop.toLowerCase().includes(q) || descText.toLowerCase().includes(q) || cat.toLowerCase().includes(q);
      if (visible) { catVisible = true; anyVisible = true; }
      catItems.push({ p, i, descText, visible });
    });

    if (!catVisible) return;

    // Category header
    const header = document.createElement("div");
    header.className = "css-category-header";
    header.textContent = cat;
    list.appendChild(header);

    catItems.forEach(({ p, i, descText, visible }) => {
      const item = document.createElement("div");
      item.className = "tag-item" + (visible ? "" : " hidden") + (activeCSSProp === i ? " active" : "");
      item.innerHTML = `<div class="tag-dot" style="background:var(--accent-css)"></div><div class="tag-info"><span class="tag-name">${p.prop}</span><span class="tag-short">${descText}</span></div>`;
      item.addEventListener("click", () => selectCSSProp(i));
      list.appendChild(item);
    });
  });

  if (!anyVisible) {
    const nr = document.createElement("div");
    nr.className = "no-results";
    nr.textContent = i18n[currentLang].noResults;
    list.appendChild(nr);
  }
}

function selectCSSProp(index) {
  activeCSSProp = index;
  cssAttrValues = {};
  const prop    = cssProps[index];

  // Defaults
  prop.attrs.forEach(a => { cssAttrValues[a.name] = a.default; });

  renderCSSList(document.getElementById("cssSearch").value);
  buildCSSEditor(prop);
  updateCSSPreview(prop);
}

function buildCSSEditor(prop) {
  const area = document.getElementById("cssEditorArea");
  area.innerHTML = "";

  // Category badge
  if (prop.category) {
    const badge = document.createElement("div");
    badge.className = "css-cat-badge";
    badge.textContent = prop.category;
    area.appendChild(badge);
  }

  const desc = document.createElement("div");
  desc.className = "field-desc";
  desc.textContent = prop.desc[currentLang] || prop.desc.en;
  area.appendChild(desc);

  prop.attrs.forEach(attr => {
    const row = document.createElement("div");
    row.className = "field-row";

    const lbl = document.createElement("div");
    lbl.className = "field-label";
    lbl.textContent = attr.name;

    let input;
    if (attr.type === "select") {
      input = document.createElement("select");
      input.className = "field-select";
      attr.options.forEach(opt => {
        const o = document.createElement("option");
        o.value = opt; o.textContent = opt;
        if (opt === attr.default) o.selected = true;
        input.appendChild(o);
      });
    } else {
      input = document.createElement("input");
      input.className = "field-input";
      input.type  = "text";
      input.value = attr.default;
    }

    input.addEventListener("input",  () => { cssAttrValues[attr.name] = input.value; updateCSSPreview(prop); });
    input.addEventListener("change", () => { cssAttrValues[attr.name] = input.value; updateCSSPreview(prop); });

    row.appendChild(lbl);
    row.appendChild(input);
    area.appendChild(row);

    const attrDesc = document.createElement("div");
    attrDesc.className = "field-desc";
    attrDesc.style.marginBottom = "4px";
    attrDesc.textContent = attr.desc[currentLang] || attr.desc.en;
    area.appendChild(attrDesc);
  });
}

function updateCSSPreview(prop) {
  const box     = document.getElementById("cssDemoBox");
  const codeOut = document.getElementById("cssCodeOut");

  // Reset inline styles
  box.removeAttribute("style");
  box.style.cssText = "width:160px;height:80px;background:#5b8dee;color:#fff;font-size:1rem;font-weight:600;display:flex;align-items:center;justify-content:center;border-radius:8px;text-align:center;padding:8px;transition:all .3s ease;";

  // Restore demo text
  if (!box.querySelector("span")) {
    box.innerHTML = `<span>${i18n[currentLang].demoText}</span>`;
  }

  prop.apply(cssAttrValues, box);
  codeOut.textContent = prop.code(cssAttrValues);
}

/* ═══════════════════════════════════════════════════════════════════
   10. RENDER EXTENSIONS
   ═══════════════════════════════════════════════════════════════════ */
function renderExtensions(filter = "") {
  const grid = document.getElementById("extGrid");
  grid.innerHTML = "";
  const q = filter.toLowerCase();

  extensions.forEach(ext => {
    const descText = ext.description[currentLang] || ext.description.en;
    const visible  = ext.name.toLowerCase().includes(q) || descText.toLowerCase().includes(q) || (ext.tag || "").toLowerCase().includes(q);

    const card = document.createElement("div");
    card.className = "ext-card" + (visible ? "" : " hidden");

    const imgWrap = document.createElement("div");
    imgWrap.className = "ext-card-img";

    if (ext.image && (ext.image.startsWith("http") || ext.image.startsWith("/"))) {
      const img   = document.createElement("img");
      img.src     = ext.image;
      img.alt     = ext.name;
      img.onerror = () => { imgWrap.textContent = "🧩"; };
      imgWrap.appendChild(img);
    } else {
      imgWrap.textContent = ext.image || "🧩";
    }

    card.innerHTML  = ``;
    card.appendChild(imgWrap);
    card.innerHTML += `<div class="ext-card-name">${ext.name}</div><div class="ext-card-desc">${descText}</div>${ext.tag ? `<span class="ext-card-tag">${ext.tag}</span>` : ""}`;
    grid.appendChild(card);
  });

  const visibles = grid.querySelectorAll(".ext-card:not(.hidden)");
  if (visibles.length === 0) {
    const nr = document.createElement("div");
    nr.className   = "no-results";
    nr.style.gridColumn = "1/-1";
    nr.textContent = i18n[currentLang].noResults;
    grid.appendChild(nr);
  }
}

/* ═══════════════════════════════════════════════════════════════════
   11. SEARCH BINDINGS
   ═══════════════════════════════════════════════════════════════════ */
document.getElementById("htmlSearch").addEventListener("input", e => renderHTMLList(e.target.value));
document.getElementById("cssSearch") .addEventListener("input", e => renderCSSList(e.target.value));
document.getElementById("extSearch") .addEventListener("input", e => renderExtensions(e.target.value));

/* ═══════════════════════════════════════════════════════════════════
   12. INFO TOOLTIP
   ═══════════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════════
   13. INIT
   ═══════════════════════════════════════════════════════════════════ */
renderHTMLList();
renderCSSList();
renderExtensions();
applyTranslations();
navigate("home");