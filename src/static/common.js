const SITE = 'CobbleKit';
const CUR = {USD:['$','en-US','US dollar'],CAD:['CA$','en-CA','Canadian dollar'],GBP:['£','en-GB','British pound'],EUR:['€','en-IE','Euro'],AED:['AED ','en-US','UAE dirham'],SAR:['SAR ','en-US','Saudi riyal'],PKR:['Rs ','en-IN','Pakistani rupee'],INR:['₹','en-IN','Indian rupee'],CNY:['CN¥','en-US','Chinese yuan']};
let curCode = 'USD';
try { const s = localStorage.getItem('ck:cur'); if (CUR[s]) curCode = s; } catch (e) {}
// [category, url, name, short description, color, icon]
const TOOLS = [["PDF","/pdf-reader","PDF reader","Open and read any PDF","#e5484d","pdf"],["PDF","/pdf-to-excel","PDF to Excel","Turn PDF tables into a spreadsheet","#16a34a","x"],["PDF","/excel-to-pdf","Excel to PDF","Turn a sheet into a clean PDF","#f97316","pdf"],["PDF","/merge-pdf","Merge PDF","Join several PDFs into one file","#e5484d","merge"],["PDF","/split-pdf","Split PDF","Cut a PDF into smaller files","#f97316","cut"],["PDF","/rotate-pdf","Rotate PDF","Turn PDF pages the right way up","#8b5cf6","rot"],["PDF","/delete-pdf-pages","Delete PDF pages","Remove pages you do not need","#dc2626","pdf"],["PDF","/extract-pdf-pages","Extract PDF pages","Save chosen pages as a new PDF","#ea580c","pdf"],["PDF","/add-page-numbers","Add page numbers to PDF","Number the pages of a PDF","#0ea5e9","list"],["PDF","/watermark-pdf","Watermark PDF","Stamp text across every page","#a855f7","text"],["PDF","/jpg-to-pdf","JPG to PDF","Turn images into a PDF","#f59e0b","img"],["PDF","/pdf-to-jpg","PDF to JPG","Save each PDF page as an image","#16a34a","img"],["PDF","/pdf-to-text","PDF to text","Copy all the text out of a PDF","#0d9488","text"],["PDF","/compress-pdf","Compress PDF","Make a large PDF file smaller","#e5484d","pdf"],["PDF","/pdf-metadata-editor","Edit PDF title and author","Change PDF metadata","#64748b","pdf"],["PDF","/reverse-pdf","Reverse PDF pages","Put the pages in the opposite order","#9333ea","swap"],["PDF","/crop-pdf","Crop PDF margins","Trim the white edges of PDF pages","#ea580c","cut"],["PDF","/grayscale-pdf","PDF to black and white","Turn a color PDF into grayscale","#475569","color"],["Image","/image-compressor","Image compressor","Make photos smaller in size","#16a34a","img"],["Image","/image-resizer","Image resizer","Change the width and height of a photo","#2563eb","img"],["Image","/image-converter","Image converter","Convert between PNG, JPG and WebP","#0891b2","img"],["Image","/rotate-image","Rotate and flip image","Turn or mirror a photo","#7c3aed","rot"],["Image","/image-filters","Black and white photo and filters","Grayscale, sepia, blur and more","#475569","color"],["Image","/image-to-base64","Image to Base64","Turn an image into a data URL","#db2777","code"],["Image","/crop-image","Crop image","Cut a photo to the part you want","#0891b2","cut"],["Image","/watermark-image","Add text to image","Put a watermark or caption on a photo","#a855f7","text"],["Image","/image-color-picker","Color picker from image","Find the HEX code of any color in a photo","#c026d3","color"],["Image","/favicon-generator","Favicon generator","Make a website icon (.ico and PNG)","#2563eb","img"],["Image","/circle-crop","Circle crop (round profile picture)","Make a round photo with a clear background","#db2777","img"],["Image","/combine-images","Combine images","Join photos side by side or one above another","#16a34a","merge"],["Image","/svg-to-png","SVG to PNG","Convert SVG graphics to PNG images","#f59e0b","img"],["Image","/remove-exif","Remove photo location (EXIF)","Delete hidden GPS and camera data","#0f766e","key"],["Text","/word-counter","Word counter","Count words, characters and sentences","#f59e0b","text"],["Text","/case-converter","Case converter","UPPER, lower, Title and Sentence case","#eab308","text"],["Text","/remove-line-breaks","Remove line breaks","Join broken lines into clean text","#f97316","text"],["Text","/find-and-replace","Find and replace text","Replace words across a whole text","#ca8a04","text"],["Text","/sort-lines","Sort lines","Sort a list A to Z, by number or shuffle","#d97706","list"],["Text","/remove-duplicate-lines","Remove duplicate lines","Delete repeated lines from a list","#b45309","list"],["Text","/lorem-ipsum-generator","Lorem ipsum generator","Placeholder text for designs","#a16207","text"],["Text","/text-to-speech","Text to speech","Listen to any text read aloud","#0ea5e9","speech"],["Text","/text-compare","Compare text (diff checker)","Find the differences between two texts","#f97316","list"],["Text","/reverse-text","Reverse text","Write text backwards or flip word order","#eab308","swap"],["Text","/slug-generator","URL slug generator","Turn a title into a clean web address","#f59e0b","code"],["Text","/remove-extra-spaces","Remove extra spaces","Clean up double spaces and blank lines","#ca8a04","text"],["Text","/add-line-numbers","Add line numbers","Number every line of a text or list","#d97706","list"],["Text","/fancy-text-generator","Fancy text generator","Stylish fonts for Instagram and bios","#ec4899","text"],["Text","/text-repeater","Text repeater","Repeat a word or line many times","#b45309","text"],["Text","/random-picker","Random name picker","Pick a random winner from a list","#0ea5e9","list"],["Text","/extract-emails","Extract emails and links","Pull email addresses, links and numbers from text","#a16207","text"],["Developer","/json-formatter","JSON formatter and validator","Beautify, minify and check JSON","#7c3aed","code"],["Developer","/base64-encode-decode","Base64 encode and decode","Convert text to and from Base64","#6d28d9","code"],["Developer","/url-encode-decode","URL encode and decode","Escape special characters in links","#5b21b6","code"],["Developer","/password-generator","Password generator","Create strong random passwords","#059669","key"],["Developer","/uuid-generator","UUID generator","Random unique IDs (UUID v4)","#4f46e5","hash"],["Developer","/qr-code-generator","QR code generator","Make a QR code for a link or text","#9333ea","qr"],["Developer","/hash-generator","Hash generator (SHA-256)","SHA-1, SHA-256 and SHA-512 hashes","#7e22ce","hash"],["Developer","/color-converter","Color converter (HEX, RGB, HSL)","Convert HEX, RGB and HSL colors","#c026d3","color"],["Developer","/markdown-to-html","Markdown to HTML","Convert Markdown and preview it","#4f46e5","code"],["Developer","/html-entities","HTML entity encoder","Escape < > & and special characters","#6d28d9","code"],["Developer","/jwt-decoder","JWT decoder","Read the header and payload of a JWT","#7c3aed","key"],["Developer","/timestamp-converter","Unix timestamp converter","Epoch time to date and back","#5b21b6","cal"],["Developer","/number-base-converter","Binary, hex and decimal converter","Convert numbers between bases 2, 8, 10 and 16","#4338ca","hash"],["Developer","/regex-tester","Regex tester","Test regular expressions with live matches","#7e22ce","code"],["Developer","/csv-to-json","CSV to JSON","Convert spreadsheet CSV data to JSON","#9333ea","x"],["Developer","/json-to-csv","JSON to CSV","Turn JSON data into a spreadsheet file","#a21caf","x"],["Developer","/css-minifier","CSS minifier","Shrink CSS by removing spaces and comments","#c026d3","code"],["Calculators","/percentage-calculator","Percentage calculator","What is X% of Y, % change and more","#2563eb","pct"],["Calculators","/age-calculator","Age calculator","Exact age in years, months and days","#0891b2","cal"],["Calculators","/bmi-calculator","BMI calculator","Body mass index from height and weight","#16a34a","heart"],["Calculators","/date-difference-calculator","Days between dates","Count days, weeks and months between dates","#0d9488","cal"],["Calculators","/unit-converter","Unit converter","Length, weight, temperature, area and more","#4f46e5","swap"],["Calculators","/average-calculator","Average calculator","Mean, median, mode and range","#7c3aed","chart"],["Calculators","/gpa-calculator","GPA calculator","Grade point average from your courses","#2563eb","chart"],["Calculators","/fraction-calculator","Fraction calculator","Add, subtract, multiply and divide fractions","#0891b2","pct"],["Calculators","/online-calculator","Online calculator","Simple calculator with brackets and percent","#4f46e5","pct"],["Calculators","/random-number-generator","Random number generator","Random numbers in any range","#7c3aed","hash"],["Calculators","/time-calculator","Time calculator (hours between times)","Hours worked and time added or subtracted","#0d9488","cal"],["Calculators","/calorie-calculator","Calorie calculator","Daily calories to keep, lose or gain weight","#16a34a","heart"],["Calculators","/due-date-calculator","Pregnancy due date calculator","Estimated due date and current week","#db2777","cal"],["Calculators","/roman-numeral-converter","Roman numeral converter","Numbers to Roman numerals and back","#b45309","text"],["Calculators","/marks-percentage-calculator","Marks percentage calculator","Exam marks to percentage and grade","#0ea5e9","pct"],["Money","/savings","Savings planner","Monthly saving needed for a goal","#2563eb","chart"],["Money","/investment","Monthly investment","See how a monthly amount grows","#7c3aed","up"],["Money","/loan","Loan payment calculator","Monthly payment (EMI) and total interest","#0891b2","home"],["Money","/zakat","Zakat calculator","Zakat due on your wealth","#db2777","plus"],["Money","/discount-calculator","Discount calculator","Sale price after a percentage off","#e5484d","tag"],["Money","/tip-calculator","Tip calculator","Tip and split the bill","#f97316","tag"],["Money","/compound-interest-calculator","Compound interest calculator","Growth with interest on interest","#7c3aed","up"],["Money","/simple-interest-calculator","Simple interest calculator","Interest on the original amount only","#2563eb","pct"],["Money","/sales-tax-calculator","VAT and sales tax calculator","Add or remove GST, VAT or sales tax","#0891b2","tag"],["Money","/salary-calculator","Salary to hourly calculator","Convert yearly, monthly and hourly pay","#16a34a","cash"],["Money","/profit-margin-calculator","Profit margin calculator","Profit and margin from cost and price","#16a34a","up"],["Money","/markup-calculator","Markup calculator","Selling price from cost and markup","#0891b2","tag"],["Money","/break-even-calculator","Break-even calculator","Units to sell before you make a profit","#e5484d","chart"],["Money","/roi-calculator","ROI calculator","Return on investment and yearly return","#7c3aed","up"],["Money","/inflation-calculator","Inflation calculator","What money will be worth in the future","#dc2626","chart"],["Money","/credit-card-payoff-calculator","Credit card payoff calculator","How long to clear a card balance","#be185d","cash"],["Money","/fuel-cost-calculator","Fuel cost calculator","Trip petrol cost and cost per person","#f97316","cash"],["Money","/budget-calculator","Budget planner (50/30/20)","Split your income into needs, wants and savings","#2563eb","chart"],["Money","/commission-calculator","Commission calculator","Sales commission at a flat or tiered rate","#0f766e","cash"]];
// [category, section id, menu name, color, icon]
const CATS = [["PDF", "pdf", "PDF tools", "#e5484d", "pdf"], ["Image", "image", "Image tools", "#16a34a", "img"], ["Text", "text", "Text tools", "#f59e0b", "text"], ["Developer", "dev", "Developer tools", "#7c3aed", "code"], ["Calculators", "calc", "Calculators", "#2563eb", "pct"], ["Money", "money", "Money tools", "#0891b2", "chart"]];
const LOGO = '<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><path d="M17 2l13 7.5v15L17 32 4 24.5v-15z" fill="#6d3df5"/><path d="M17 2l13 7.5L17 17 4 9.5z" fill="#9b7bff"/><path d="M17 17v15L4 24.5v-15z" fill="#4a1fd1"/></svg>';
const theme = (() => { try { return localStorage.getItem('ck:theme') || ''; } catch (e) { return ''; } })();
if (theme) document.documentElement.dataset.theme = theme;
let h = document.querySelector('header.top');
if (!h) {
h = document.createElement('header');
h.className = 'top';
h.innerHTML = `<div class="wrap"><a class="brand" href="/index">${LOGO}${SITE}</a>
<button type="button" class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
<div class="hbar"><nav><a class="plain" href="/index">Home</a><a class="plain" href="/#all">All tools</a>
<div class="dd"><button type="button" class="ddb" aria-haspopup="true" aria-expanded="false">Categories<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button><div class="ddm">${CATS.map(c => `<a href="/#${c[1]}"><b>${c[2]}</b> <small>${TOOLS.filter(t => t[0] === c[0]).length}</small></a>`).join('')}</div></div>
<a class="plain" href="/about">About</a></nav>
<div class="hr"><select id="curSel" class="cursel" aria-label="Currency">${Object.keys(CUR).map(k => `<option value="${k}"${k === curCode ? ' selected' : ''}>${k}</option>`).join('')}</select>
<button type="button" class="tgl" id="themeBtn" aria-label="Dark or light mode"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M14 11A6.5 6.5 0 017 4a6.5 6.5 0 107 7z" fill="currentColor"/></svg></button>
<a class="tgl" href="/#search" aria-label="Search tools"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12.5 12.5L16 16" stroke="currentColor" stroke-width="1.8"/></svg></a></div></div></div>`;
document.body.prepend(h);
}
h.querySelector('#curSel').value = curCode;
h.querySelector('#themeBtn').addEventListener('click', () => {
  const dark = (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  const n = dark ? 'light' : 'dark';
  document.documentElement.dataset.theme = n;
  try { localStorage.setItem('ck:theme', n); } catch (x) {}
});
const burger = h.querySelector('.burger');
burger.addEventListener('click', () => { const o = h.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
h.querySelectorAll('.ddb').forEach(b => b.addEventListener('click', e => {
  e.stopPropagation();
  const d = b.parentElement, o = !d.classList.contains('on');
  h.querySelectorAll('.dd').forEach(x => { x.classList.remove('on'); x.firstChild.setAttribute('aria-expanded', 'false'); });
  if (o) { d.classList.add('on'); b.setAttribute('aria-expanded', 'true'); }
}));
function toolIcon(k) {
  const p = {
    pdf: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>', x: '<rect x="4" y="5" width="16" height="14"/><path d="M4 10h16M10 5v14"/>',
    chart: '<path d="M6 20V12M12 20V6M18 20V10"/>', up: '<path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>', plus: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/>',
    merge: '<path d="M6 4v5a4 4 0 004 4h4a4 4 0 014 4v3M18 4v5a4 4 0 01-4 4"/><path d="M15 17l3 3 3-3"/>', cut: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.1 15.9M14.5 14.5L20 20M8.1 8.1L12 12"/>',
    rot: '<path d="M21 12a9 9 0 11-3-6.7"/><path d="M21 3v6h-6"/>', list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h1M4 12h1M4 18h1"/>',
    text: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>', img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/>',
    color: '<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.3"/><circle cx="12" cy="7.5" r="1.3"/><circle cx="16" cy="10" r="1.3"/><path d="M12 21a3 3 0 010-6h2"/>',
    code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>', key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>',
    hash: '<path d="M5 9h15M4 15h15M10 3L8 21M16 3l-2 18"/>', qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M17 20h4M20 17v.01"/>',
    speech: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 8a5 5 0 010 8M19.5 5.5a9 9 0 010 13"/>', pct: '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', heart: '<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0112 7a4.5 4.5 0 018 2.5C20 15.4 12 20 12 20z"/>',
    swap: '<path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/>', tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>'
  }[k] || '';
  return `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
}
if (!document.querySelector('footer')) {
const f = document.createElement('footer');
f.innerHTML = `<div class="wrap fgrid"><div><a class="brand" href="/index">${LOGO}${SITE}</a><p>${TOOLS.length} free online tools for PDF files, images, text, developers and everyday maths. The tools run in your browser: files you open are processed on your device and are not uploaded to us. <a href="/privacy#files">How we handle data</a></p></div>
<div><h4>Quick links</h4><a href="/index">Home</a><a href="/#all">All tools</a><a href="/about">About us</a></div>
<div><h4>Categories</h4>${CATS.map(c => `<a href="/#${c[1]}">${c[2]}</a>`).join('')}</div>
<div><h4>Support</h4><a href="/contact">Contact us</a><a href="/contact#cf">Report a problem</a><a href="/privacy">Privacy policy</a><a href="/terms">Terms of use</a><a href="/disclaimer">Disclaimer</a></div></div>
<div class="wrap fcopy">&copy; ${new Date().getFullYear()} CobbleKit.com. All rights reserved.</div>`;
document.body.append(f);
}
const $ = id => document.getElementById(id);
const fmt = (n, d = 0) => Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d }) : '–';
const fmtMoney = n => Number.isFinite(n) ? (n < 0 ? '-' : '') + CUR[curCode][0] + Math.abs(Math.round(n)).toLocaleString(CUR[curCode][1]) : '–';
const rs = fmtMoney;
const rs2 = n => Number.isFinite(n) ? (n < 0 ? '-' : '') + CUR[curCode][0] + Math.abs(n).toLocaleString(CUR[curCode][1], { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '–';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function saveBlob(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
// read a number input, kept inside its min/max so huge values cannot freeze the page
function num(id) {
  const el = document.getElementById(id); let v = parseFloat(el.value);
  if (!Number.isFinite(v)) return 0;
  const mn = parseFloat(el.min), mx = parseFloat(el.max);
  if (Number.isFinite(mx) && v > mx) v = mx;
  if (Number.isFinite(mn) && v < mn) v = mn;
  return Math.max(-1e15, Math.min(1e15, v));
}
// remember inputs per page (in this browser only), with a notice and a Clear button
function remember(ids, onChange) {
  const key = 'tools:' + (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '') + '.html';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) {}
  const els = ids.map(id => document.getElementById(id)).filter(Boolean);
  const panel = els[0] && (els[0].closest('.panel') || els[0].closest('form') || els[0].parentElement);
  const tool = TOOLS.find(t => t[1] === location.pathname.replace(/\.html$/, '').replace(/\/$/, '') ) || [];
  let sample = null;
  const showSample = on => {
    if (on && !sample && panel) { sample = document.createElement('p'); sample.className = 'sample'; sample.textContent = 'Example values are filled in so you can see how it works. Change them to get your own result.'; panel.prepend(sample); }
    if (!on && sample) { sample.remove(); sample = null; }
  };
  for (const el of els) {
    if (saved[el.id] != null) el.value = saved[el.id];
    el.addEventListener('input', () => {
      saved[el.id] = el.value;
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {}
      showSample(false); onChange();
    });
  }
  showSample(!Object.keys(saved).length);
  if (panel) {
    const p = document.createElement('p'); p.className = 'store';
    p.innerHTML = (tool[0] === 'Money' ? 'The currency menu changes the symbol only. Amounts are not converted. ' : '') + 'Your entries are saved in this browser only, so they are here next time. They are not sent to us. <button type="button" class="linkbtn">Clear saved data</button>';
    p.querySelector('button').addEventListener('click', () => {
      try { localStorage.removeItem(key); } catch (e) {}
      saved = {};
      for (const el of els) {
        if (el.tagName === 'SELECT') { const d = [...el.options].find(o => o.defaultSelected) || el.options[0]; if (d) el.value = d.value; }
        else if (el.type === 'checkbox' || el.type === 'radio') el.checked = el.defaultChecked;
        else el.value = el.defaultValue;
        el.dispatchEvent(new Event('change'));
      }
      onChange(); showSample(true);
      showStoreMsg(p, 'Saved data cleared.');
    });
    panel.append(p);
  }
  RECALC.push(onChange);
  onChange();
}
function showStoreMsg(p, t) { let s = p.querySelector('.ok'); if (!s) { s = document.createElement('span'); s.className = 'ok'; s.setAttribute('role', 'status'); p.append(s); } s.textContent = ' ' + t; setTimeout(() => { s.textContent = ''; }, 2500); }
// file drop zone (one file)
function dropZone(zone, accept, onFile) { fileZone(zone, fs => fs[0] && onFile(fs[0])); }
// file drop zone (many files)
function multiDrop(zone, onFiles) { fileZone(zone, fs => fs.length && onFiles(fs)); }
function fileZone(zone, cb) {
  const inp = zone.querySelector('input');
  zone.addEventListener('click', e => { if (e.target !== inp) inp.click(); });
  zone.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inp.click(); } });
  inp.addEventListener('change', () => { const ok = checkFiles(zone, [...inp.files]); inp.value = ''; if (ok.length) cb(ok); });
  zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('on'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('on'));
  zone.addEventListener('drop', e => { e.preventDefault(); zone.classList.remove('on'); const ok = checkFiles(zone, [...e.dataTransfer.files]); if (ok.length) cb(ok); });
}
function showMsg(id, text, err) { const m = $(id); if (!m) return; m.textContent = text || ''; m.className = text ? 'msg' + (err ? ' err' : '') : ''; }
const sizeText = b => b < 1024 ? b + ' B' : b < 1048576 ? (b / 1024).toFixed(1) + ' KB' : (b / 1048576).toFixed(2) + ' MB';
const baseName = file => (file && file.name ? file.name : 'file').replace(/\.[^.]+$/, '');
// "1-3, 5, 7-end" -> [[0,1,2],[4],[6..n-1]] (0-based)
function pageList(str, n) {
  const parts = String(str).split(/[,;]+/).map(s => s.trim().toLowerCase()).filter(Boolean);
  if (!parts.length) throw new Error('Type the page numbers first, for example 1-3, 5.');
  return parts.map(p => {
    const m = p.match(/^(\d+|end)\s*(?:[-–to]+\s*(\d+|end))?$/);
    if (!m) throw new Error('"' + p + '" is not a page or range. Use numbers like 2 or 4-7.');
    const v = x => x === 'end' ? n : +x, a = v(m[1]), b = m[2] ? v(m[2]) : a;
    if (a < 1 || b < 1 || a > n || b > n) throw new Error('Page ' + (a > n || a < 1 ? a : b) + ' does not exist. This PDF has ' + n + ' pages.');
    const out = []; for (let i = a; a <= b ? i <= b : i >= b; a <= b ? i++ : i--) out.push(i - 1);
    return out;
  });
}
function loadImage(file) {
  return new Promise((ok, no) => {
    if (!/^image\//.test(file.type)) return no(new Error('Please choose an image file (JPG, PNG, WebP, GIF or BMP).'));
    const i = new Image(), u = URL.createObjectURL(file);
    i.onload = () => ok(i);
    i.onerror = () => no(new Error('This image could not be opened. Try a JPG or PNG file.'));
    i.src = u;
  });
}
const canvasBlob = (c, type, q) => new Promise(ok => c.toBlob(ok, type, q));
function copyBtn(btnId, srcId) {
  const b = $(btnId), label = b.textContent;
  b.addEventListener('click', async () => {
    const t = $(srcId).value;
    let ok = true;
    try { await navigator.clipboard.writeText(t); } catch (e) { $(srcId).select(); try { ok = document.execCommand('copy'); } catch (x) { ok = false; } }
    b.textContent = ok ? 'Copied' : 'Copy failed: press Ctrl+C'; setTimeout(() => b.textContent = label, ok ? 1200 : 3500);
  });
}
// yearly bar rows: rows = [{label, a, b}] a=invested(dark), b=growth(red)
function barRows(rows) {
  const max = Math.max(...rows.map(r => r.a + r.b), 1);
  return rows.map(r => `<div class="r"><span>${esc(r.label)}</span><span class="t"><i style="width:${(r.a / max * 100).toFixed(2)}%"></i><i style="width:${(Math.max(r.b, 0) / max * 100).toFixed(2)}%"></i></span><span class="n">${rs(r.a + r.b)}</span></div>`).join('');
}

/* ===== v11 additions: file safety, jobs, currency, a11y ===== */
const LIMITS = { pdfMB: 150, pdfPages: 1000, sheetMB: 30, fileMB: 200 };
const curSym = () => CUR[curCode][0].trim();
function paintCurrency() { document.querySelectorAll('.cur').forEach(e => { e.textContent = curSym(); }); }
const RECALC = [];
function limitError(text) { const e = new Error(text); e.ck = true; return e; }
// does a file match an <input accept="..."> list?
function fileAccepted(file, accept) {
  if (!accept) return true;
  const name = (file.name || '').toLowerCase(), type = (file.type || '').toLowerCase();
  return accept.split(',').map(s => s.trim().toLowerCase()).filter(Boolean).some(a =>
    a.startsWith('.') ? name.endsWith(a) : a.endsWith('/*') ? type.startsWith(a.slice(0, -1)) : type === a);
}
function zoneError(zone, text) {
  let p = zone.nextElementSibling;
  if (!p || !p.classList.contains('droperr')) { p = document.createElement('p'); p.className = 'msg err droperr'; p.setAttribute('role', 'alert'); zone.after(p); }
  p.textContent = text; p.hidden = !text;
}
function checkFiles(zone, files) {
  const inp = zone.querySelector('input'), accept = inp && inp.getAttribute('accept'), max = +(zone.dataset.maxmb || LIMITS.fileMB);
  const ok = [], bad = [], big = [];
  for (const f of files) (!fileAccepted(f, accept) ? bad : f.size > max * 1048576 ? big : ok).push(f);
  const notes = [];
  if (bad.length) notes.push((bad.length === 1 ? '"' + bad[0].name + '" is not' : bad.length + ' files are not') + ' the right type for this tool' + (accept ? ' (' + accept.split(',').filter(a => a.trim().startsWith('.')).join(' ') + ')' : '') + '.');
  if (big.length) notes.push((big.length === 1 ? '"' + big[0].name + '" is' : big.length + ' files are') + ' over the ' + max + ' MB limit, so ' + (big.length === 1 ? 'it was' : 'they were') + ' skipped to keep your browser from freezing.');
  zoneError(zone, notes.join(' '));
  return ok;
}
// pdf.js 5 (self-hosted). Loaded only on pages that open PDFs.
let _pdfjs = null;
async function loadPdfjs() {
  if (!_pdfjs) { _pdfjs = await import('/vendor/pdfjs/pdf.min.mjs'); _pdfjs.GlobalWorkerOptions.workerSrc = '/vendor/pdfjs/pdf.worker.min.mjs'; }
  return _pdfjs;
}
async function openPdf(file, maxPages) {
  maxPages = maxPages || LIMITS.pdfPages;
  if (file.size > LIMITS.pdfMB * 1048576) throw limitError('This PDF is ' + sizeText(file.size) + '. The limit is ' + LIMITS.pdfMB + ' MB, so your browser does not run out of memory.');
  const lib = await loadPdfjs();
  const doc = await lib.getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
    isEvalSupported: false, enableXfa: false,
    cMapUrl: '/vendor/pdfjs/cmaps/', cMapPacked: true,
    standardFontDataUrl: '/vendor/pdfjs/standard_fonts/', wasmUrl: '/vendor/pdfjs/wasm/', iccUrl: '/vendor/pdfjs/iccs/'
  }).promise;
  if (doc.numPages > maxPages) { doc.destroy(); throw limitError('This PDF has ' + doc.numPages + ' pages. The limit for this tool is ' + maxPages + ' pages.'); }
  return doc;
}
// long jobs: a Cancel button next to the start button
let JOB = null;
function jobStart(afterId) {
  jobEnd();
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'alt jobcancel'; b.textContent = 'Cancel';
  JOB = { cancelled: false, btn: b };
  b.addEventListener('click', () => { if (JOB) { JOB.cancelled = true; b.disabled = true; b.textContent = 'Stopping…'; } });
  const a = $(afterId); (a ? a : document.querySelector('main')).after(b);
  return JOB;
}
function jobCheck() { if (JOB && JOB.cancelled) { const e = new Error('Cancelled.'); e.name = 'Cancel'; throw e; } }
function jobEnd() { if (JOB) { JOB.btn.remove(); JOB = null; } }
const failText = e => e && e.name === 'Cancel' ? 'Cancelled.' : 'Something went wrong: ' + (e && e.message);
// spreadsheet parsing in a Web Worker, with a timeout and cancel
function readSheetInWorker(file, ms = 60000) {
  return new Promise(async (ok, no) => {
    if (file.size > LIMITS.sheetMB * 1048576) return no(limitError('This file is ' + sizeText(file.size) + '. The limit is ' + LIMITS.sheetMB + ' MB.'));
    const w = new Worker('/js/sheet-worker.js?v=11');
    const stop = err => { clearTimeout(t); clearInterval(poll); w.terminate(); err ? no(err) : 0; };
    const t = setTimeout(() => stop(limitError('This file took too long to read, so it was stopped. Try a smaller file.')), ms);
    const poll = setInterval(() => { try { jobCheck(); } catch (e) { stop(e); } }, 150);
    w.onmessage = e => { clearTimeout(t); clearInterval(poll); w.terminate(); e.data.error ? no(new Error(e.data.error)) : ok(e.data); };
    w.onerror = e => stop(new Error(e.message || 'The file could not be read.'));
    w.postMessage(await file.arrayBuffer());
  });
}
// search: synonyms so people find tools by the words they use
const TAGS = {
  '/merge-pdf': 'combine join pdfs', '/split-pdf': 'separate divide', '/compress-pdf': 'reduce shrink smaller size',
  '/pdf-to-excel': 'xlsx spreadsheet table convert', '/excel-to-pdf': 'xlsx xls csv spreadsheet convert', '/jpg-to-pdf': 'image png photo convert',
  '/pdf-to-jpg': 'image png convert', '/pdf-to-text': 'extract copy txt', '/image-compressor': 'reduce shrink smaller jpg png photo size',
  '/image-resizer': 'scale dimensions photo', '/image-converter': 'png jpg webp format', '/word-counter': 'characters count letters',
  '/case-converter': 'uppercase lowercase capital', '/password-generator': 'secure random strong', '/qr-code-generator': 'qrcode barcode',
  '/json-formatter': 'pretty beautify validate lint', '/bmi-calculator': 'body mass weight health', '/loan': 'mortgage emi car auto home finance',
  '/savings': 'goal save money', '/investment': 'sip mutual fund grow', '/sales-tax-calculator': 'gst vat hst tax', '/salary-calculator': 'wage pay hourly income',
  '/percentage-calculator': 'percent', '/unit-converter': 'convert length weight temperature metric imperial', '/age-calculator': 'birthday born',
  '/text-to-speech': 'read aloud voice tts', '/text-compare': 'diff difference', '/remove-exif': 'gps metadata privacy location',
  '/compound-interest-calculator': 'interest growth', '/tip-calculator': 'gratuity bill split', '/discount-calculator': 'sale off price',
  '/timestamp-converter': 'epoch unix date time', '/uuid-generator': 'guid id', '/hash-generator': 'sha md5 checksum', '/zakat': 'charity'
};
const toolText = t => (t[2] + ' ' + t[3] + ' ' + t[0] + ' ' + (TAGS[t[1]] || '')).toLowerCase();
function attachSearch(inp, box) {
  let items = [], active = -1, all = false;
  const live = document.createElement('p'); live.className = 'sr'; live.setAttribute('aria-live', 'polite'); live.setAttribute('role', 'status');
  inp.after(live);
  box.id = box.id || 'srbox'; box.setAttribute('role', 'listbox'); box.setAttribute('aria-label', 'Matching tools');
  inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-controls', box.id); inp.setAttribute('aria-expanded', 'false'); inp.setAttribute('aria-autocomplete', 'list');
  const setActive = i => {
    const opts = [...box.querySelectorAll('[role=option]')];
    active = opts.length ? (i + opts.length) % opts.length : -1;
    opts.forEach((o, k) => o.setAttribute('aria-selected', k === active ? 'true' : 'false'));
    if (active >= 0) { inp.setAttribute('aria-activedescendant', opts[active].id); opts[active].scrollIntoView({ block: 'nearest' }); } else inp.removeAttribute('aria-activedescendant');
  };
  const close = () => { box.hidden = true; inp.setAttribute('aria-expanded', 'false'); inp.removeAttribute('aria-activedescendant'); active = -1; };
  const render = () => {
    const q = inp.value.trim().toLowerCase(), words = q.split(/\s+/).filter(Boolean);
    items = q ? TOOLS.filter(t => { const s = toolText(t); return words.every(w => s.includes(w)); }) : [];
    if (!q) { close(); live.textContent = ''; return; }
    const shown = all ? items : items.slice(0, 8);
    box.innerHTML = shown.length ? shown.map((t, i) => `<a href="${t[1]}" role="option" id="sro${i}" aria-selected="false"><b>${esc(t[2])}</b><span>${t[0]}</span></a>`).join('') +
      (items.length > shown.length ? `<button type="button" class="srmore">Show all ${items.length} results</button>` : '') : '<p>No tool found. Try another word.</p>';
    box.hidden = false; inp.setAttribute('aria-expanded', 'true'); active = -1; inp.removeAttribute('aria-activedescendant');
    live.textContent = items.length ? items.length + ' tool' + (items.length > 1 ? 's' : '') + ' found. Use the up and down arrow keys to choose.' : 'No tool found.';
  };
  inp.addEventListener('input', () => { all = false; render(); });
  box.addEventListener('click', e => { if (e.target.closest('.srmore')) { e.stopPropagation(); all = true; render(); inp.focus(); } });
  inp.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (box.hidden) render(); e.preventDefault(); setActive(active + (e.key === 'ArrowDown' ? 1 : -1)); }
    else if (e.key === 'Enter') { const opts = box.querySelectorAll('[role=option]'), a = opts[active >= 0 ? active : 0]; if (a) { e.preventDefault(); location.href = a.getAttribute('href'); } }
    else if (e.key === 'Escape') { if (!box.hidden) { e.preventDefault(); close(); } }
  });
  document.addEventListener('click', e => { if (!box.contains(e.target) && e.target !== inp) close(); });
}
// a11y: theme button state, dropdown state, Escape, live regions
(() => {
  const tb = $('themeBtn');
  const isDark = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  if (tb) { tb.setAttribute('aria-pressed', isDark()); tb.setAttribute('aria-label', 'Dark mode'); tb.addEventListener('click', () => tb.setAttribute('aria-pressed', isDark())); }
  const closeDd = () => h.querySelectorAll('.dd').forEach(x => { x.classList.remove('on'); x.querySelector('.ddb').setAttribute('aria-expanded', 'false'); });
  document.addEventListener('click', closeDd);
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = h.querySelector('.dd.on');
    if (open) { closeDd(); open.querySelector('.ddb').focus(); }
    if (h.classList.contains('open')) { h.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.focus(); }
  });
  document.querySelectorAll('[id=msg], #res, .big, .stats').forEach(e => { if (!e.hasAttribute('aria-live')) { e.setAttribute('role', 'status'); e.setAttribute('aria-live', 'polite'); } });
  // block old-style form submits (inline handlers are not allowed by our security policy)
  document.querySelectorAll('form:not([action])').forEach(f => f.addEventListener('submit', e => e.preventDefault()));
  // currency: display format only, no page reload
  const cs = $('curSel');
  if (cs) {
    cs.setAttribute('aria-label', 'Currency symbol (display only, amounts are not converted)');
    cs.title = 'Changes the currency symbol and number style only. Amounts are not converted.';
    cs.addEventListener('change', e => { e.stopImmediatePropagation(); curCode = e.target.value; try { localStorage.setItem('ck:cur', curCode); } catch (x) {} paintCurrency(); RECALC.forEach(f => f()); }, true);
  }
  paintCurrency();
  // header search icon: on the home page focus the search box instead of jumping under the header
  window.addEventListener('hashchange', () => { if (location.hash === '#search' && $('hs')) $('hs').focus({ preventScroll: false }); });
})();
