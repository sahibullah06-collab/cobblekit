C = {}
C['json-formatter'] = dict(
title='JSON formatter and validator – beautify, minify and fix JSON online',
desc='Format messy JSON so it is easy to read, minify it, sort keys, or find the exact line and position of an error in invalid JSON. Free, runs in your browser.',
howh='How to format JSON',
how=['Paste JSON into the box.','Click <b>Format</b> with 2 spaces, 4 spaces or tabs, or <b>Minify</b> to remove all whitespace.','If the JSON is invalid, the error message shows where the problem is.','Copy the result or download it as a .json file.'],
abouth='Common JSON errors',
about='<ul><li><b>Trailing commas:</b> <code>{"a": 1,}</code> is not valid JSON.</li><li><b>Single quotes:</b> strings and keys must use double quotes.</li><li><b>Unquoted keys:</b> <code>{name: "x"}</code> is JavaScript, not JSON.</li><li><b>Comments:</b> JSON does not allow // or /* */ comments.</li><li><b>Special values:</b> NaN, Infinity and undefined are not allowed.</li></ul>',
body='<h2>Why format JSON</h2><p>APIs and log files often return JSON on a single long line. Formatting adds line breaks and indentation so you can see the structure, find a field and spot mistakes. Minifying does the opposite, making the file as small as possible for sending over a network or storing in a config field.</p><h2>Sort keys</h2><p>Sorting keys A to Z puts objects in a predictable order, which makes two JSON documents much easier to compare with the <a href="/text-compare">text compare</a> tool.</p><h2>Private by design</h2><p>API responses often contain tokens, emails and customer data. This formatter runs entirely in your browser, so the JSON you paste is never sent to a server. To turn an array of objects into a spreadsheet, use <a href="/json-to-csv">JSON to CSV</a>.</p>',
faq=[('How do I validate JSON?','Paste it and click Format. If it is valid it is formatted; if not, you see the error and its position.'),('2 spaces or 4 spaces?','Either is fine. Many JavaScript projects use 2 spaces; Python\'s json module often uses 4.'),('Is there a size limit?','Files of several megabytes work. Very large files may be slow on phones.'),('Is my JSON sent to a server?','No. It is processed in your browser.')])

C['base64-encode-decode'] = dict(
title='Base64 encode and decode – convert text to and from Base64',
desc='Encode text to Base64 or decode Base64 back to text, with full UTF-8 support and a URL-safe option. Free, instant and private.',
howh='How to encode or decode Base64',
how=['Paste text or a Base64 string into the input.','Tick <b>URL-safe</b> if the Base64 is used in URLs or JWTs (it uses - and _ instead of + and /).','Click <b>Encode</b> or <b>Decode</b>.','Copy the result, or use it as the new input to run again.'],
abouth='What Base64 is',
about='<p>Base64 turns any data into plain letters, digits and a few symbols so it can travel safely through systems built for text, such as email, JSON, URLs and HTTP headers. Every 3 bytes become 4 characters, so encoded data is about a third larger.</p>',
body='<h2>Base64 is not encryption</h2><p>Anyone can decode Base64 in a second. Never use it to hide passwords or secrets. For one-way fingerprints use the <a href="/hash-generator">hash generator</a>; for real secrecy, use proper encryption.</p><h2>Where you see Base64</h2><ul><li>HTTP Basic authentication headers.</li><li>Email attachments (MIME).</li><li>Data URLs that embed images in HTML or CSS; see <a href="/image-to-base64">Image to Base64</a>.</li><li>The parts of a JWT; see the <a href="/jwt-decoder">JWT decoder</a>.</li></ul><p>Text is encoded as UTF-8, so emoji and accented letters round-trip correctly.</p>',
faq=[('Why does Base64 end with = signs?','They are padding, added when the data length is not a multiple of 3 bytes.'),('What is URL-safe Base64?','A variant that uses - and _ instead of + and /, so it can be used in URLs without escaping.'),('Is my data sent anywhere?','No. Encoding and decoding happen in your browser.')])

C['url-encode-decode'] = dict(
title='URL encode and decode – percent-encode text for links online',
desc='Percent-encode text for use in URLs and query strings, or decode %20-style URLs back to readable text. Option to keep a full URL\'s structure. Free.',
howh='How to URL-encode text',
how=['Paste the text or URL into the input.','Tick <b>Encode a whole URL</b> to keep :, /, ? &amp; and = as they are.','Tick <b>Treat + as a space</b> when decoding form data.','Click <b>Encode</b> or <b>Decode</b> and copy the result.'],
abouth='What URL encoding is',
about='<p>URLs can only contain a limited set of characters. Spaces, accented letters and symbols like &amp; and # must be written as a % followed by two hex digits. A space becomes <code>%20</code>, &amp; becomes <code>%26</code> and é becomes <code>%C3%A9</code>.</p>',
body='<h2>Encode a value or a whole URL?</h2><p>When you put a value inside a query string, such as a search term, encode just the value so that its &amp; and = do not break the URL: <code>?q=salt%20%26%20pepper</code>. When you have a full URL with spaces or accents in it, tick <b>Encode a whole URL</b> so the structure stays intact.</p><h2>Reading tracking links</h2><p>Long marketing links often hide the real destination in an encoded parameter. Decoding shows where the link really goes before you click it.</p>',
faq=[('What does %20 mean?','It is an encoded space.'),('Should a space be %20 or +?','In paths use %20. In HTML form data, + also means a space, which is why there is an option for it.'),('Is my text sent anywhere?','No.')])

C['password-generator'] = dict(
title='Password generator – strong random passwords, created on your device',
desc='Generate strong random passwords up to 64 characters with upper and lower case, numbers and symbols, and avoid look-alike characters. Created in your browser, never sent anywhere.',
howh='How to generate a strong password',
how=['Choose a length. 16 characters or more is a good default.','Choose which character types to include. Use all four unless a site does not allow symbols.','Tick <b>Avoid look-alike characters</b> if you will type the password by hand.','Click <b>Generate new passwords</b> and copy one into your password manager.'],
abouth='How the passwords are made',
about='<p>Each character is chosen with your browser\'s cryptographically secure random generator (the Web Crypto API), the same kind of randomness used for encryption keys. The passwords are created on your device and are not sent to CobbleKit or stored anywhere.</p>',
body='<h2>How strong is strong enough?</h2><p>Length matters most. A random 16-character password using upper and lower case letters, digits and symbols has about 105 bits of entropy: far beyond what anyone can guess or brute-force. Even 12 random characters is strong for most accounts if the site limits login attempts.</p><h2>Good password habits</h2><ul><li>Use a different password for every account, so one leak does not unlock the others.</li><li>Store passwords in a password manager rather than a notes app or spreadsheet.</li><li>Turn on two-factor authentication for email, banking and social media.</li><li>Change a password straight away if a service tells you it has been breached.</li></ul><p>For a password you must remember, such as your computer login, a passphrase of four or five random words can be easier to type and just as strong.</p>',
faq=[('Is this password generator safe?','Yes. Passwords are created in your browser with secure randomness and are never sent over the internet.'),('How long should a password be?','At least 12 characters; 16 or more for important accounts.'),('Why avoid look-alike characters?','Characters like I, l and 1, or O and 0, are easy to confuse when typing a password by hand.'),('Can I generate several at once?','Yes. Choose how many, up to 20.')])

C['uuid-generator'] = dict(
title='UUID generator – generate random version 4 UUIDs (GUIDs)',
desc='Generate up to 500 random version 4 UUIDs at once, in upper case, without hyphens or in braces, and copy them all. Uses secure randomness.',
howh='How to generate UUIDs',
how=['Choose how many UUIDs you need, up to 500.','Pick the format: UPPERCASE, no hyphens or wrapped in braces.','Click <b>Generate</b>, then <b>Copy all</b>.'],
abouth='What a UUID is',
about='<p>A UUID (universally unique identifier), called a GUID in Microsoft tools, is a 128-bit ID written as 32 hex digits, like <code>3f2b8c1e-4a7d-4c2e-9b1f-6d2a8e5c7b90</code>. Version 4 UUIDs are made from random numbers, so any computer can create IDs without checking with a central database.</p>',
body='<h2>Can two UUIDs collide?</h2><p>A version 4 UUID has 122 random bits. You would need to generate about a billion UUIDs every second for around 85 years to reach a 50% chance of a single duplicate. In practice, they are unique.</p><h2>Uses</h2><ul><li>Primary keys in databases, especially in distributed systems.</li><li>IDs for files, uploads, sessions and API requests.</li><li>Test data and fixtures.</li></ul><p>These UUIDs come from your browser\'s secure random generator. For a database that is sensitive to index order, consider time-ordered UUIDs (version 7) generated by your database or library.</p>',
faq=[('Is a GUID the same as a UUID?','Yes. GUID is Microsoft\'s name for the same 128-bit format.'),('Are these UUIDs secure?','They use cryptographically secure randomness, but a UUID is an ID, not a password.'),('Can I generate UUIDs without hyphens?','Yes. Tick No hyphens.')])

C['qr-code-generator'] = dict(
title='QR code generator – free QR codes for links and text, no sign-up',
desc='Make a QR code for any link or text. Choose size, colors and error correction, and download a PNG. Free forever, no expiry, no tracking.',
howh='How to make a QR code',
how=['Type or paste a link or text.','Choose the size. 500 px or more is best for print.','Choose error correction. Medium suits most uses; High is better for printed codes that may get scratched.','Pick colors, keeping strong contrast, then download the PNG.'],
abouth='These QR codes never expire',
about='<p>Many free QR sites create "dynamic" codes that send people through the site\'s own short link, track every scan and stop working unless you pay. The codes made here are <b>static</b>: your link is stored directly in the pattern, so the code works forever, with no redirect and no tracking.</p>',
body='<h2>Printing tips</h2><ul><li>Print the code at least 2 × 2 cm (about 0.8 × 0.8 in); larger if it will be scanned from a distance. A useful rule is about one tenth of the scanning distance.</li><li>Keep a quiet margin of white space around the code.</li><li>Use dark code on a light background. Light-on-dark codes fail on some phones.</li><li>Test the printed code with two different phones before printing many copies.</li></ul><h2>Ideas</h2><p>Restaurant menus, business cards, event posters, product packaging, links to a review page or a portfolio. Shorter links make simpler, easier-to-scan codes.</p>',
faq=[('Do these QR codes expire?','No. They are static codes that contain your link directly.'),('Can I change the link later?','No. A static code cannot be changed. Make a new code if the link changes, or point it to a page you control.'),('Are scans tracked?','No. There is no redirect, so nobody can track scans.'),('Can I use the codes commercially?','Yes, free for any use.')])

C['hash-generator'] = dict(
title='Hash generator – SHA-256, SHA-1, SHA-384 and SHA-512 for text and files',
desc='Create SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text, or check a downloaded file against its published checksum. Runs on your device.',
howh='How to generate a hash',
how=['Type text in the box, or drop a file to hash it.','The SHA-1, SHA-256, SHA-384 and SHA-512 hashes appear at once.','Tick <b>UPPERCASE</b> if you need capital letters.','Compare the result with the checksum you were given, or copy it.'],
abouth='What a hash is',
about='<p>A hash function turns any input into a fixed-length fingerprint. The same input always gives the same hash, and changing a single character gives a completely different one. You cannot get the original back from the hash.</p>',
body='<h2>Checking a download</h2><p>Software sites often publish a SHA-256 checksum next to a download. Drop the downloaded file here and compare the SHA-256 value. If it matches exactly, the file is complete and has not been altered. Files are read on your device, so even large ISO images are not uploaded.</p><h2>Which algorithm?</h2><ul><li><b>SHA-256:</b> the standard choice today.</li><li><b>SHA-384 and SHA-512:</b> longer variants, used in some security standards.</li><li><b>SHA-1:</b> only for old systems. It is broken for security uses because collisions can be created.</li></ul><p>Do not store user passwords as plain SHA hashes. Use a slow password hashing function such as bcrypt, scrypt or Argon2.</p>',
faq=[('Can a hash be reversed?','No. Short or common inputs can be guessed by trying many possibilities, but the hash itself cannot be decoded.'),('Does it support MD5?','No. Browsers do not include MD5 because it is insecure.'),('Is my file uploaded?','No. It is hashed on your device.')])

C['color-converter'] = dict(
title='Color converter – HEX to RGB, HSL and CMYK online',
desc='Convert colors between HEX, RGB, HSL and approximate CMYK with a color picker and one-click copy. Free tool for designers and developers.',
howh='How to convert a color',
how=['Pick a color, or type a value in any box: HEX, RGB or HSL.','The other formats update instantly.','Click <b>Copy</b> next to the format you need.'],
abouth='The formats',
about='<ul><li><b>HEX:</b> #6D3DF5. The usual format in CSS and design tools.</li><li><b>RGB:</b> rgb(109, 61, 245). Red, green and blue from 0 to 255.</li><li><b>HSL:</b> hsl(255, 90%, 60%). Hue, saturation and lightness, the easiest to adjust by hand.</li><li><b>CMYK:</b> cyan, magenta, yellow and black ink percentages for print.</li></ul>',
body='<h2>Why HSL is handy</h2><p>To make a lighter or darker shade of a brand color, keep the hue and saturation and change only the lightness. That gives a consistent palette for buttons, hover states and backgrounds.</p><h2>About CMYK</h2><p>Screens make color with light; printers use ink. The CMYK values here are a simple mathematical conversion. Real printed colors depend on the printer, paper and color profile, so ask your print shop for their profile or use a Pantone guide for exact matches.</p><p>To get a color from a photo or screenshot, use the <a href="/image-color-picker">color picker from image</a>.</p>',
faq=[('How do I convert HEX to RGB?','Type the HEX code; the RGB value appears straight away.'),('Is the CMYK value exact?','No, it is approximate. Exact print color depends on the printing process.'),('Does it support transparency?','Not yet. Alpha values are not included.')])

C['markdown-to-html'] = dict(
title='Markdown to HTML converter with live preview',
desc='Convert Markdown to clean HTML with a live preview: headings, lists, links, tables and code blocks. Copy the HTML or download an .html file. Free.',
howh='How to convert Markdown to HTML',
how=['Type or paste Markdown in the box.','Check the live preview.','Click <b>Copy HTML</b> to paste into a website or email, or <b>Download .html</b>.'],
abouth='Markdown basics',
about='<ul><li><code># Heading</code>, <code>## Smaller heading</code></li><li><code>**bold**</code>, <code>*italic*</code></li><li><code>[link text](https://example.com)</code></li><li><code>- item</code> for bullet lists, <code>1. item</code> for numbered lists</li><li>Three backticks before and after for a code block.</li></ul>',
body='<h2>Where Markdown is used</h2><p>README files on GitHub, documentation sites, notes apps such as Obsidian, chat tools and many blogging platforms use Markdown because it is quick to type and easy to read as plain text. Converting to HTML lets you paste the same content into a website builder, CMS or email template that expects HTML.</p><h2>Safety</h2><p>The conversion uses the open-source marked library in your browser. If you paste HTML into your own site, only use Markdown you trust, because raw HTML inside Markdown is passed through.</p>',
faq=[('Does it support tables?','Yes, GitHub-style tables with | separators.'),('Is the output styled?','The HTML uses plain tags with no styling, so it fits into your own design.'),('Is my text uploaded?','No.')])

C['html-entities'] = dict(
title='HTML entity encoder and decoder – escape &lt; &gt; &amp; online',
desc='Escape special characters like &lt; &gt; &amp; and quotes as HTML entities, or decode entities back to text. Option to encode all non-ASCII characters. Free.',
howh='How to encode HTML entities',
how=['Paste text or HTML into the input.','Tick the option to also encode accented and other non-English characters as numeric entities.','Click <b>Encode</b> or <b>Decode</b> and copy the result.'],
abouth='Why escape HTML',
about='<p>In HTML, &lt; and &gt; start tags and &amp; starts an entity. To show these characters as text, for example in a tutorial that displays code, they must be written as <code>&amp;lt;</code>, <code>&amp;gt;</code> and <code>&amp;amp;</code>. Otherwise the browser treats them as markup.</p>',
body='<h2>Uses</h2><ul><li>Showing HTML or XML code on a web page.</li><li>Putting text with quotes into an HTML attribute.</li><li>Reading text from feeds or databases that contain entities like <code>&amp;#39;</code> or <code>&amp;nbsp;</code>.</li></ul><h2>Security note</h2><p>Escaping user input before inserting it into a page is a key defence against cross-site scripting (XSS). In real applications, use your framework\'s built-in escaping rather than doing it by hand.</p>',
faq=[('What is &amp;nbsp;?','A non-breaking space: a space that stops two words from being split across lines.'),('Do I need to encode accented letters?','Not on modern UTF-8 pages. Only tick the option for old systems that require ASCII.')])

C['jwt-decoder'] = dict(
title='JWT decoder – read the header and payload of a JSON Web Token',
desc='Decode a JWT to read its header and payload claims, with readable expiry and issue times. Runs in your browser; the token is not sent anywhere.',
howh='How to decode a JWT',
how=['Paste the token, the long string with two dots in it.','Read the header (algorithm and type) and the payload (claims).','Check the <code>exp</code> and <code>iat</code> times, shown as readable dates.'],
abouth='What is inside a JWT',
about='<p>A JSON Web Token has three parts separated by dots: a header, a payload and a signature. The first two are just Base64URL-encoded JSON, so anyone can read them. The signature proves the token was issued by someone who holds the secret or private key.</p>',
body='<h2>Decoding is not verifying</h2><p>This tool reads the token but does not check the signature. Never trust a token\'s contents in your application without verifying the signature on the server with the correct key and algorithm.</p><h2>Common claims</h2><ul><li><b>sub:</b> the user or subject the token is about.</li><li><b>iss</b> and <b>aud:</b> who issued the token and who it is for.</li><li><b>exp:</b> expiry time. Many "401 Unauthorized" errors are simply expired tokens.</li><li><b>iat:</b> when the token was issued.</li></ul><h2>Be careful with real tokens</h2><p>A live token can give access to an account until it expires. This page decodes it in your browser and sends nothing, but as a habit, avoid pasting production tokens into any website.</p>',
faq=[('Can it verify the signature?','No. It only decodes the header and payload.'),('Why is my token invalid?','Check that you copied all three parts and no spaces or quotes.'),('Is the token sent anywhere?','No. It is decoded in your browser.')])

C['timestamp-converter'] = dict(
title='Unix timestamp converter – epoch time to date and back',
desc='Convert a Unix timestamp in seconds or milliseconds to a readable date in your time zone and UTC, or a date to a timestamp. Shows the current epoch time.',
howh='How to convert a timestamp',
how=['Paste a Unix timestamp. Seconds (10 digits) and milliseconds (13 digits) are both recognised.','Read the date in your local time and in UTC.','Or pick a date and time to get its timestamp. <b>Use now</b> fills in the current time.'],
abouth='What Unix time is',
about='<p>Unix time counts the seconds since 00:00:00 UTC on 1 January 1970, ignoring leap seconds. It is the same everywhere in the world at the same moment, which makes it a simple way for computers, databases and APIs to store time.</p>',
body='<h2>Seconds or milliseconds?</h2><p>Most Unix systems, databases and APIs use seconds. JavaScript\'s <code>Date.now()</code> and many logs use milliseconds. A 13-digit number is almost always milliseconds.</p><h2>Useful snippets</h2><ul><li>JavaScript: <code>Math.floor(Date.now() / 1000)</code></li><li>Python: <code>int(time.time())</code></li><li>Linux/macOS shell: <code>date +%s</code></li><li>SQL (PostgreSQL): <code>extract(epoch from now())</code></li></ul><h2>The year 2038 problem</h2><p>Systems that store Unix time in a signed 32-bit number overflow on 19 January 2038. Modern systems use 64-bit values and are not affected.</p>',
faq=[('Is a Unix timestamp the same in every time zone?','Yes. Only the displayed date changes with the time zone.'),('How do I tell seconds from milliseconds?','Current timestamps have 10 digits in seconds and 13 in milliseconds.'),('Does it handle negative timestamps?','Yes. Negative values are dates before 1970.')])

C['number-base-converter'] = dict(
title='Binary, hex, octal and decimal converter – and text to binary',
desc='Convert numbers between binary, octal, decimal and hexadecimal instantly, and turn text into binary UTF-8 bytes. Free for students and developers.',
howh='How to convert number bases',
how=['Type a number in any box: binary, octal, decimal or hexadecimal.','The other boxes update instantly.','Use <b>Text to binary</b> to see the bytes of any text.'],
abouth='Number bases explained',
about='<p>Decimal uses ten digits (0–9). Binary uses two (0 and 1), the way computers store data. Hexadecimal uses sixteen (0–9 and A–F) and is a compact way to write binary: each hex digit is exactly four bits. Octal uses eight digits and appears in Unix file permissions.</p>',
body='<h2>Worked example</h2><p>Decimal 200 is binary 11001000: 128 + 64 + 8. Split into groups of four, 1100 1000 is C8 in hex. In octal it is 310.</p><h2>Where you meet them</h2><ul><li><b>Hex:</b> colors like #FF8800, memory addresses, MAC addresses.</li><li><b>Binary:</b> computer science classes, bit flags, networking subnet masks.</li><li><b>Octal:</b> Unix permissions such as chmod 755.</li></ul><p>Very large numbers are handled exactly, beyond the usual 53-bit limit of JavaScript numbers.</p>',
faq=[('How do I convert binary to decimal?','Type the binary number in the Binary box; the decimal value appears below.'),('What does text to binary show?','The UTF-8 bytes of the text. English letters are one byte each; emoji and many other characters use two to four.'),('Can I use negative numbers?','Only positive whole numbers are supported.')])

C['regex-tester'] = dict(
title='Regex tester – test JavaScript regular expressions online',
desc='Test a JavaScript regular expression against sample text with live highlighting, a list of matches and groups, and replace with $1 and $2. Free.',
howh='How to test a regular expression',
how=['Type the pattern between the slashes and add flags such as g, i or m.','Paste test text below. Matches are highlighted as you type.','Check the match list to see each match and its capture groups.','Optionally type a replacement using $1, $2 to see the result.'],
abouth='Quick reference',
about='<ul><li><code>\\d</code> digit, <code>\\w</code> letter, digit or _, <code>\\s</code> whitespace</li><li><code>.</code> any character, <code>^</code> start, <code>$</code> end</li><li><code>*</code> 0 or more, <code>+</code> 1 or more, <code>?</code> optional, <code>{2,4}</code> 2 to 4 times</li><li><code>( )</code> capture group, <code>(?: )</code> group without capturing</li><li>Flags: <code>g</code> all matches, <code>i</code> ignore case, <code>m</code> multi-line</li></ul>',
body='<h2>Examples</h2><ul><li>Simple email check: <code>[\\w.+-]+@[\\w-]+\\.[\\w.]+</code></li><li>US ZIP code: <code>\\b\\d{5}(?:-\\d{4})?\\b</code></li><li>UK postcode (simplified): <code>[A-Z]{1,2}\\d[A-Z\\d]? ?\\d[A-Z]{2}</code></li><li>Date as YYYY-MM-DD: <code>\\d{4}-\\d{2}-\\d{2}</code></li></ul><p>This tester uses your browser\'s JavaScript engine, so results match JavaScript exactly. Other languages such as Python, PHP and Java are very similar for common patterns but differ in advanced features.</p><p>To apply a pattern to your text, use <a href="/find-and-replace">Find and replace</a> with regular expressions on.</p>',
faq=[('Which regex flavour does it use?','JavaScript (ECMAScript), as in your browser.'),('Why does my pattern match only once?','Add the g flag to find all matches.'),('Is my text uploaded?','No.')])

C['csv-to-json'] = dict(
title='CSV to JSON converter – turn spreadsheet data into JSON',
desc='Convert CSV to JSON as an array of objects or arrays. Detects comma, semicolon or tab separators, handles quoted fields and converts numbers. Free, private.',
howh='How to convert CSV to JSON',
how=['Paste CSV text, for example copied from a .csv file exported from Excel or Google Sheets.','Leave the separator on <b>Detect automatically</b>, or choose one.','Choose an array of objects (the first row becomes the names) or an array of arrays.','Tick <b>Turn numbers into numbers</b> so "28" becomes 28, then click <b>Convert</b>.'],
abouth='Quoted fields',
about='<p>CSV wraps values that contain commas, quotes or line breaks in double quotes, as in <code>"Toronto, ON"</code>. Quotes inside a value are doubled. The parser follows these rules, so addresses and descriptions stay in one field.</p>',
body='<h2>Uses</h2><ul><li>Loading a spreadsheet into a JavaScript app, an API request or a NoSQL database.</li><li>Making test fixtures from real data.</li><li>Converting an export from a CRM, shop or survey tool.</li></ul><h2>Semicolons and Excel</h2><p>In countries that use a comma as the decimal separator, Excel saves CSV files with semicolons. Automatic detection handles this. Your data stays in your browser; nothing is uploaded. To go the other way, use <a href="/json-to-csv">JSON to CSV</a>, and to tidy the result, the <a href="/json-formatter">JSON formatter</a>.</p>',
faq=[('Can I convert an Excel file?','Save it as CSV in Excel or Google Sheets, open the file in a text editor and paste the contents here.'),('Are leading zeros kept?','Values like ZIP codes with leading zeros are kept as text when number conversion would change them.'),('Is my data uploaded?','No.')])

C['json-to-csv'] = dict(
title='JSON to CSV converter – open JSON data in Excel',
desc='Convert a JSON array of objects to CSV for Excel or Google Sheets. Flattens nested objects, merges all keys into columns and supports comma, semicolon or tab. Free.',
howh='How to convert JSON to CSV',
how=['Paste a JSON array of objects.','Choose a separator. Use semicolon if your Excel expects it.','Choose whether to flatten nested objects into columns like <code>address.city</code>.','Convert, then copy the CSV or download it and open it in Excel.'],
abouth='How columns are chosen',
about='<p>Every key that appears in any object becomes a column, so records with extra fields still line up. Missing values are left empty. Values containing commas, quotes or line breaks are quoted correctly.</p>',
body='<h2>Uses</h2><ul><li>Opening an API response or database export in a spreadsheet.</li><li>Sharing data with colleagues who do not read JSON.</li><li>Importing data into tools that accept CSV, such as email platforms and CRMs.</li></ul><h2>Excel tips</h2><p>If accented characters look wrong when you open the CSV in Excel, use <b>Data › From Text/CSV</b> and choose UTF-8. Numbers with many digits, such as IDs, may be shown in scientific notation by Excel; format the column as Text to keep them exact.</p><p>The data never leaves your browser. To go back the other way, use <a href="/csv-to-json">CSV to JSON</a>.</p>',
faq=[('What JSON shape is needed?','An array of objects, like [{"name": "Emma"}, {"name": "Liam"}]. A single object is treated as one row.'),('What happens to nested arrays?','They are written as JSON text inside the cell.'),('Is my data uploaded?','No.')])

C['css-minifier'] = dict(
title='CSS minifier and beautifier – compress or format CSS online',
desc='Minify CSS to make stylesheets smaller and faster, or beautify minified CSS so it is readable again. Shows the size saved. Free, runs in your browser.',
howh='How to minify CSS',
how=['Paste your CSS.','Click <b>Minify</b> to remove comments, spaces and line breaks, or <b>Beautify</b> to format it with indentation.','Check the size saved and copy the result.'],
abouth='What minifying does',
about='<p>Minifying removes everything the browser does not need: comments, indentation, line breaks and extra spaces. The styles work exactly the same, but the file is smaller, typically 15% to 30% before compression.</p>',
body='<h2>Do I still need it?</h2><p>Most build tools, such as Vite and webpack, minify CSS automatically. This tool is useful for hand-written sites, WordPress custom CSS boxes, email templates, quick experiments, and for reading a minified stylesheet from another site with <b>Beautify</b>.</p><h2>Tips</h2><ul><li>Keep your original, readable file and minify a copy for production.</li><li>Also enable gzip or Brotli compression on your server for a much larger saving.</li><li>Removing unused rules usually saves more than minifying.</li></ul>',
faq=[('Will minifying break my CSS?','No, for valid CSS. Check the result if your CSS has errors.'),('Does it remove unused CSS?','No. It only removes characters that do not change the styles.'),('Is my code uploaded?','No.')])
