# stoa

a daily stoic practice: a short reading, one practical exercise, an evening review. one static page, no build step, no dependencies. your data stays on your device and in your own Dropbox.

## files

| file | what it is |
|---|---|
| `index.html` | the whole app |
| `texts/` | the built-in library (public-domain texts as JSON) |
| `manifest.webmanifest` | makes it installable (PWA) |
| `sw.js` | service worker, so it opens offline |
| `icon-192.png`, `icon-512.png`, `maskable-*.png`, `apple-touch-icon.png`, `favicon-32.png` | icons, made from `icon-source.png` |

## put it on GitHub Pages

1. push everything to the top level of the `stoa` repo.
2. Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)` → Save.
3. after a minute it's live at `https://<your-username>.github.io/stoa/`.

nothing private lives in the repo. the built-in texts are public domain, your own ebooks never leave your devices and your Dropbox, and the Dropbox app key is typed into the app on each device.

## install it

- **iPhone / iPad:** open the URL in Safari → Share → Add to Home Screen. open stoa from the new icon.
- once opened online, the app and the whole built-in library work offline.
- opening is quick: the built-in texts come from the device's copy (refreshed quietly for next time), and if today is already set up on this device it shows at once while dropbox syncs behind it. only the evening answer boxes wait for that sync, so nothing typed on another device gets overwritten. a device with nothing for today yet waits for the sync first, so it doesn't pick its own reading.

## a day in stoa (10–20 minutes)

1. **read.** today's piece. some days it's a few entries of the Meditations or a chapter of the Enchiridion (a minute or two), some days a letter, some days the next part of a longer work (*day 3 of 10 · On the Shortness of Life*). the top of the page shows the session's estimated length.
2. **practice.** one exercise card: what it is, how to do it today in a few minutes, one thing to notice. *swap* gives a different one; *hold for the week* keeps it until Sunday.
3. **done for today.** marks the day and moves your reading along. skipped days don't move anything; tomorrow you pick up where you left off. *undo* is there if you tap it by mistake.
4. **evening review** (opens at 19:00, or tap it): three questions after Seneca, plus one tied to the morning's practice. write your answers in the boxes under each question (saved as you type, synced, and added to the day in *days*, your notes folder and *copy for obsidian*), then tick it. prefer pen and paper? more → evening review → *in my journal* hides the boxes.
5. **listen** (optional): the latest episodes of podcasts you've added.

**copy for obsidian** puts a markdown summary of the day (reading, practice, kept passages) on the clipboard for your daily note.

## how readings are picked

- each work is read in its natural units: an entry, a chapter, a letter, an essay. tiny pieces are grouped (a few Meditations entries), and long ones are split into days at paragraph breaks, preferring chapter and subheading boundaries.
- when a unit is finished, the next is picked at random from works *in rotation*, skipping the last two authors you read when there's a choice (an author is picked first, then one of their works, so an author with many works doesn't crowd out the others). within a work you read in order, so over time you read all of it; books of entries, letters and discourses sometimes bring an unread piece on the month's theme first (see *monthly themes*). once everything is read, it starts again.
- no single run goes past 12 days. a longer book (the Tusculan books) is taken in parts: the first stretch is marked *part 1*, its last day says the rest comes later, and the rest comes back the next time that author is picked, marked *continued*. the library shows how much of each work you've read, by words.
- **library** → tap a work to: put it in rotation, make it a *daily passage* (one short passage every day alongside the main reading, which suits books of daily entries), or switch it off; *read this next*; *start it today*; *start from* a chosen chapter; restart it.
- **more → longest daily reading** sets the day size for split works (~4 / ~6 / ~9 min). short pieces are always read whole.

## your own books

library → **import epub**. the book is unpacked on the device (no upload anywhere). stoa splits it using the book's own table of contents (parts, chapters, daily entries), falling back to headings when the contents list is poor. the preview lets you untick the intro, notes, index and so on (the obvious ones are unticked already), fix the title and author, and choose *read through* or *one passage a day*.

imported books live in the device's storage. with Dropbox connected they're also saved to `/stoa/books/`, so you import each book once and it appears on your other devices.

EPUBs already in your Dropbox: library → **import from dropbox** → type the folder (for example `/Books`) → find epubs → tap one. books you've already imported are ticked.

needs iOS 16.4 or later. DRM-free EPUBs only.

**many books at once.** in *+ import epubs* you can pick several files, or in *+ import from dropbox* choose a folder and *import all new books*. each book is set up as stoa recommends: calendar books become the daily passage, everything else joins the rotation, and books that bind different works are split into parts. at the end you get a summary, then stoa asks which version to read of any work you now have twice. books already in your library are skipped.

**books of short entries.** in an imported Meditations or Handbook, stoa finds where each entry starts, so a day's reading is a few entries rather than a whole book. it looks for entries wrapped in their own sections, numbered 1., 2., 3., or under short headings; for works it knows are entries, it treats each paragraph as one.

**parts.** some editions bind different kinds of writing together. the Penguin Epictetus, for one, has long lectures (the Discourses) and short entries (the Handbook). stoa notices this on import and suggests reading them as separate *parts*. each part takes its own turn in the rotation and keeps its own place, but it's still one book with one copy. you can accept or decline at import. on a book's page you can split it later or join the parts back. translators' introductions, notes and similar material are unticked on import. tick them if you want them.

**the same work twice.** stoa knows the main stoic works under their different titles: Meditations; the Enchiridion, Handbook or Manual; Discourses; Seneca's letters and essays; and so on. if your library holds the same work twice, say the built-in George Long Enchiridion and your Robin Hard translation, stoa asks which one should come up in readings. you can also keep both. the others are switched off, not deleted. the translator is read from the epub's details, or from its title page ("translated by …").

**try a sample.** on an imported book's page, *try a sample reading* shows a random example of what a day's reading from it will look like: an entry for a random date in a calendar book, a passage for a daily-passage book, or one day of a random piece for a book in rotation. tap *another sample* as often as you like. it's only a check that the book was split sensibly. samples don't touch your progress or today's reading.

## reading on

at the end of today's part in the reader, **done for today →** marks the day done and takes you back to today, and **done, and read on: day N of M →** marks it done and opens the next part in one tap. to leave without marking the day done, use **← today** at the top. once today is marked done, a long work split over several days also offers **read on: day N of M →** (on the today page, and at the end of today's part in the reader). finish that part (**day N read**) and you can keep going, one part at a time; tomorrow picks up after the last part you finished. open one and stop partway and tomorrow gives you that part, with *continue where you stopped*. it isn't offered past a work's last part: a new work starts the next day. the days view and your notes show it as *days 3–5 of 13*. undoing *done* undoes the parts read on too.

## your place in a reading

stoa remembers the paragraph you stopped at in the day's reading, in page or scroll mode, and syncs it through Dropbox, so the phone and the iPad open at the same spot even though their pages differ. *begin reading* becomes *continue where you stopped*. a part you didn't finish comes back the next day (stoa only moves on when you tap *done for today*) and opens where you left off.

in a reading spread over several days, **← day N: finish the part before** opens the previous day's part, for when you tapped done before finishing it. it's just for reading: your progress doesn't change. at its end, *on to today's reading* takes you on.

## kept passages

select any words in a reading and tap **keep this passage**. the **kept** tab lists them; *export .md* or *copy all* gives markdown blockquotes with author, work and section, ready for your commonplace book. in the page-turning reader, a passage can run onto the next page: drag the end of the selection into the bottom-right corner and hold it there for about a second; the page turns with the selection intact, and you carry on dragging to where the passage ends. (because this watches where the selection ends, a selection left on the last words of a page also turns it after a second; the selection and the keep button stay.)

## practices

28 built-in cards (dichotomy of control, premeditatio malorum, the view from above, voluntary discomfort, the reserve clause, memento mori, the circles of Hierocles, count the days, account for your time, and more), written for stoa, with source references. more → **edit practices** turns cards on or off, edits them, or adds your own.

## podcasts

more → **podcasts** → search a show by name and add it. the latest 3 episodes of each appear under *listen* on the today page, with a player that keeps going while you move around the app and remembers where you stopped. shows are looked up in Apple's public podcast directory; audio streams from the show's own host.

under the player: **− 15s**, a speed button (tap to step through 1×, 1.25×, 1.5×, 1.75×, 2×; remembered on each device) and **+ 30s**. the lock screen shows the same skip buttons. your place in each episode syncs through Dropbox when you pause, finish, close the player or leave the app, so you can stop on the phone and carry on on the iPad.

**show notes:** tap **notes** under an episode to read its show notes (links open in the browser), with play and keep-for-later buttons.

**later:** tap **later** to keep an episode listed after newer ones push it out of the latest 3. it syncs to your other devices (just the title, date, link and notes, no audio) and clears itself once you finish the episode; tap it again to clear it sooner. it streams like any other episode.

**offline:** tap **offline** under an episode and it downloads to that device (shown as a percentage; tap again to stop). it then plays from the device, with or without a connection, and stays listed even after newer episodes push it out of the latest 3. it's deleted on its own once you finish it, or tap the green **offline** to delete it sooner. the audio stays on that device only; it isn't synced and never goes to Dropbox.

## sync with Dropbox (optional)

1. in the Dropbox App Console, reuse tick's app or create one. under Permissions enable `files.content.read` and `files.content.write`.
2. under Settings → Redirect URIs, add the exact address of stoa, for example `https://<your-username>.github.io/stoa/`. the connect screen shows the exact string.
3. in stoa: more → connect dropbox → paste the app key → connect → approve.
4. repeat step 3 on each device, **inside the home-screen app** (it keeps its storage separate from Safari).

state is `/stoa/state.json`, books are `/stoa/books/<id>.json`. each device merges its changes, so two devices open at once is safe.


connecting a new device: what that device set up on its own before connecting (its own reading and practice for today) gives way to what your other devices already have, so connecting never changes your day.
## notes folder (Obsidian or any markdown notes in Dropbox)

if your notes live in Dropbox (an Obsidian vault synced with the Remotely Save plugin, or any folder of markdown files), stoa can write into it on every sync. once Dropbox is connected: more → notes folder → choose a folder.

- **folder:** a path from the top of your Dropbox, e.g. `/Obsidian/My Vault/stoa`. Remotely Save usually keeps a vault at `/Apps/remotely-save/<vault name>`. reaching a folder outside stoa's own needs a Dropbox app with **Full Dropbox** access.
- **what to write:** a note for each day you practise (reading, practice, done, that day's kept passages, with `date`, `theme` and `done` in the frontmatter), and one note with every kept passage, newest first. turn either off.
- **kept passages as:** *one note* (above), or *a note per work*: `<title> (stoa).md`, written in the same layout as the Obsidian Kobo Highlights Importer (`type: highlights` frontmatter, sections as `##` headings, each passage followed by `*Created: YYYY-MM-DD*`). point the folder at your highlights folder (e.g. `/Apps/remotely-save/<vault>/Reading/Highlights`) with day notes off, and kept passages sit beside your Kobo highlights and are picked up by anything that reads them. the ` (stoa)` suffix keeps them apart from the importer's own files. when a work has no kept passages left, stoa removes its note (only `(stoa).md` notes it wrote itself).
- **names:** day notes default to `stoa YYYY-MM-DD`, and the kept note defaults to `stoa kept`. both can be changed. keep a prefix if your own daily notes are named by date alone.
- stoa rewrites these notes when something changes, so write your own thoughts in other notes and link to them.
- new devices write the last 45 days. *write all past days* fills in the rest.

## backup

more → **export backup** saves one JSON file with everything, including imported books. **restore backup** merges it back in.

## appearance and reader

dark by default; the ☀/☾ button at the top switches to light.

tap **Aa** next to *read* (or more → reading settings) for font (Iowan, Charter, Palatino, Georgia, New York, sans), text size, line spacing, text width, margins and justified text, with a live preview. saved per device, so phone and iPad can differ.

today's reading opens as turnable pages, like a book: swipe left or right, or tap the right or left third of the screen (arrow keys and space on an iPad keyboard). to keep a passage, long-press to select as usual; a swipe only turns the page when no text is selected. stoa remembers your page. the page count changes when you change the text settings, and stoa keeps your place. if you'd rather scroll, switch *today's reading* to scroll in reading settings. passages and *read another* always scroll.

## monthly themes

each month has a theme, loosely after *The Daily Stoic*'s year, in three parts: perception (Jan–Apr: clarity, the passions, awareness, seeing clearly), action (May–Aug: right action, obstacles, duty, practicality) and will (Sep–Dec: resilience, virtue and kindness, acceptance, mortality). about three days a week the practice comes from the month's set (no practice repeats within two weeks), and works that fit the theme are about three times as likely to be picked next. *fit* is worked out from the text itself (a loose word match per theme, scored once per book), so your imported books join in too. a book split into parts is scored part by part, and your own edition of a work stoa knows (your Meditations, say) counts as fitting wherever the built-in one does. **read another** usually brings a single passage strong on the month's theme: a Meditations entry, an Enchiridion chapter, a letter or an essay chapter, from any work including yours. books of short entries, letters and discourses (Meditations, the Enchiridion, the fragments, Seneca's letters, Epictetus's Discourses) lean to the theme as well: about half the time their turn brings an unread entry strong on it (marked *on mortality*, say, next to the day count), and the rest of the time they carry on in order, skipping entries you've already had, so each is still read through once. works that build an argument are always read in order, even ones with short chapters like *On Benefits* or *On Anger*. a book stoa doesn't recognise is judged by the length of its pieces. nothing is scheduled, so you can't fall behind. tap the theme on the today page for the month, or more → *see the year*. switch it off under more → practices.

## a page a day (The Daily Stoic, or any dated book)

import the EPUB. stoa notices it's a book of dated entries and sets it to *one passage a day* following the calendar: on 3 December you get the December 3rd entry, shown above your main reading, which carries on as usual. the book isn't bundled (it's in copyright); you import your own copy once, and Dropbox carries it to your other devices.

## texts

the built-in library comes from [Standard Ebooks](https://standardebooks.org) editions (public domain texts, CC0 markup), converted to JSON:

- Marcus Aurelius, *Meditations* (George Long)
- Seneca, *Moral Letters to Lucilius* (Richard M. Gummere)
- Seneca, *On the Shortness of Life*, *On a Happy Life*, *On Peace of Mind*, *On Providence*, *On the Firmness of the Wise Person*, *On Leisure*, *On Anger*, *On Clemency*, *On Benefits*, and the three *Consolations* (Aubrey Stewart)
- Epictetus, *Discourses*, *Enchiridion*, *Fragments* (George Long)
- Cicero, *Tusculan Disputations* (C. D. Yonge)

Musonius Rufus isn't included: the usual English translation (Lutz, 1947) may still be in copyright.

## updating

replace the files and push. your data isn't in the repo and survives updates.

## Credits

Philosopher icon from Flaticon (free licence with attribution). Confirm the artist on the icon's Flaticon page and add their name here.
