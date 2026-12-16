C = {}
C['pdf-reader'] = dict(
title='PDF reader – open and read PDF files online, no upload',
desc='Open and read any PDF in your browser without installing software or uploading the file. Zoom, fit to width and jump to any page.',
howh='How to read a PDF online',
how=['Drop a PDF onto the box above, or click it to pick a file from your device.','Use the arrows or type a page number to move through the document.','Use <b>−</b> and <b>+</b> to zoom, or <b>Fit width</b> to fill the screen.','Close the tab when you are done. Nothing is kept.'],
abouth='Why use a browser PDF reader',
about='<p>Sometimes you need to read a PDF on a computer that is not yours, on a work machine where you cannot install software, or on a Chromebook. This reader opens the file straight in the page with PDF.js, the open-source engine that Firefox uses for its own PDF viewer.</p><p>The file is read from your device into the browser tab and is never sent to a server, so it is safe for bank statements, contracts, medical letters and payslips.</p>',
body='<h2>What it can and cannot do</h2><ul><li><b>Works with:</b> text PDFs, scanned PDFs, image-heavy brochures and long reports of up to 1,000 pages.</li><li><b>Password-protected PDFs</b> that need a password to open cannot be read here yet.</li><li><b>Forms and annotations</b> are shown but cannot be filled in or edited.</li><li>To copy text out of the file, use <a href="/pdf-to-text">PDF to text</a>. To turn pages into pictures, use <a href="/pdf-to-jpg">PDF to JPG</a>.</li></ul><h2>Reading on a phone</h2><p>On a phone, <b>Fit width</b> is usually the most comfortable setting: the page fills the screen and you scroll down to read. Pinch-zoom also works. If a document has wide white margins, <a href="/crop-pdf">Crop PDF margins</a> makes the text larger on small screens.</p>',
faq=[('Is my PDF uploaded anywhere?','No. The file is opened inside your browser tab. It is not sent to CobbleKit or anyone else, and it is gone when you close the tab.'),('Why is my PDF blank or slow?','Very large scans can take a few seconds per page on older phones. If a page stays blank, the file may be damaged or use a feature PDF.js does not support. Try opening it in another viewer to check.'),('Can I print from here?','Use your browser\'s own print command on the original file, or download the file again from where you got it. This reader is for viewing.'),('Does it work offline?','Once the page has loaded, yes. Opening a file does not need an internet connection.')])

C['pdf-to-excel'] = dict(
title='PDF to Excel – convert PDF tables to XLSX free, no upload',
desc='Convert tables in a PDF, such as bank statements and price lists, into an Excel XLSX file. Preview the result first. Runs in your browser, so the PDF is not uploaded.',
howh='How to convert a PDF to Excel',
how=['Drop the PDF on the box above. It must be a PDF with real text, not a scan.','Choose <b>One sheet per page</b> if each page holds a separate table, or leave it off to put every row on one sheet.','Check the preview. Rows and columns are worked out from where the text sits on the page.','Click <b>Download Excel file</b> and open it in Excel, Google Sheets or Numbers.'],
abouth='How the conversion works',
about='<p>A PDF does not store tables. It stores pieces of text and the exact place each one is drawn. This tool reads those positions, groups text that shares a line into a row, and splits each row into columns where there is a clear gap. Numbers are kept as numbers so you can add them up in Excel.</p>',
body='<h2>Best results</h2><ul><li><b>Bank and card statements:</b> usually convert cleanly, one transaction per row. Check that amounts with a minus sign or "CR" landed in the right column.</li><li><b>Price lists and reports</b> exported from accounting software work well.</li><li><b>Scanned PDFs</b> are pictures of paper, so there is no text to read. You need OCR software first.</li><li><b>Tables with merged cells</b> or text that wraps onto two lines may need a little tidying in Excel.</li></ul><h2>Why it matters that nothing is uploaded</h2><p>Many PDF to Excel sites send your file to their server. That is a real risk for statements that show your account number, balance and spending. Here the file is processed by your own browser, so it never leaves your device. You can check this by turning off Wi-Fi after the page loads: the converter still works.</p><p>Need the opposite? Use <a href="/excel-to-pdf">Excel to PDF</a>. Need only the words? Use <a href="/pdf-to-text">PDF to text</a>.</p>',
faq=[('Can it convert a scanned PDF?','No. A scan is an image of the page with no text inside. Run it through OCR first, then convert the result.'),('Will my formatting be kept?','The text and numbers are kept, row by row. Fonts, colors and borders are not copied, so you can format the sheet the way you like.'),('Is there a size limit?','Files up to 150 MB and 1,000 pages. Very long files may take a minute on older devices.'),('Can I open the file in Google Sheets?','Yes. Upload the downloaded .xlsx file to Google Drive and open it with Google Sheets.'),('Is it really free?','Yes. There is no sign-up, no watermark and no daily limit.')])

C['excel-to-pdf'] = dict(
title='Excel to PDF – convert XLSX, XLS or CSV to PDF online',
desc='Turn an Excel or CSV sheet into a clean, printable PDF table with a header row on every page. Choose Letter, A4 or Legal. Runs in your browser.',
howh='How to convert Excel to PDF',
how=['Drop an .xlsx, .xls or .csv file on the box above.','If the workbook has several sheets, pick the one you want.','Choose portrait or landscape and the paper size. US Letter is standard in the US and Canada, A4 almost everywhere else.','Leave <b>First row is a header</b> on to repeat the column names at the top of each page.','Click <b>Download PDF</b>.'],
abouth='When to use it',
about='<p>A PDF looks the same on every device and cannot be changed by accident, so it is a better way to send a price list, timetable, roster or report to someone who might not have Excel. The tool lays the sheet out as a tidy table and breaks it across pages for you.</p>',
body='<h2>Tips for a good-looking PDF</h2><ul><li>Use <b>landscape</b> for sheets with more than about six columns.</li><li>Delete empty columns and helper columns in Excel before converting.</li><li>Formulas are converted as their results, the same values you see in Excel.</li><li>Long text in a cell wraps inside the cell rather than being cut off.</li></ul><h2>What is not copied</h2><p>Charts, images, cell colors and merged cells are not copied. For a pixel-perfect copy of a designed spreadsheet, use <b>File › Save as PDF</b> in Excel itself. This tool is for when you do not have Excel, or want a clean table quickly.</p><p>Some scripts, such as Arabic or Chinese, may not display correctly because the PDF uses a standard Latin font.</p>',
faq=[('Do I need Microsoft Excel?','No. The file is read by your browser, so it works on any computer, Chromebook or phone.'),('Can I convert a CSV file?','Yes. CSV files work the same way as Excel files.'),('Which paper size should I pick?','US Letter for the United States and Canada, A4 for the UK, Europe and most other countries. Legal is the longer US size.'),('Is my spreadsheet uploaded?','No. It is processed in your browser and never sent to a server.')])

C['merge-pdf'] = dict(
title='Merge PDF – combine PDF files into one, free and private',
desc='Combine several PDF files into one document in the order you choose. No upload, no sign-up and no watermark: the files are joined in your browser.',
howh='How to merge PDF files',
how=['Drop two or more PDF files onto the box, or click it and select them together.','Check the list and drag the files into the order you want. The first file in the list comes first in the new PDF.','Click <b>Merge and download</b>. The combined file is saved to your device.'],
abouth='Common reasons to merge PDFs',
about='<ul><li>Sending one file with a job application: cover letter, résumé and references.</li><li>Putting monthly statements or invoices together for an accountant or tax return.</li><li>Uploading documents to a portal that only accepts a single file, such as a visa, mortgage or rental application.</li><li>Joining the pages of a document that was scanned in several parts.</li></ul>',
body='<h2>Private by design</h2><p>Merging is often done with personal paperwork: IDs, bank statements, pay stubs, medical records. Most online PDF mergers upload those files to a server. CobbleKit joins them with the open-source pdf-lib library running inside your browser, so the files never leave your device.</p><h2>What is kept</h2><p>Every page is copied exactly as it is, with the same quality, text, links and page size. Nothing is re-compressed, so the merged file is about the size of the originals added together. If it is too big to email, run it through <a href="/compress-pdf">Compress PDF</a> afterwards.</p><h2>Related tasks</h2><p>To take pages out of a file instead, use <a href="/split-pdf">Split PDF</a> or <a href="/extract-pdf-pages">Extract PDF pages</a>. To merge photos into a PDF, use <a href="/jpg-to-pdf">JPG to PDF</a>.</p>',
faq=[('How many files can I merge?','There is no fixed number. The total is limited by your device\'s memory; most phones handle dozens of normal documents.'),('Can I merge password-protected PDFs?','Files that need a password to open must be unlocked first. Files that only restrict printing or copying usually merge fine.'),('Will the merged PDF have a watermark?','No. The pages are copied exactly as they are.'),('Does the page size have to match?','No. Each page keeps its own size, so a Letter page and an A4 page can sit in the same file.'),('Can I merge on my phone?','Yes. It works in Chrome, Safari and other modern mobile browsers.')])

C['split-pdf'] = dict(
title='Split PDF – separate PDF pages into new files, free',
desc='Split a PDF into several files by page range, or save every page as its own PDF. Free, no sign-up, and the file never leaves your device.',
howh='How to split a PDF',
how=['Drop the PDF on the box above.','Type the page ranges you want, separated by commas, for example <b>1-3, 4-10, 11-end</b>. Each range becomes a new file.','Or tick <b>Save every page as a separate file</b> to get one PDF per page.','Click <b>Split PDF</b> and save the files.'],
abouth='Writing page ranges',
about='<p>Use a dash for a range and a comma between ranges. The word <b>end</b> always means the last page, so you do not need to know how long the file is.</p><ul><li><b>1-5</b>: pages 1 to 5 in one file</li><li><b>1, 3, 5</b>: three files with one page each</li><li><b>1-10, 11-end</b>: the first ten pages, then the rest</li></ul>',
body='<h2>When splitting helps</h2><p>Upload forms often have a size limit, or ask for just one part of a document, such as the signature page of a contract or a single month from a year of statements. Splitting also makes a long scanned batch, like a stack of receipts, easier to file: one PDF per receipt.</p><h2>Quality is not changed</h2><p>The pages are copied as they are, not re-rendered, so text stays sharp and selectable and images keep their quality.</p><p>If you want a single new file containing only some pages, or the pages in a different order, use <a href="/extract-pdf-pages">Extract PDF pages</a>. To remove a few pages and keep the rest, use <a href="/delete-pdf-pages">Delete PDF pages</a>.</p>',
faq=[('How do I split a PDF into single pages?','Tick "Save every page as a separate file". A 20-page PDF becomes 20 one-page PDFs.'),('Can I split a scanned PDF?','Yes. Scanned pages split the same way as any other pages.'),('Is the original file changed?','No. New files are created and your original stays as it was.'),('Is my PDF uploaded?','No. Splitting happens in your browser.')])

C['rotate-pdf'] = dict(
title='Rotate PDF – turn PDF pages and save, free online',
desc='Rotate all pages or only some pages of a PDF by 90 or 180 degrees and save it the right way up. Lossless and private: nothing is uploaded.',
howh='How to rotate a PDF',
how=['Drop the PDF on the box above.','Choose 90° clockwise, 180° or 90° counter-clockwise.','To turn only some pages, list them, for example <b>2, 5-7</b>. Leave the box empty to rotate every page.','Click <b>Rotate and download</b>.'],
abouth='Why pages come out sideways',
about='<p>Phone scanning apps and office scanners decide which way is up from the camera or the way the paper went in. Landscape tables, receipts and ID cards often end up sideways or upside down. Rotating fixes it permanently, so the file opens the right way for everyone you send it to.</p>',
body='<h2>No loss of quality</h2><p>A PDF page has a rotation setting. This tool changes that setting rather than redrawing the page, so text, images and file size stay exactly the same, and text remains searchable.</p><h2>Mixed documents</h2><p>A report with a few landscape tables can be fixed by rotating just those pages: type their numbers in the pages box. Run the tool again with a different angle if other pages need turning the other way.</p><p>Pages in the wrong order rather than the wrong direction? Use <a href="/extract-pdf-pages">Extract PDF pages</a> to reorder them, or <a href="/reverse-pdf">Reverse PDF pages</a> if the whole file is back to front.</p>',
faq=[('Is the rotation permanent?','Yes. The saved file opens rotated in every PDF reader.'),('Can I rotate just one page?','Yes. Type its page number in the pages box.'),('Which way is clockwise?','Clockwise turns the top of the page to the right. If a page is lying on its left side, rotate it 90° clockwise.'),('Will it make the file bigger?','No. Only a setting changes, so the size stays almost the same.')])

C['delete-pdf-pages'] = dict(
title='Delete PDF pages – remove pages from a PDF online, free',
desc='Remove blank, unwanted or private pages from a PDF and download the rest. Free, no sign-up, and the file is processed in your browser.',
howh='How to delete pages from a PDF',
how=['Drop the PDF on the box above. The page count is shown.','Type the pages to remove, for example <b>1, 4, 9-12</b>.','Click <b>Delete pages and download</b>. The new PDF has every other page in the original order.'],
abouth='Good uses',
about='<ul><li>Removing blank pages that a double-sided scanner added.</li><li>Dropping a fax cover sheet or a terms and conditions appendix before forwarding a document.</li><li>Taking out pages with personal details, such as a page of a bank statement that is not needed for an application.</li></ul>',
body='<h2>Removing private information safely</h2><p>Deleting a whole page removes it from the new file completely, unlike hiding it or <a href="/crop-pdf">cropping</a>, which only covers it up. If only part of a page is private, deleting the page is the safest simple option.</p><p>Remember that the original file still has every page. Send the new file, not the old one.</p><h2>The opposite tool</h2><p>If it is easier to say which pages to keep, use <a href="/extract-pdf-pages">Extract PDF pages</a> instead. To cut a file into several parts, use <a href="/split-pdf">Split PDF</a>.</p>',
faq=[('Can I delete several pages at once?','Yes. Separate them with commas and use a dash for ranges, such as 2, 5, 10-14.'),('Can I undo it?','Your original file is not changed, so you can start again from it at any time.'),('Does deleting pages reduce the file size?','Usually, yes, especially when the deleted pages contain images.'),('Is it safe for confidential files?','Yes. The PDF is processed in your browser and is never uploaded.')])

C['extract-pdf-pages'] = dict(
title='Extract PDF pages – save selected pages as a new PDF',
desc='Pick the pages you want from a PDF and save them as a new file, in any order. Also reorders pages. Free and private, nothing is uploaded.',
howh='How to extract pages from a PDF',
how=['Drop the PDF on the box above.','Type the pages to keep, in the order you want them, for example <b>3, 1-2, 8</b>.','Click <b>Extract and download</b>. The new file contains only those pages, in that order.'],
abouth='Extract or reorder',
about='<p>Because the new file follows the order you type, this tool also reorders pages. Typing <b>2, 1, 3-end</b> swaps the first two pages and keeps the rest. A page can even appear twice: <b>1, 1, 2</b> duplicates page 1.</p>',
body='<h2>Typical uses</h2><ul><li>Saving the one signed page of a long contract.</li><li>Pulling a chapter out of an e-book or manual to read on a phone.</li><li>Sending only the pages a landlord, lender or school asked for.</li><li>Fixing a scan where pages came out in the wrong order.</li></ul><h2>Page quality</h2><p>Pages are copied, not redrawn, so the text stays selectable and images keep their original resolution.</p><p>To remove a few pages and keep everything else, <a href="/delete-pdf-pages">Delete PDF pages</a> is quicker. To make several files at once, use <a href="/split-pdf">Split PDF</a>.</p>',
faq=[('Can I change the order of pages?','Yes. Type the page numbers in the new order you want.'),('What does "end" mean?','It means the last page, so 5-end keeps page 5 to the end of the file.'),('Are links and bookmarks kept?','Page content and links are kept. The outline (bookmarks) of the original file is not copied.'),('Is my file uploaded?','No. Everything happens inside your browser.')])

C['add-page-numbers'] = dict(
title='Add page numbers to PDF – free, choose position and style',
desc='Number the pages of a PDF at the top or bottom, left, center or right, as "1", "Page 1" or "Page 1 of 10". Free and private, nothing is uploaded.',
howh='How to add page numbers to a PDF',
how=['Drop the PDF on the box above.','Choose where the number goes, for example bottom center.','Pick a style: <b>1</b>, <b>Page 1</b> or <b>Page 1 of 10</b>.','Set the starting number and text size if needed.','Click <b>Add numbers and download</b>.'],
abouth='Skipping a title page',
about='<p>Reports and theses usually do not number the cover. Set <b>Start at number</b> to 0 and the cover gets number 0, which is not shown, so the second page starts at 1. To continue numbering from a previous file, start at the next number, for example 25.</p>',
body='<h2>Where to put page numbers</h2><ul><li><b>Bottom center</b> is the most common choice for reports, essays and books.</li><li><b>Bottom right</b> is easy to find when flipping through printed pages.</li><li><b>Top right</b> is often required in academic styles such as APA.</li></ul><p>If your document already has text at the edge, increase the margin in your original file or choose the opposite corner.</p><h2>Court, legal and business documents</h2><p>Many courts, tenders and grant bodies require every page of a submission to be numbered as "Page X of Y" so that missing pages are easy to spot. Merge the files first with <a href="/merge-pdf">Merge PDF</a>, then number the whole set in one go.</p>',
faq=[('Can I start numbering from a page other than 1?','Yes. Change Start at number. Use 0 to leave the first page unnumbered.'),('What font is used?','A plain Helvetica-style font that is readable when printed. You can set the size.'),('Will it cover my text?','The number is placed in the page margin. If your pages have no margin, choose a corner where there is space.'),('Is the PDF uploaded?','No. The numbers are added in your browser.')])

C['watermark-pdf'] = dict(
title='Watermark PDF – add DRAFT or CONFIDENTIAL text to every page',
desc='Stamp a text watermark such as DRAFT, CONFIDENTIAL, COPY or your name across every page of a PDF. Set size, opacity and color. No upload needed.',
howh='How to watermark a PDF',
how=['Drop the PDF on the box above.','Type the watermark text, for example DRAFT, CONFIDENTIAL or SAMPLE.','Choose the text size, opacity and color.','Click <b>Add watermark and download</b>.'],
abouth='Choosing a good watermark',
about='<p>An opacity of 15% to 25% is visible without making the page hard to read. Large diagonal text across the middle of the page is harder to crop out than a small mark in a corner. Gray works on most documents; red draws more attention for DRAFT copies.</p>',
body='<h2>What watermarks are for</h2><ul><li>Marking drafts so nobody mistakes them for a final version.</li><li>Labelling documents as CONFIDENTIAL or INTERNAL before sharing.</li><li>Adding "COPY – for rental application only" to an ID or bank statement, which makes it less useful if it is misused.</li><li>Marking sample pages of an e-book, template or design.</li></ul><h2>Limits</h2><p>A text watermark is drawn on top of the page. Someone with PDF editing software could remove it, so it is a deterrent, not real protection. For images rather than PDFs, use <a href="/watermark-image">Add text to image</a>.</p>',
faq=[('Can I watermark only some pages?','The watermark is added to every page. To mark only some, split the file first, watermark the part you need and merge them again.'),('Can I use my logo as a watermark?','Not yet. Only text watermarks are supported.'),('Does it reduce quality?','No. The pages are not re-rendered; text is added on top.'),('Is my document uploaded?','No. The watermark is added in your browser.')])

C['jpg-to-pdf'] = dict(
title='JPG to PDF – convert images and photos to one PDF, free',
desc='Turn JPG, PNG or WebP photos into a single PDF on Letter, A4 or image-sized pages. Ideal for receipts, IDs and notes. Free, no upload.',
howh='How to convert JPG to PDF',
how=['Drop one or more images on the box above, or select them from your phone\'s gallery.','Drag them into the order you want.','Choose the page size: US Letter, A4 or the same size as each image.','Choose orientation and margin, then click <b>Create PDF</b>.'],
abouth='Great for paperwork',
about='<p>Forms often ask for a single PDF, but phones take photos. Turn photos of receipts, an ID card, a signed form or handwritten notes into one tidy PDF that is easy to email or upload. Images are placed one per page and scaled to fit without stretching.</p>',
body='<h2>Choosing a page size</h2><ul><li><b>US Letter</b> (8.5 × 11 in) is standard in the US and Canada.</li><li><b>A4</b> is standard in the UK, Europe and most other countries.</li><li><b>Same as image</b> makes each page exactly the size of its photo, with no white border. Good for screenshots and artwork.</li></ul><h2>Keeping the file small</h2><p>Modern phone photos can be 3 to 5 MB each. If the PDF is too large to email, shrink the photos first with <a href="/image-compressor">Image compressor</a>, or compress the finished PDF with <a href="/compress-pdf">Compress PDF</a>.</p><p>PNG images with transparent areas get a white background. HEIC photos from iPhones need to be converted first; most iPhones can share photos as JPG automatically.</p>',
faq=[('Can I combine many photos into one PDF?','Yes. Select them all at once; each becomes one page.'),('Does it work on iPhone and Android?','Yes. Tap the box and choose photos from your gallery.'),('Are my photos uploaded?','No. The PDF is created in your browser.'),('Can I convert PNG or WebP as well?','Yes. JPG, PNG and WebP all work.')])

C['pdf-to-jpg'] = dict(
title='PDF to JPG – convert PDF pages to images, free online',
desc='Save every page of a PDF as a JPG or PNG image in normal, high or very high quality. Free, no sign-up, and the PDF is not uploaded.',
howh='How to convert a PDF to JPG',
how=['Drop the PDF on the box above.','Choose JPG for smaller files or PNG for sharp text and diagrams.','Pick a quality. High suits most documents.','Click <b>Convert to images</b>, then download the pages you need or all of them.'],
abouth='JPG or PNG?',
about='<p><b>JPG</b> gives much smaller files and is best for photos and scanned pages. <b>PNG</b> keeps text and line drawings perfectly crisp but files are larger. If you will zoom into small print or reuse a diagram, choose PNG at very high quality.</p>',
body='<h2>Why turn a PDF into images</h2><ul><li>Posting a page to social media or a chat app that does not show PDFs.</li><li>Putting a page into a slide deck, a website or a Word document.</li><li>Showing a flyer or menu as a picture in an email.</li><li>Uploading to a form that only accepts images.</li></ul><h2>Quality settings explained</h2><p>Normal renders pages at screen resolution, enough to read on a phone. High is about twice that, good for printing small documents. Very high is sharp enough to zoom into fine print but creates large files, so use it for one or two pages rather than a whole book.</p><p>To go the other way, use <a href="/jpg-to-pdf">JPG to PDF</a>.</p>',
faq=[('Can I convert just one page?','Convert the file and download only the page you need, or extract it first with Extract PDF pages.'),('Why is the text blurry?','Choose High or Very high quality, or PNG, for sharper text.'),('Is there a page limit?','Up to 1,000 pages, but converting long files at high quality uses a lot of memory on phones.'),('Is the PDF uploaded?','No. The pages are drawn in your browser.')])

C['pdf-to-text'] = dict(
title='PDF to text – extract and copy text from a PDF online',
desc='Pull all the text out of a PDF so you can copy it, search it or save it as a .txt file. Works with computer-made PDFs. Private: nothing is uploaded.',
howh='How to get the text out of a PDF',
how=['Drop the PDF on the box above.','Tick <b>Add a line between pages</b> to see where each page ends.','Click <b>Get the text</b>.','Use <b>Copy</b> to paste it elsewhere, or <b>Download .txt</b> to save it.'],
abouth='Which PDFs work',
about='<p>PDFs created by software, such as Word exports, e-books, reports and statements, contain real text that can be extracted. Scanned documents and photos saved as PDF are only images of text. They come out empty unless they were run through OCR when they were scanned.</p>',
body='<h2>Why extract text</h2><ul><li>Copying a long passage when the PDF blocks selection or selection breaks lines oddly.</li><li>Pasting content into a document, an email or a translation tool.</li><li>Counting words in a PDF: paste the text into the <a href="/word-counter">word counter</a>.</li><li>Comparing two versions of a contract with the <a href="/text-compare">text compare</a> tool.</li></ul><h2>About layout</h2><p>Text is returned in reading order, line by line. Columns, tables and footnotes may be joined into plain lines. For tables, <a href="/pdf-to-excel">PDF to Excel</a> keeps rows and columns apart. Use <a href="/remove-line-breaks">Remove line breaks</a> to rejoin paragraphs that were split at the end of each line.</p>',
faq=[('Why is the result empty?','The PDF is probably a scan, so it holds images instead of text. It needs OCR software.'),('Can I extract text from a password-protected PDF?','If the file needs a password to open, it must be unlocked first.'),('Does it keep bold and headings?','No. The output is plain text.'),('Is my file uploaded?','No. The text is read in your browser.')])

C['compress-pdf'] = dict(
title='Compress PDF – reduce PDF file size online, free',
desc='Make a scanned or photo-heavy PDF small enough to email or upload, with light, medium or strong compression. Free, and the file stays on your device.',
howh='How to compress a PDF',
how=['Drop the PDF on the box above. The current size is shown.','Choose Light for the best quality, Medium for a balance or Strong for the smallest file.','Click compress and compare the new size with the original.','If the file is still too large, try the next stronger level.'],
abouth='How this compressor works',
about='<p>Each page is redrawn as a compressed image and put into a new PDF. This shrinks scans and image-heavy files a lot, often by 50% to 90%. The trade-off is that text becomes part of the picture, so it can no longer be selected or searched. Keep your original if you need the text.</p>',
body='<h2>Which PDFs shrink the most</h2><ul><li><b>Scans and phone photos saved as PDF:</b> big savings, usually with no visible loss at Medium.</li><li><b>Brochures and slides with photos:</b> good savings.</li><li><b>Text-only PDFs from Word:</b> are usually small already and may even get bigger, because text is stored very efficiently. Use the original instead.</li></ul><h2>Common size limits</h2><p>Many email services cap attachments at about 20 to 25 MB, and online forms for jobs, visas and universities often limit uploads to 2, 5 or 10 MB. Start with Medium; use Strong only if you still need a smaller file, and zoom in to check that small print is readable.</p><p>To shrink individual photos before you make a PDF, use <a href="/image-compressor">Image compressor</a>. To drop pages you do not need, use <a href="/delete-pdf-pages">Delete PDF pages</a> first.</p>',
faq=[('Will I still be able to select the text?','No. Pages are saved as images. Keep your original if you need selectable or searchable text.'),('Why did my PDF get bigger?','Text-only PDFs are already compact. Turning them into images can make them larger. Use the original or remove unneeded pages instead.'),('Which level should I choose?','Medium suits most documents. Use Light for photos you want to keep sharp and Strong only to meet a strict size limit.'),('Is my PDF uploaded to a server?','No. Compression happens in your browser.')])

C['pdf-metadata-editor'] = dict(
title='Edit PDF metadata – change PDF title, author and keywords',
desc='View, edit or remove a PDF\'s title, author, subject, keywords, creator and producer. Clean metadata before you share a file. Free, no upload.',
howh='How to edit PDF metadata',
how=['Drop the PDF on the box above. Its current title, author and other fields are shown.','Change any field, or click <b>Clear all fields</b> to remove them.','Click <b>Save and download</b>.'],
abouth='What metadata is',
about='<p>Every PDF can carry hidden document properties: a title, the author\'s name, a subject, keywords and the software that made it. PDF readers show the title in the window or tab, and search engines use it when a PDF is published online.</p>',
body='<h2>Why change it</h2><ul><li><b>A proper title:</b> many PDFs show a meaningless title such as "Microsoft Word - final_v3.docx". Replace it with the real document name.</li><li><b>Privacy:</b> the author field often holds your full name or a company user name. Clear it before sending a file to people outside your organisation.</li><li><b>Search:</b> a descriptive title and subject help a PDF on your website appear for the right searches.</li></ul><h2>What is not changed</h2><p>Only the document properties change. The pages, text and images are copied as they are. Some files also keep an XMP metadata block, which a few programs may still read.</p>',
faq=[('Where can I see a PDF\'s metadata?','In most readers, open File › Properties or Document properties. This tool shows the same fields.'),('Can I remove the author name?','Yes. Clear the Author field, or use Clear all fields, and save.'),('Does editing metadata change the content?','No. The pages stay exactly the same.'),('Is the file uploaded?','No. It is edited in your browser.')])

C['reverse-pdf'] = dict(
title='Reverse PDF pages – put a PDF in the opposite order',
desc='Flip the page order of a PDF so the last page becomes the first. Fixes back-to-front scans in one click. Free and private.',
howh='How to reverse the pages of a PDF',
how=['Drop the PDF on the box above.','Click <b>Reverse and download</b>.','Open the new file: the last page is now first.'],
abouth='Why scans come out backwards',
about='<p>Many document feeders scan a stack from the top sheet down, but if the stack was placed face up the last page is scanned first. The whole PDF then reads back to front. Reversing fixes it in one step, without changing page quality.</p>',
body='<h2>Fixing double-sided scans</h2><p>A common trick for scanning double-sided pages on a single-sided scanner is to scan all the fronts, flip the stack and scan all the backs. The backs then come out in reverse order. Reverse that second file here, then use <a href="/extract-pdf-pages">Extract PDF pages</a> after merging to interleave the pages, for example 1, 11, 2, 12 and so on.</p><h2>Other uses</h2><p>Reversing is also handy for printing booklets in a particular order, or for reading a chat export or log file with the newest entries first.</p>',
faq=[('Is quality affected?','No. Pages are copied as they are, only the order changes.'),('Can I reverse only some pages?','Use Extract PDF pages and type the pages in the order you want, such as 10-1.'),('Is my PDF uploaded?','No. It is processed in your browser.')])

C['crop-pdf'] = dict(
title='Crop PDF margins – trim white edges from PDF pages',
desc='Trim the white margins from every page of a PDF so text is bigger on phones, tablets and e-readers. Set each edge in millimetres. Free, no upload.',
howh='How to crop a PDF',
how=['Drop the PDF on the box above.','Enter how many millimetres to trim from the top, bottom, left and right. 10 mm is about 0.4 inch.','Click <b>Crop and download</b> and check the result. Trim a little less if text is cut off.'],
abouth='Why crop margins',
about='<p>Books and papers are designed with wide margins for printing. On a phone or e-reader those margins waste space and make the text tiny. Trimming them makes the readable part fill the screen.</p>',
body='<h2>Important: cropping hides, it does not delete</h2><p>Cropping sets a smaller visible area for each page. The content outside it is hidden but still inside the file, and anyone with a PDF editor could reveal it. Do not use cropping to remove signatures, account numbers or other private details. Use <a href="/delete-pdf-pages">Delete PDF pages</a> to remove whole pages instead.</p><h2>Handy measurements</h2><ul><li>US Letter is 216 × 279 mm; A4 is 210 × 297 mm.</li><li>Typical book margins are 15 to 25 mm.</li><li>1 inch = 25.4 mm.</li></ul>',
faq=[('Does cropping make the file smaller?','No. The hidden areas are still stored in the file.'),('Can I crop different pages differently?','The same margins are trimmed from every page. Split the file first if parts need different settings.'),('Can I undo cropping?','Your original file is unchanged, so you can always start again from it.'),('Is my PDF uploaded?','No. It is cropped in your browser.')])

C['grayscale-pdf'] = dict(
title='PDF to black and white – convert a color PDF to grayscale',
desc='Convert a color PDF to grayscale to save ink and toner or meet a black-and-white submission rule. Normal or high quality. Free and private.',
howh='How to convert a PDF to black and white',
how=['Drop the PDF on the box above.','Choose Normal quality for on-screen use or High for printing.','Click <b>Convert and download</b>.'],
abouth='Why print in grayscale',
about='<p>Color ink and toner cost several times more than black. Converting a document to grayscale before printing stops a printer from mixing colors to make dark grays, and some offices, courts and exam boards require black-and-white submissions.</p>',
body='<h2>How it works</h2><p>Every page is drawn in your browser, turned to shades of gray and saved into a new PDF as an image. Because pages become images, text in the new file cannot be selected or searched. Keep the original for editing.</p><h2>Tips</h2><ul><li>Choose High quality if the document has small print, charts or fine lines.</li><li>Colored highlights become light gray boxes, which usually stay readable.</li><li>For a single photo rather than a PDF, use <a href="/image-filters">Black and white photo</a>.</li></ul>',
faq=[('Will text still be selectable?','No. Pages are saved as images. Keep your original if you need to copy text.'),('Does it make the file smaller?','Sometimes. Scans often shrink; text-only PDFs may grow because pages become images.'),('Is my PDF uploaded?','No. It is converted in your browser.')])
