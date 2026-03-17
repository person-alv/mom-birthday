HOW TO ADD AUDIO FILES
======================

This folder holds two types of audio: background music and voice notes.
All audio files go in this same folder (assets/music/).


── BACKGROUND MUSIC ──────────────────────────────────────────────────────────

Filename:
  background.mp3

If providing an OGG fallback for broader compatibility:
  background.ogg

Tips:
- Pick a song meaningful to your Mum — her favourite, or one associated
  with a good shared memory.
- Instrumental or soft versions of songs work well as ambient background.
- The player initialises at 30% volume and loops continuously.
- Music does NOT autoplay — it starts on the visitor's first tap/click,
  which satisfies browser autoplay policies.

Sourcing music legally:
- If you own the MP3 (bought from iTunes, Amazon Music, etc.), you may use
  it for a personal, non-commercial website like this.
- Free options: Free Music Archive (freemusicarchive.org),
  ccMixter (ccmixter.org), YouTube Audio Library (royalty-free tracks).

Updating the track title:
- Open script.js and find the musicConfig object near the top.
- Update the "title" field with the song name and artist:
    title: "Song Title — Artist"


── VOICE NOTES FROM FRIENDS ──────────────────────────────────────────────────

Filenames (exactly as shown, zero-padded):
  voice-01.mp3    ← Message from friend 1
  voice-02.mp3    ← Message from friend 2
  voice-03.mp3    ← Message from friend 3
  voice-04.mp3    ← Message from friend 4

File format:
- MP3 is strongly preferred (widest browser support).
- M4A (from iPhone Voice Memos) also works in most browsers.
- If a friend sends an M4A, you can convert it free at cloudconvert.com.

How to collect voice notes from friends:
- Ask each friend to record a short birthday message (15–60 seconds works
  well) on their phone using the built-in Voice Memos or Voice Recorder app.
- They can send it via WhatsApp, iMessage, email, or Google Drive.
- Download each file, rename it (voice-01.mp3 through voice-04.mp3) and
  place it in this folder.

Setting friend names on the cards:
- Open script.js and find the voiceNotes array near the top.
- Update each "name" field with the friend's first name (as Mum knows them):
    const voiceNotes = [
      { src: "assets/music/voice-01.mp3", name: "Sarah" },
      { src: "assets/music/voice-02.mp3", name: "James" },
      { src: "assets/music/voice-03.mp3", name: "Priya" },
      { src: "assets/music/voice-04.mp3", name: "David" },
    ];
- The cards are generated automatically from this array.
  You do not need to edit the HTML.

Volume note:
- Voice notes play at 100% volume (so they are clearly heard).
- The background music automatically ducks (fades to ~8% volume)
  while a voice note is playing, then fades back up when it pauses or ends.