C = {}
C['word-counter'] = dict(
title='Word counter – count words, characters, sentences and reading time',
desc='Free online word counter: words, characters with and without spaces, sentences, paragraphs, reading and speaking time, and your most used words. Text stays in your browser.',
howh='How to count words',
how=['Type in the box, or paste text from a document, email or web page.','The counts update as you type.','Check <b>Most used words</b> to spot words you repeat too often.'],
abouth='What is counted',
about='<p><b>Words</b> are groups of letters or numbers separated by spaces, so "e-mail" and "don\'t" each count as one word. <b>Characters</b> are shown with and without spaces, because some forms count one and some the other. <b>Reading time</b> assumes about 200 words a minute, a comfortable pace for most adults reading silently; <b>speaking time</b> assumes about 130 words a minute.</p>',
body='<h2>Common word limits</h2><ul><li><b>Common App personal essay:</b> 650 words.</li><li><b>Typical college supplemental essays:</b> 150 to 350 words.</li><li><b>Cover letter:</b> about 250 to 400 words, one page.</li><li><b>Meta description for Google:</b> about 150 to 160 characters.</li><li><b>Post on X (Twitter):</b> 280 characters for a standard account.</li><li><b>LinkedIn post:</b> 3,000 characters.</li></ul><p>Limits change, so check the current rules of the school, publication or platform.</p><h2>Writing tighter</h2><p>If you are over a limit, look at the most used words list. Words like "very", "really", "just" and "that" can often be cut without changing the meaning. To count the words in a PDF, extract the text with <a href="/pdf-to-text">PDF to text</a> and paste it here.</p>',
faq=[('Does it count words the same way as Microsoft Word?','Very nearly. Small differences can come from how dashes, slashes and numbers are treated.'),('Are spaces counted as characters?','Both totals are shown: characters with spaces and without.'),('How long does it take to read 1,000 words?','About 5 minutes silently, or about 7 to 8 minutes aloud.'),('Is my text saved or sent anywhere?','No. It is counted in your browser and not sent to us.')])

C['case-converter'] = dict(
title='Case converter – UPPER, lower, Title, Sentence case and camelCase',
desc='Change text to UPPER CASE, lower case, Title Case, Sentence case, camelCase, snake_case or kebab-case in one click. Free, works in your browser.',
howh='How to change text case',
how=['Paste or type your text in the box.','Click the case you want. The text changes in place.','Click <b>Copy</b> to use it somewhere else.'],
abouth='The cases explained',
about='<ul><li><b>Sentence case:</b> capital at the start of each sentence. Best for most writing and headings on websites.</li><li><b>Title Case:</b> Main Words Capitalised, as in book and article titles.</li><li><b>camelCase, snake_case, kebab-case:</b> naming styles used in programming, file names and URLs.</li></ul>',
body='<h2>Fixing text typed with Caps Lock</h2><p>Paste the text and click <b>Sentence case</b>. Every sentence will start with a capital and the rest will be lower case. Check names, places and acronyms afterwards, because the tool cannot know that "london" or "nasa" should be capitalised.</p><h2>Title case rules</h2><p>Style guides differ. AP and Chicago style keep short words such as "a", "an", "the", "and", "of" and "in" lower case unless they come first. This tool follows that common rule. For headlines that must follow a specific guide exactly, give the result a quick check.</p><p>Need a URL from a title? Use the <a href="/slug-generator">slug generator</a>.</p>',
faq=[('What is the difference between title case and sentence case?','Title case capitalises most words. Sentence case capitalises only the first word and proper nouns.'),('What is camelCase?','Words joined with no spaces, each new word starting with a capital: myVariableName. It is common in JavaScript.'),('Is my text sent anywhere?','No. It is changed in your browser.')])

C['remove-line-breaks'] = dict(
title='Remove line breaks – fix text copied from PDFs and emails',
desc='Remove unwanted line breaks from text copied from a PDF, email or website, while keeping real paragraphs. Free, instant and private.',
howh='How to remove line breaks',
how=['Paste text with broken lines into the box.','Choose <b>Keep paragraphs</b> to join lines but keep blank lines between paragraphs.','Or replace every line break with a space, or remove them completely.','Tick <b>Also remove extra spaces</b> to tidy double spaces, then copy the result.'],
abouth='Why text breaks into short lines',
about='<p>PDFs and plain-text emails store text as separate lines that fit the page. When you copy it, each line ends with a hard break, so pasted text looks chopped up and will not reflow in Word, Google Docs or a web form.</p>',
body='<h2>Which option to choose</h2><ul><li><b>Keep paragraphs:</b> for articles, reports and letters. Lines inside a paragraph are joined; the gaps between paragraphs stay.</li><li><b>Replace with a space:</b> when everything should become one block, for example a description field.</li><li><b>Remove completely:</b> for lists of codes or IDs that were split across lines.</li></ul><p>Text from a PDF often also has hyphens at the ends of lines, such as "infor- mation". Use <a href="/find-and-replace">Find and replace</a> to remove "- " afterwards. To clean up spacing only, use <a href="/remove-extra-spaces">Remove extra spaces</a>.</p>',
faq=[('How do I fix text copied from a PDF?','Paste it here and choose Keep paragraphs. Each paragraph becomes one flowing line again.'),('Will it remove blank lines too?','With Keep paragraphs, single blank lines between paragraphs are kept. The other options remove them.'),('Is my text sent anywhere?','No. It is processed in your browser.')])

C['find-and-replace'] = dict(
title='Find and replace text online – with whole words and regex',
desc='Find and replace words or phrases in any text, with match case, whole words only and regular expressions. See how many replacements were made. Free and private.',
howh='How to find and replace',
how=['Paste your text into the box.','Type what to find and what to replace it with. Leave Replace empty to delete every match.','Tick <b>Match case</b> or <b>Whole words only</b> if needed.','Click <b>Replace all</b>, check the result and copy it.'],
abouth='Options explained',
about='<ul><li><b>Match case:</b> "Apple" will not match "apple".</li><li><b>Whole words only:</b> "cat" will not match "category".</li><li><b>Use regular expression:</b> powerful patterns, for example <code>\\d+</code> for any number. See the <a href="/regex-tester">regex tester</a>.</li></ul>',
body='<h2>Everyday uses</h2><ul><li>Changing a name, date or price everywhere in a contract template or email.</li><li>Changing British spelling to American, such as "colour" to "color".</li><li>Removing a repeated phrase, signature or tracking text from copied content.</li><li>Replacing commas with new lines to turn a list into one item per line.</li></ul><h2>Special characters</h2><p>With regular expressions turned on, you can use <code>\\n</code> for a new line and <code>\\t</code> for a tab, and <code>$1</code> in the replacement to reuse part of the match. Use <b>Use result as new text</b> to run several replacements one after another.</p>',
faq=[('Can I replace with nothing?','Yes. Leave Replace with empty and every match is deleted.'),('Can I replace line breaks?','Yes. Turn on regular expressions and search for \\n.'),('Is my text sent anywhere?','No. Everything runs in your browser.')])

C['sort-lines'] = dict(
title='Sort lines – sort a list alphabetically or numerically online',
desc='Sort a list A to Z, Z to A, by number or by length, reverse or shuffle it, and remove empty lines. Free, instant, works in your browser.',
howh='How to sort a list',
how=['Paste your list, one item per line.','Choose options such as ignoring case, removing empty lines and trimming spaces.','Click A → Z, Z → A, 0 → 9, Shortest first, Reverse order or Shuffle.','Copy the result.'],
abouth='Sorting numbers correctly',
about='<p>Normal alphabetical sorting puts "10" before "2", because it compares the first character. <b>0 → 9</b> sorts by numeric value, so 2 comes before 10. It also handles numbers at the start of lines, such as "2 apples" and "10 pears".</p>',
body='<h2>Uses</h2><ul><li>Alphabetising a list of names, guests, students or products.</li><li>Ordering a bibliography or reference list.</li><li>Sorting keywords or tags.</li><li>Shuffling a list for a random order of presenters or questions.</li></ul><p>Sorted lists make duplicates easy to spot; to remove them automatically, use <a href="/remove-duplicate-lines">Remove duplicate lines</a>. To pick one item at random, use the <a href="/random-picker">random name picker</a>.</p>',
faq=[('How do I sort a list alphabetically?','Paste it and click A → Z. Tick Ignore upper and lower case so "apple" and "Apple" sort together.'),('Can I sort by number?','Yes. Use 0 → 9.'),('Is the shuffle random?','Yes. It uses your browser\'s random number generator and gives a new order each time.')])

C['remove-duplicate-lines'] = dict(
title='Remove duplicate lines – delete repeated lines from a list',
desc='Remove duplicate lines from a list of emails, names, keywords or URLs, keeping the first copy and the original order. Counts what was removed. Free.',
howh='How to remove duplicates',
how=['Paste your list, one item per line.','Tick <b>Ignore upper and lower case</b> so "Ann@Mail.com" and "ann@mail.com" count as the same.','Tick the space and empty line options to catch near-duplicates.','Click <b>Remove duplicates</b> and copy the clean list.'],
abouth='How it works',
about='<p>Each line is compared with the lines before it. The first time a line appears it is kept; later copies are removed. The order of your list does not change, and the tool tells you how many duplicates it removed.</p>',
body='<h2>Common uses</h2><ul><li>Cleaning a mailing list before importing it into an email tool, so nobody gets two copies.</li><li>Merging two keyword or customer lists.</li><li>Removing repeated URLs from a list of links.</li><li>Tidying survey answers or tags.</li></ul><p>For a list in a spreadsheet, copy the column, clean it here and paste it back. To pull emails out of messy text first, use <a href="/extract-emails">Extract emails and links</a>.</p>',
faq=[('Does it keep the original order?','Yes. Only later copies are removed.'),('Can it ignore capital letters?','Yes. Tick Ignore upper and lower case.'),('Is there a limit?','Lists of tens of thousands of lines work on most devices.'),('Is my list uploaded?','No. It is processed in your browser.')])

C['lorem-ipsum-generator'] = dict(
title='Lorem ipsum generator – placeholder text in paragraphs or HTML',
desc='Generate lorem ipsum dummy text by paragraphs and sentences, as plain text or HTML paragraphs, for mockups and layouts. Free.',
howh='How to generate lorem ipsum',
how=['Choose how many paragraphs and how many sentences in each.','Pick plain text or HTML &lt;p&gt; tags.','Keep <b>Start with "Lorem ipsum dolor sit amet"</b> ticked for the classic opening.','Click <b>Generate</b>, then <b>Copy</b>.'],
abouth='What lorem ipsum is',
about='<p>Lorem ipsum is scrambled Latin based on a text by Cicero from 45 BC. Designers have used it as filler since the 1500s because it has the look of real text, with normal word lengths and punctuation, but does not distract the reader with meaning.</p>',
body='<h2>When to use it, and when not to</h2><p>Placeholder text is useful for testing layouts, fonts and spacing before the real copy is ready. But design with real content as early as you can: real headlines are longer or shorter than expected, and lorem ipsum can hide those problems. Never publish a page with placeholder text left in; search engines treat it as low-quality content.</p><p>To fill a test field with a set number of characters, the <a href="/text-repeater">text repeater</a> can help. To check the length of the text, use the <a href="/word-counter">word counter</a>.</p>',
faq=[('Does lorem ipsum mean anything?','It comes from Cicero\'s "On the Ends of Good and Evil" but is scrambled, so it does not form real sentences.'),('Can I get HTML?','Yes. Choose HTML &lt;p&gt; tags to get paragraphs ready to paste into code.'),('Is it free to use?','Yes. Lorem ipsum is not copyrighted.')])

C['text-to-speech'] = dict(
title='Text to speech – read text aloud online with natural voices',
desc='Paste text and have it read aloud with your device\'s voices, with speed and pitch control. Free, no sign-up and no download.',
howh='How to use text to speech',
how=['Paste or type the text you want to hear.','Pick a voice. The list comes from your device and browser, so it differs between computers and phones.','Set the speed and pitch.','Click <b>Read aloud</b>. Use pause and stop as needed.'],
abouth='Where the voices come from',
about='<p>This tool uses the speech feature built into your browser. Voices labelled with names like "Google" or "Microsoft … Online (Natural)" usually sound the most natural. Some of those online voices send the text to that company to create the audio, while voices installed on your device work offline.</p>',
body='<h2>Who it helps</h2><ul><li>Proofreading: hearing your writing read aloud reveals missing words and clumsy sentences.</li><li>People with dyslexia or low vision, or anyone with tired eyes.</li><li>Language learners checking pronunciation, using an English (US) or English (UK) voice.</li><li>Listening to an article while doing something else.</li></ul><h2>Tips</h2><p>A speed of 0.9 to 1.1 sounds most natural. For long texts, paste a few paragraphs at a time. To read a PDF aloud, first copy its text with <a href="/pdf-to-text">PDF to text</a>.</p>',
faq=[('Can I download the audio as an MP3?','Not at the moment. Browsers do not provide a way to save the speech they create.'),('Why are there different voices on my phone?','Voices come from your operating system and browser, so each device has its own list.'),('Is my text sent anywhere?','Not to CobbleKit. With online voices, your browser\'s provider may process the text to create the speech.')])

C['text-compare'] = dict(
title='Text compare – diff checker to find differences between two texts',
desc='Compare two versions of a text and see added and removed lines highlighted. Useful for contracts, essays and code. Free, private, nothing is uploaded.',
howh='How to compare two texts',
how=['Paste the original in the first box and the changed version in the second.','Tick the options to ignore case or spaces at line ends if those changes do not matter.','Click <b>Compare</b>. Removed lines are marked in red and added lines in green.'],
abouth='What a diff is',
about='<p>A diff is the list of differences between two versions of a text. Programmers use diffs to review code, but they are just as useful for anyone checking what changed in a document.</p>',
body='<h2>Uses</h2><ul><li>Checking what the other side changed in a contract or lease before signing.</li><li>Comparing two drafts of an essay, policy or article.</li><li>Seeing what changed between two versions of a config file or code snippet.</li><li>Spotting differences in two lists.</li></ul><p>The comparison runs in your browser, so confidential documents are not sent anywhere. To compare PDFs, first copy their text with <a href="/pdf-to-text">PDF to text</a>, then paste both here.</p>',
faq=[('Does it compare word by word?','It compares line by line and highlights changed lines. Shorter lines give more precise results.'),('Can I compare Word documents?','Copy the text from each document and paste it into the two boxes.'),('Is my text uploaded?','No. It is compared in your browser.')])

C['reverse-text'] = dict(
title='Reverse text – flip letters, words or lines, or write upside down',
desc='Reverse the letters of text, the order of words or the order of lines, or turn text upside down with special characters. Free and instant.',
howh='How to reverse text',
how=['Type or paste your text.','Choose reverse letters, reverse word order, reverse line order or upside down.','Copy the result.'],
abouth='The options',
about='<ul><li><b>Reverse letters:</b> "hello world" becomes "dlrow olleh".</li><li><b>Reverse word order:</b> "one two three" becomes "three two one".</li><li><b>Reverse line order:</b> the last line becomes the first, useful for lists and logs.</li><li><b>Upside down:</b> uses look-alike Unicode characters to show text flipped.</li></ul>',
body='<h2>Uses</h2><p>Reversed text is mostly for fun: puzzles, games, secret messages and social media posts. Reversing line order is genuinely practical for putting a chronological list, such as a chat export or a log, newest first. Checking whether a word is a palindrome, like "racecar", is another quick use.</p><p>Upside-down and fancy characters are not real letters, so screen readers may not read them. Avoid them for important information. For more styles, try the <a href="/fancy-text-generator">fancy text generator</a>.</p>',
faq=[('Does upside-down text work everywhere?','It works in most apps and social networks, but some characters may show as boxes on older devices.'),('Can I reverse a list?','Yes. Choose Reverse line order.'),('Is my text sent anywhere?','No.')])

C['slug-generator'] = dict(
title='URL slug generator – turn a title into a clean SEO-friendly URL',
desc='Convert a page or post title into a clean URL slug: lower case, hyphens, no accents or symbols, with optional removal of small words and a maximum length.',
howh='How to make a URL slug',
how=['Paste the title, for example "10 Easy Dinner Recipes for Busy Weeknights!".','Choose hyphens or underscores. Google recommends hyphens.','Optionally remove small words and set a maximum length.','Copy the slug, here <code>10-easy-dinner-recipes-busy-weeknights</code>.'],
abouth='What a slug is',
about='<p>The slug is the readable part of a URL that names a page: in <code>example.com/blog/easy-dinner-recipes</code> it is <code>easy-dinner-recipes</code>. A good slug tells people and search engines what the page is about before they click.</p>',
body='<h2>Good slug habits</h2><ul><li>Use lower case and hyphens between words.</li><li>Keep it short: three to five meaningful words is plenty.</li><li>Include the main keyword, but do not stuff it.</li><li>Leave out dates and numbers that may change, so the URL stays valid if you update the page.</li><li>Do not change a slug after publishing unless you set up a redirect from the old URL.</li></ul><p>Accented letters such as é are changed to plain letters, and symbols are removed, so the slug works in every browser and is easy to type.</p>',
faq=[('Hyphens or underscores?','Hyphens. Google treats hyphens as word separators but may not treat underscores the same way.'),('Should I remove words like "the" and "and"?','Usually yes; it keeps slugs short. Keep them if the slug reads badly without them.'),('How long should a slug be?','Under about 60 characters is a good guide.')])

C['remove-extra-spaces'] = dict(
title='Remove extra spaces – clean up double spaces, tabs and blank lines',
desc='Clean messy text: turn double spaces into single, trim spaces at line ends, remove extra blank lines and convert tabs. Free, instant, private.',
howh='How to remove extra spaces',
how=['Paste the messy text.','Choose what to clean: double spaces, spaces at the start and end of lines, extra blank lines, tabs.','Copy the clean text.'],
abouth='Where extra spaces come from',
about='<p>Text copied from PDFs, websites and old documents often carries double spaces after full stops, spaces at the ends of lines, tab characters and runs of blank lines. They are invisible but cause odd gaps, break spreadsheet imports and make data that looks the same fail to match.</p>',
body='<h2>Uses</h2><ul><li>Preparing text for a website or content system.</li><li>Cleaning names and addresses before a mail merge or spreadsheet import.</li><li>Tidying code or data copied from emails.</li><li>Removing the old habit of two spaces after a period.</li></ul><p>For text with line breaks in the middle of sentences, use <a href="/remove-line-breaks">Remove line breaks</a> as well.</p>',
faq=[('Does it remove single spaces between words?','No. Only extra spaces are removed; normal spacing stays.'),('Can it remove non-breaking spaces?','Yes, they are treated as spaces and cleaned the same way.'),('Is my text uploaded?','No.')])

C['add-line-numbers'] = dict(
title='Add line numbers to text – number each line online',
desc='Number every line of a text or list in formats like 1. 1) 1: or [1], start at any number, pad with zeros and skip blank lines. Free.',
howh='How to add line numbers',
how=['Paste your text.','Pick a format such as <b>1.</b> or <b>[1]</b>.','Set the start number, choose whether to pad with zeros, and whether to skip blank lines.','Copy the numbered text.'],
abouth='Uses',
about='<ul><li>Numbering a list of steps, questions or names.</li><li>Referring to specific lines of a poem, script, transcript or contract in a discussion.</li><li>Sharing code with line numbers for review.</li><li>Making numbered lists for plain-text emails.</li></ul>',
body='<h2>Padding with zeros</h2><p>With padding, numbers line up and sort correctly as text: 01, 02 … 10 instead of 1, 2 … 10. This matters when you paste the list into a spreadsheet or file names.</p><p>To sort the list before numbering it, use <a href="/sort-lines">Sort lines</a>.</p>',
faq=[('Can I start from a number other than 1?','Yes. Set Start at.'),('Can blank lines be left unnumbered?','Yes. Tick Skip blank lines.'),('Is my text uploaded?','No.')])

C['fancy-text-generator'] = dict(
title='Fancy text generator – cool fonts for Instagram, TikTok and bios',
desc='Turn text into bold, italic, script, bubble, small caps and other Unicode styles to copy and paste into social bios and posts. Free.',
howh='How to make fancy text',
how=['Type your text in the box.','Scroll through the styles.','Click a style to copy it, then paste it into your bio, post or username.'],
abouth='How it works',
about='<p>These are not real fonts. The text is rebuilt from special Unicode characters that look like styled letters, such as mathematical bold or script letters. Because they are characters, not formatting, they can be pasted where normal fonts cannot be changed, like Instagram bios and TikTok captions.</p>',
body='<h2>Use it carefully</h2><ul><li><b>Accessibility:</b> screen readers may read styled characters letter by letter or skip them. Keep important information, such as your name or contact details, in normal text.</li><li><b>Search:</b> platforms may not find styled words when people search, so do not use them for keywords or hashtags.</li><li><b>Display:</b> some older phones show boxes for rare characters. Check how it looks before posting.</li></ul><p>For upside-down or mirrored text, see <a href="/reverse-text">Reverse text</a>.</p>',
faq=[('Will the font work on Instagram?','Yes. Most styles work in Instagram, TikTok, X and Facebook bios and posts.'),('Why do some letters show as boxes?','The device is missing that character. Try a different style.'),('Is it free?','Yes.')])

C['text-repeater'] = dict(
title='Text repeater – repeat text or emoji many times',
desc='Repeat a word, sentence or emoji any number of times, separated by nothing, spaces, new lines or commas, with optional numbering. Free.',
howh='How to repeat text',
how=['Type the text to repeat.','Enter how many times.','Choose a separator: none, space, new line or comma.','Optionally add a number to each repeat, then copy the result.'],
abouth='Uses',
about='<ul><li>Making test data, such as 100 lines to fill a form or test a layout.</li><li>Creating a long string to test a character limit.</li><li>Building simple numbered lists like "Item 1", "Item 2".</li><li>Fun messages with repeated emoji.</li></ul>',
body='<h2>Tips</h2><p>To test a field limit of, say, 500 characters, repeat a 10-character word 50 times with no separator and check it with the <a href="/word-counter">word counter</a>. For placeholder paragraphs, the <a href="/lorem-ipsum-generator">lorem ipsum generator</a> gives more natural text.</p><p>Please do not use repeated text to spam people; most platforms limit or block it.</p>',
faq=[('Is there a limit?','Very large outputs, such as millions of characters, may slow down your browser.'),('Can I number each repeat?','Yes. Tick Add a number to each repeat.')])

C['random-picker'] = dict(
title='Random name picker – pick a random winner from a list',
desc='Pick one or more random names from a list for giveaways, classroom turns, raffles or team draws. Optionally remove winners and keep a history. Free.',
howh='How to pick a random name',
how=['Enter the names or choices, one per line.','Choose how many to pick.','Tick <b>Remove picked names</b> so the same person cannot win twice.','Click <b>Pick at random</b>. Earlier picks are listed in the history.'],
abouth='Is it fair?',
about='<p>Each pick uses your browser\'s cryptographically secure random number generator, so every name has the same chance. The tool does not remember earlier sessions or favour anyone. For a public giveaway, share your screen or record the draw so participants can see it was fair.</p>',
body='<h2>Uses</h2><ul><li>Choosing a winner for a social media giveaway or raffle.</li><li>Picking which student answers next, or the order of presentations.</li><li>Splitting people into teams by picking several at a time.</li><li>Deciding where to eat or what to watch.</li></ul><p>For random numbers instead of names, use the <a href="/random-number-generator">random number generator</a>. To shuffle a whole list, use <a href="/sort-lines">Sort lines</a> and click Shuffle.</p>',
faq=[('Can the same name be picked twice?','Only if Remove picked names is off.'),('Do duplicate names get more chances?','Yes. A name listed twice is twice as likely to be picked, which is how raffle tickets work.'),('Is my list saved?','Only in your browser, so it is there next time. It is not sent to us.')])

C['extract-emails'] = dict(
title='Extract emails, links and phone numbers from text',
desc='Pull email addresses, URLs, phone numbers, numbers or hashtags out of any text, remove duplicates and copy the list. Free and private.',
howh='How to extract emails or links',
how=['Paste text from a document, web page, spreadsheet or email thread.','Choose what to find: emails, links, phone numbers, all numbers or hashtags.','Tick <b>Remove duplicates</b>.','Copy the list, one item per line.'],
abouth='How matching works',
about='<p>The tool looks for patterns: an email has a name, an @ sign and a domain; a link starts with http, https or www; a phone number is a run of digits with optional spaces, dashes, brackets and a leading +. Unusual formats may be missed, so glance over the result.</p>',
body='<h2>Uses</h2><ul><li>Collecting contact emails from a long email thread or signup export.</li><li>Pulling every link out of a document to check them.</li><li>Getting hashtags from a set of posts.</li></ul><h2>Respect privacy and the law</h2><p>Only email people who have agreed to hear from you. In the US, the CAN-SPAM Act sets rules for commercial email; in the UK and EU, GDPR and PECR generally require consent for marketing emails. Do not use this tool to harvest addresses from websites for spam.</p><p>Your text is processed in your browser and is not sent to CobbleKit.</p>',
faq=[('Does it find emails written as "name at domain dot com"?','No. Only normal email addresses are found.'),('Can I export to a spreadsheet?','Copy the list and paste it into a column in Excel or Google Sheets.'),('Is my text uploaded?','No.')])
