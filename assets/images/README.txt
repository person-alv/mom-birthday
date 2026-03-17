HOW TO ADD YOUR PHOTOS
======================

Place your photo files in this folder (assets/images/).

NAMING CONVENTION:
------------------
Name your photos exactly as follows:
  photo-01.jpg
  photo-02.jpg
  photo-03.jpg
  ... up to ...
  photo-10.jpg

You can use between 5 and 10 photos. The slideshow will automatically
include only the photos it finds. You do not need to use all 10 slots.

COVER PHOTO:
------------
Also place a photo named:
  cover-photo.jpg
This appears as the full-screen background on the opening page.
Landscape orientation works best for the cover (it fills the screen).

PHOTO TIPS:
-----------
- Landscape photos work best for the book (horizontal book format).
- Portrait photos are supported and will be centered with a cream mat.
- Recommended maximum width: 1400px. Larger files slow down the page.
- Use a free tool like Squoosh (squoosh.app) to compress photos before
  adding them. Target file size: under 300KB per photo if possible.
- JPG/JPEG format preferred. PNG is also accepted.

CAPTIONS:
---------
After adding your photos, open script.js and find the bookPages array
near the top of the file. Edit the "caption" field for each photo and
set "orientation" to either "landscape" or "portrait".

Example:
  { src: "assets/images/photo-01.jpg",
    caption: "Mum's 40th birthday — the famous hat incident 😄",
    orientation: "landscape" },