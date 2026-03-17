# Mum's Birthday Card Website

This is a static birthday card website designed to be hosted on GitHub Pages. It features a photo book, personalized notes, voice messages from friends, and background music.

## Project Structure

-   `index.html`: The main entry point.
-   `style.css`: All styles and animations.
-   `script.js`: Logic for the book, audio player, and interactions.
-   `assets/`: Folder for images and audio files.

## How to Customize

1.  **Add Photos:**
    -   Go to `assets/images/`.
    -   Replace `cover-photo.jpg` with your own.
    -   Add 5-10 photos named `photo-01.jpg`, `photo-02.jpg`, etc.
    -   See `assets/images/README.txt` for details.

2.  **Add Audio:**
    -   Go to `assets/music/`.
    -   Add `background.mp3` for the ambient music.
    -   Add `voice-01.mp3` through `voice-04.mp3` for friend messages.
    -   See `assets/music/README.txt` for details.

3.  **Edit Content:**
    -   Open `index.html` to change the text notes, the closing message, and the sender's name.
    -   Open `script.js` to update:
        -   Friend names for voice notes (`voiceNotes` array).
        -   Photo captions (`bookPages` array).
        -   Song title (`musicConfig` object).

## Deployment

1.  Push this code to a GitHub repository.
2.  Go to **Settings > Pages**.
3.  Select the `main` branch as the source.
4.  Your site will be live at `https://your-username.github.io/repo-name/`.
