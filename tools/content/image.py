C = {}
C['image-compressor'] = dict(
title='Image compressor – reduce JPG, PNG and WebP file size online',
desc='Shrink photos and images to a smaller file size with a quality slider, optional resizing and WebP output. Free, no upload: images are compressed in your browser.',
howh='How to compress an image',
how=['Drop a JPG, PNG or WebP image on the box above.','Move the quality slider. 70% to 80% is usually impossible to tell apart from the original.','Choose JPG for the widest support or WebP for the smallest file.','Optionally set a maximum width, such as 1600 px, to shrink very large photos further.','Check the new size and download.'],
abouth='Why compress images',
about='<p>Photos from modern phones are often 3 to 8 MB. That is far more detail than a website, email or upload form needs. Large images make pages slow, fill up inboxes and get rejected by forms with a size limit. Compressing keeps the picture looking the same while cutting the file size by 60% to 90%.</p>',
body='<h2>Getting the smallest file that still looks good</h2><ul><li><b>Resize first.</b> Most screens show images at no more than 1,200 to 2,000 pixels wide. Setting a maximum width saves more than lowering quality.</li><li><b>Quality 70–80%</b> suits photos. Below about 60% you may see blocky areas in skies and smooth backgrounds.</li><li><b>WebP</b> files are usually 25% to 35% smaller than JPG at the same quality and work in all current browsers. Use JPG if the file is going to older software or a form that only accepts JPG.</li><li><b>Screenshots and logos</b> with flat colors and text often look better saved as PNG with the <a href="/image-resizer">image resizer</a> or <a href="/image-converter">converter</a>.</li></ul><h2>For websites</h2><p>Smaller images load faster, which helps visitors on mobile data and is one of the things Google measures in its Core Web Vitals. A common target is under 200 KB for a large photo and under 100 KB for content images.</p><p>Your photos are compressed on your own device, so personal pictures are never uploaded. Compressing also removes camera data such as GPS location; see <a href="/remove-exif">Remove photo location</a> for details.</p>',
faq=[('How much smaller will my image be?','Typical phone photos shrink by 70% to 90% at 75% quality with a 1600 px maximum width. Images that are already compressed shrink less.'),('Does compression reduce quality?','A little, but at 70% to 85% the difference is very hard to see. Compare the preview before you download.'),('Can I compress a PNG?','Yes. Save it as JPG or WebP for a much smaller file. Transparent areas become white in JPG.'),('Can I compress many images at once?','One image at a time at the moment.'),('Are my photos uploaded?','No. Compression happens in your browser.')])

C['image-resizer'] = dict(
title='Image resizer – change image width and height in pixels online',
desc='Resize a photo to exact pixel dimensions or by percentage, keep the aspect ratio, and save as PNG, JPG or WebP. Free and private: nothing is uploaded.',
howh='How to resize an image',
how=['Drop an image on the box above. Its current size is shown.','Type a new width or height in pixels, or click 25%, 50%, 75% or 200%.','Keep <b>Keep the same shape</b> ticked so the picture is not stretched.','Choose PNG, JPG or WebP and click <b>Resize and download</b>.'],
abouth='Pixels and aspect ratio',
about='<p>A digital image is a grid of pixels. Width × height, such as 4032 × 3024, tells you how many. The <b>aspect ratio</b> is the shape of that grid. When it is locked, changing the width updates the height automatically, so faces and circles do not get squashed.</p>',
body='<h2>Common sizes</h2><ul><li><b>Website hero image:</b> 1920 px wide.</li><li><b>Blog or article image:</b> 1200 px wide.</li><li><b>Email newsletter:</b> 600 px wide.</li><li><b>Instagram post:</b> 1080 × 1080 (square) or 1080 × 1350 (portrait).</li><li><b>YouTube thumbnail:</b> 1280 × 720.</li><li><b>Profile picture:</b> 400 × 400 or larger; use <a href="/circle-crop">Circle crop</a> for a round one.</li></ul><h2>Making images bigger</h2><p>Enlarging cannot add detail that was not captured. Doubling a small image will make it look soft. It is fine for small increases, or for pixel art if you save as PNG.</p><p>Need a different shape, not just a different size? Use <a href="/crop-image">Crop image</a> first. Need a smaller file rather than fewer pixels? Use the <a href="/image-compressor">image compressor</a>.</p>',
faq=[('How do I resize without stretching?','Keep "Keep the same shape" ticked and change only the width or the height.'),('Which format should I choose?','JPG or WebP for photos, PNG for screenshots, logos and images with transparency.'),('Can I resize to an exact file size, like 100 KB?','Resize to a smaller width, then use the image compressor and adjust quality until the size fits.'),('Is my image uploaded?','No. It is resized in your browser.')])

C['image-converter'] = dict(
title='Image converter – convert PNG, JPG and WebP online, free',
desc='Convert images between JPG, PNG and WebP, choose quality and a background color for transparent areas. Free, no sign-up, nothing is uploaded.',
howh='How to convert an image',
how=['Drop an image on the box above. JPG, PNG, WebP, GIF, BMP and SVG files can be opened.','Pick the format to convert to.','For JPG or WebP, set the quality. 85% to 92% keeps photos looking sharp.','For JPG, choose the color that replaces transparent areas.','Click <b>Convert and download</b>.'],
abouth='Which format to use',
about='<ul><li><b>JPG:</b> photos. Small files, works everywhere, no transparency.</li><li><b>PNG:</b> screenshots, logos, diagrams and anything with transparency or sharp text. Larger files, no quality loss.</li><li><b>WebP:</b> modern format for websites. Smaller than JPG and supports transparency. Some older programs cannot open it.</li></ul>',
body='<h2>Common conversions</h2><ul><li><b>WebP to JPG:</b> many images saved from websites are WebP. Convert to JPG to open them in older apps or upload them to forms that reject WebP.</li><li><b>PNG to JPG:</b> makes large screenshots and graphics much smaller for email.</li><li><b>JPG to PNG:</b> useful when software requires PNG. It will not improve quality, and the file will be bigger.</li><li><b>JPG or PNG to WebP:</b> speeds up a website.</li></ul><h2>Transparency</h2><p>JPG cannot store transparent pixels. When you convert a PNG logo with a transparent background to JPG, transparent areas are filled with the background color you pick, usually white. Keep it as PNG or WebP if you need the transparency.</p><p>For SVG vector files, <a href="/svg-to-png">SVG to PNG</a> lets you choose the output size.</p>',
faq=[('How do I convert WebP to JPG?','Drop the WebP file, choose JPG and download.'),('Can I convert HEIC photos from an iPhone?','Not in most browsers. On iPhone, go to Settings › Camera › Formats and choose Most Compatible, or share the photo, which usually converts it to JPG.'),('Does converting reduce quality?','Converting to JPG or WebP compresses the image slightly. PNG keeps every pixel as it is.'),('Is my image uploaded?','No. It is converted in your browser.')])

C['rotate-image'] = dict(
title='Rotate image – rotate and flip photos online, free',
desc='Rotate a photo 90 degrees left or right, or flip it horizontally or vertically, and download it the right way round. Free, private, no upload.',
howh='How to rotate or flip an image',
how=['Drop a photo on the box above.','Click <b>Rotate left</b> or <b>Rotate right</b> to turn it 90°. Click again for 180°.','Click <b>Flip horizontal</b> to mirror it, or <b>Flip vertical</b> to turn it upside down as a reflection.','Use <b>Reset</b> to start again, then <b>Download</b>.'],
abouth='Why photos appear sideways',
about='<p>Phones save photos in one direction and add a hidden "orientation" note that tells viewers which way to show them. Some websites and programs ignore the note, so the photo appears sideways. Rotating here saves the pixels the right way round, so it displays correctly everywhere.</p>',
body='<h2>When to flip a photo</h2><ul><li><b>Selfies:</b> many front cameras save a mirror image, so text on a shirt or sign reads backwards. Flip horizontally to fix it.</li><li><b>Design and layouts:</b> flip a picture so the subject faces into the page rather than out of it.</li><li><b>Scans:</b> flip vertical fixes a document scanned upside down and mirrored.</li></ul><p>Flipping a photo that contains text makes the text read backwards, so check before you post it.</p><p>To straighten a PDF instead of an image, use <a href="/rotate-pdf">Rotate PDF</a>. To trim the edges after rotating, use <a href="/crop-image">Crop image</a>.</p>',
faq=[('Does rotating lose quality?','JPG photos are saved again at high quality, so any change is very hard to see. PNG images keep every pixel.'),('Can I rotate by any angle, like 15 degrees?','Not yet. Only 90° steps and flips are supported.'),('Is my photo uploaded?','No. It is rotated in your browser.')])

C['image-filters'] = dict(
title='Black and white photo converter and image filters online',
desc='Turn a photo black and white, sepia or inverted, or adjust blur, brightness, contrast and saturation, with a strength slider. Free, no upload.',
howh='How to apply a filter',
how=['Drop a photo on the box above.','Choose an effect: black and white, sepia, invert, blur, brightness, contrast or color boost.','Move the strength slider until it looks right.','Click <b>Download</b> to save the edited photo.'],
abouth='The effects',
about='<ul><li><b>Black and white:</b> removes color. Good for portraits, documents and a classic look.</li><li><b>Sepia:</b> warm brown tones like an old print.</li><li><b>Invert:</b> swaps light and dark, like a film negative.</li><li><b>Blur:</b> softens the whole picture, for backgrounds behind text.</li><li><b>Brightness, contrast, color boost:</b> quick fixes for dull or dark photos.</li></ul>',
body='<h2>Tips for good black and white photos</h2><p>Pictures with strong light and shadow, texture and clear shapes work best. If a converted photo looks flat and gray, apply it, download, then load the result again and raise the contrast a little.</p><h2>Practical uses</h2><ul><li>Making a scanned document cleaner and cheaper to print.</li><li>Creating a matching set of team or speaker photos.</li><li>Blurring a busy background so overlaid text is easy to read.</li><li>Lightening a dark photo taken indoors.</li></ul><p>For PDFs, <a href="/grayscale-pdf">PDF to black and white</a> converts every page at once.</p>',
faq=[('Can I combine two effects?','Download the first result, then open it again and apply a second effect.'),('Will it reduce quality?','The image is saved again at high quality. Strong blur is meant to remove detail.'),('Are my photos uploaded?','No. The filters run in your browser.')])

C['image-to-base64'] = dict(
title='Image to Base64 – convert an image to a data URL online',
desc='Convert a PNG, JPG, SVG or WebP image to a Base64 data URL, plain Base64, an HTML img tag or a CSS background. Free, runs in your browser.',
howh='How to convert an image to Base64',
how=['Drop an image on the box above.','Choose the output: a full data URL, Base64 only, an HTML &lt;img&gt; tag or a CSS background rule.','Click <b>Copy</b> and paste it into your code.'],
abouth='What a data URL is',
about='<p>A data URL puts the image itself inside your HTML, CSS or JSON as text, in the form <code>data:image/png;base64,iVBORw0…</code>. The browser does not need to download a separate file, which is handy for tiny icons, email templates and single-file demos.</p>',
body='<h2>When to use it, and when not to</h2><ul><li><b>Good for:</b> small icons and logos under a few kilobytes, HTML emails where external images are blocked, and embedding images in JSON or a single HTML file.</li><li><b>Not good for:</b> photos and large images. Base64 is about 33% larger than the original file and cannot be cached separately, so it makes pages slower.</li></ul><p>Compress large images first with the <a href="/image-compressor">image compressor</a>. To encode or decode text rather than images, use <a href="/base64-encode-decode">Base64 encode and decode</a>.</p>',
faq=[('Why is the Base64 string so long?','Base64 uses 4 characters for every 3 bytes, so the text is about a third bigger than the file.'),('Can I convert Base64 back to an image?','Paste a full data URL into your browser\'s address bar to view it, then save the image.'),('Is my image uploaded?','No. It is encoded in your browser.')])

C['crop-image'] = dict(
title='Crop image – crop photos online to any size or ratio',
desc='Crop a photo freely or to square, 16:9, 4:3, 4:5 or passport size by dragging on the picture or typing exact pixels. Free, private, no upload.',
howh='How to crop an image',
how=['Drop a photo on the box above.','Pick a shape, or Free for any shape.','Drag on the picture to draw the area to keep, or type the left, top, width and height in pixels.','Click <b>Crop and download</b>.'],
abouth='Which shape to pick',
about='<ul><li><b>Square 1:1:</b> profile pictures and Instagram grid posts.</li><li><b>16:9:</b> YouTube thumbnails, presentations and desktop wallpapers.</li><li><b>4:3:</b> classic photo prints and tablets.</li><li><b>4:5:</b> Instagram portrait posts, which take up more of the feed.</li><li><b>35 × 45 mm:</b> the passport photo shape used in the UK, Europe and many other countries.</li></ul>',
body='<h2>Passport and ID photos</h2><p>The 35 × 45 mm shape helps you trim a photo for an application, but each country has strict rules on head size, background and lighting. US passport photos use a different size, 2 × 2 inches (square). Always check the official requirements before you submit, and prefer a photo service if the rules are strict.</p><h2>Cropping for better photos</h2><p>Cropping is the quickest way to improve a picture: remove clutter at the edges and place the subject a third of the way across rather than dead center. Then use the <a href="/image-resizer">image resizer</a> if you need exact pixel dimensions.</p>',
faq=[('Can I crop to exact pixels?','Yes. Type the left, top, width and height values.'),('How do I make a round profile picture?','Use Circle crop, which saves a round PNG with a transparent background.'),('Is my photo uploaded?','No. It is cropped in your browser.')])

C['watermark-image'] = dict(
title='Add text to image – watermark photos online, free',
desc='Add a caption, copyright notice or repeated watermark to a photo. Choose position, size, color, opacity and a shadow for readability. No upload.',
howh='How to add text or a watermark',
how=['Drop a photo on the box above.','Type your text, for example © Jane Smith Photography or a caption.','Choose a corner, the center, or <b>Repeat across image</b> for a tiled watermark.','Adjust size, color and opacity. Turn on the shadow so the text is readable on any background.','Click <b>Download</b>.'],
abouth='Protecting your photos',
about='<p>A visible watermark tells people who took a photo and makes it less attractive to copy. A small corner mark is easy to crop out; a repeated, semi-transparent watermark across the image is much harder to remove, which is why stock photo sites use it on previews.</p>',
body='<h2>Good settings</h2><ul><li><b>Portfolio and social media:</b> small text in a corner at 60% to 80% opacity.</li><li><b>Previews for clients:</b> repeated text at 20% to 35% opacity.</li><li><b>ID documents you have to send:</b> add "Copy for [purpose] only, [date]" across the document. If it leaks, it is less useful for fraud.</li></ul><h2>Captions and memes</h2><p>The same tool adds simple captions: put the text at the top or bottom, make it large, choose white with the shadow on.</p><p>For PDF files, use <a href="/watermark-pdf">Watermark PDF</a>.</p>',
faq=[('Can I add a logo instead of text?','Not yet. Only text watermarks are supported.'),('Can the watermark be removed?','Anyone with photo editing skills can remove a small corner mark. A repeated watermark across the picture is much harder to remove.'),('Is my photo uploaded?','No. The text is added in your browser.')])

C['image-color-picker'] = dict(
title='Color picker from image – get HEX and RGB codes from a photo',
desc='Click anywhere on an image to get the exact HEX and RGB color code, with a zoomed view, plus the main colors of the picture. Free, no upload.',
howh='How to pick a color from an image',
how=['Drop an image or screenshot on the box above.','Click the spot whose color you want. The magnifier helps you hit the exact pixel.','Click <b>Copy HEX</b> or <b>Copy RGB</b>.','Scroll down to see the main colors of the whole image.'],
abouth='HEX and RGB',
about='<p>Screens mix red, green and blue light. <b>RGB</b> gives each as a number from 0 to 255, such as rgb(109, 61, 245). <b>HEX</b> writes the same three numbers in base 16, such as #6D3DF5, and is the form most design tools and websites use.</p>',
body='<h2>What it is useful for</h2><ul><li>Matching a brand color from a logo or website screenshot.</li><li>Building a color palette for slides or a website from a photo you like.</li><li>Finding the exact paint or thread color to ask for, as a starting point.</li></ul><h2>Tips</h2><p>JPG photos have tiny variations between neighboring pixels, so click in a flat area of the color. Colors may look different on another screen or when printed. To convert a code to HSL or another format, use the <a href="/color-converter">color converter</a>.</p>',
faq=[('How do I get a color from a website?','Take a screenshot, drop it here and click the color.'),('Why is the color slightly different each time I click?','Photos contain small variations. Click a flat area, or use the main colors list for an average.'),('Is my image uploaded?','No. It is read in your browser.')])

C['favicon-generator'] = dict(
title='Favicon generator – make favicon.ico and app icons from text or an image',
desc='Create a favicon.ico and PNG icons in every common size from letters or a square image, with the HTML code to add to your site. Free, no upload.',
howh='How to make a favicon',
how=['Choose <b>Text or letters</b> or <b>An image</b>.','For text, type one or two letters and pick colors and a shape. For an image, drop a square logo.','Check the preview at small sizes.','Download <b>favicon.ico</b> and the PNG icons, upload them to your site\'s root folder and paste the HTML into your page\'s &lt;head&gt;.'],
abouth='What a favicon is',
about='<p>The favicon is the small icon next to your page title in browser tabs, bookmarks and history. Larger versions of the same icon appear when someone adds your site to a phone home screen. Without one, browsers show a blank page symbol, which looks unfinished.</p>',
body='<h2>Sizes that are generated</h2><ul><li><b>favicon.ico</b> with 16, 32 and 48 px images, for browsers and Windows.</li><li><b>180 × 180 px</b> apple-touch-icon for iPhone and iPad home screens.</li><li><b>192 and 512 px</b> PNGs for Android and web app manifests.</li></ul><h2>Design tips</h2><p>At 16 pixels there is no room for detail. One or two bold letters, or a simple shape, on a strong background color are easiest to recognise. Test the preview at the smallest size before you download. Google may also show your favicon next to your site in mobile search results.</p>',
faq=[('Where do I put favicon.ico?','In the root folder of your website, so it is available at yoursite.com/favicon.ico. Add the HTML shown to every page.'),('Can I use a rectangular logo?','Crop it to a square first with Crop image, or the icon will be squeezed.'),('Is my logo uploaded?','No. The icons are made in your browser.')])

C['circle-crop'] = dict(
title='Circle crop – make a round profile picture online (PNG)',
desc='Crop a photo into a circle with a transparent background, add an optional border and save as PNG at 256, 512 or 1024 px. Free and private.',
howh='How to crop a photo into a circle',
how=['Drop a photo on the box above.','Use zoom and the left/right and up/down sliders to center the face in the circle.','Add a border if you like and choose its color.','Pick the output size and click <b>Download PNG</b>.'],
abouth='Why PNG',
about='<p>The corners outside the circle are transparent. PNG keeps that transparency, so the round picture sits cleanly on any background, white or dark, in email signatures, slides, websites and team pages.</p>',
body='<h2>Where round photos are used</h2><ul><li>Email signatures and business cards.</li><li>Team and speaker pages on websites.</li><li>Presentations and résumés.</li><li>Social media and chat profiles. Most platforms crop to a circle automatically, but uploading a circle you framed yourself avoids awkward cuts.</li></ul><p>Choose 512 px for most uses and 1024 px for print. For a square crop instead, use <a href="/crop-image">Crop image</a>.</p>',
faq=[('Why is the background black in some apps?','Some apps do not support transparency. Add a white border, or export from Crop image as a square JPG.'),('What size should I use?','512 px suits most profile and signature uses. Use 1024 px for print.'),('Is my photo uploaded?','No. It is cropped in your browser.')])

C['combine-images'] = dict(
title='Combine images – merge photos side by side or in a grid',
desc='Join two or more photos side by side, one above another, or in a grid, with spacing and a background color. Save as JPG or PNG. Free, no upload.',
howh='How to combine images',
how=['Drop two or more images on the box above.','Choose side by side, one above another, or a grid.','Set the space between pictures and the background color.','Click <b>Combine and preview</b>, then <b>Download</b>.'],
abouth='Uses',
about='<ul><li><b>Before and after</b> photos for renovations, haircuts or edits.</li><li><b>Product comparisons</b> in a listing or review.</li><li><b>Front and back of an ID card</b> on one image for an upload form that accepts only one file.</li><li><b>Collages</b> of trip or event photos.</li></ul>',
body='<h2>Tips</h2><p>Images of different heights are scaled so they line up neatly. For the cleanest result, crop the photos to the same shape first with <a href="/crop-image">Crop image</a>. A white or light gray gap of 10 to 20 px separates photos clearly.</p><p>Need the pictures as pages in a document rather than one image? Use <a href="/jpg-to-pdf">JPG to PDF</a>.</p>',
faq=[('How many images can I combine?','As many as your device can handle; grids work well up to about 16 images.'),('Will it reduce quality?','Images are scaled to match each other. Save as PNG for the best quality or JPG for a smaller file.'),('Are my images uploaded?','No. They are combined in your browser.')])

C['svg-to-png'] = dict(
title='SVG to PNG – convert SVG files or code to PNG at any size',
desc='Convert an SVG file or pasted SVG code to a sharp PNG at any width, with a transparent, white or black background. Free, runs in your browser.',
howh='How to convert SVG to PNG',
how=['Drop an .svg file on the box above, or paste SVG code.','Enter the width you need in pixels. The height follows the SVG\'s shape.','Choose a transparent, white or black background.','Click <b>Convert to PNG</b> and download.'],
abouth='Why convert SVG',
about='<p>SVG is a vector format: shapes are stored as maths, so they stay sharp at any size. But many places, including social networks, office documents, email and some upload forms, only accept pixel images. Converting to PNG at the size you need gives a crisp image they all accept.</p>',
body='<h2>Choosing a size</h2><p>Because SVG scales without loss, pick the size at the point of use: 512 px for an app icon, 1200 px for a social media image, 2000 px or more for print. For high-resolution screens, export at twice the size it will be shown.</p><h2>If something looks wrong</h2><ul><li><b>Missing text:</b> the SVG may use a font that is not installed. Convert text to outlines in your design tool.</li><li><b>Missing images:</b> SVGs that link to outside images cannot load them here.</li><li><b>Wrong size:</b> SVGs without a viewBox may not scale correctly.</li></ul>',
faq=[('Does the PNG keep transparency?','Yes, when you choose a transparent background.'),('Can I convert SVG to JPG?','Convert to PNG here, then use the image converter to make a JPG.'),('Is my SVG uploaded?','No. It is drawn in your browser.')])

C['remove-exif'] = dict(
title='Remove photo location (EXIF) – strip GPS and metadata from photos',
desc='Check photos for hidden GPS location, camera and date data and download clean copies without it. Works on several photos at once. Free, no upload.',
howh='How to remove location data from photos',
how=['Drop one or more photos on the box above.','Each photo shows whether GPS location and other camera data were found.','Click <b>Download clean copy</b> for each photo. Share the clean copies, not the originals.'],
abouth='What EXIF data is',
about='<p>Phones and cameras store hidden details inside each photo: the date and time, the camera model, settings, and often the exact GPS location where it was taken, accurate to a few meters. When you send the original file, anyone who receives it can read those details.</p>',
body='<h2>Why it matters</h2><p>A photo taken at home and posted on a marketplace listing, a forum or a dating profile can reveal your home address. Photos of children can reveal their school. Many big social networks remove location data when you upload, but email, messaging apps that send "files" or "documents", cloud links and many websites keep it.</p><h2>How the clean copy is made</h2><p>The tool redraws the picture and saves it again, which drops all hidden metadata: GPS, date, camera model and editing history. The picture itself looks the same. It is saved at high quality, so the file size may change a little.</p><h2>Stop it at the source</h2><ul><li><b>iPhone:</b> when sharing, tap <b>Options</b> and turn off <b>Location</b>. Or turn off Location Services for the Camera app.</li><li><b>Android:</b> open the Camera app settings and turn off location tags or "Save location".</li></ul>',
faq=[('Does this remove the GPS location?','Yes. The clean copy has no EXIF data at all, including GPS.'),('Does it work for PNG and WebP?','Yes. They are cleaned the same way. Location data is mostly found in JPG photos.'),('Is the photo quality reduced?','It is saved again at 95% quality, which looks the same.'),('Are my photos uploaded?','No. Everything happens in your browser, which is the point of a privacy tool.')])
