## Live presentation

[Open THAWD | ذود](https://m-alasmary.github.io/THAWD-Inside-Intelligence/)

# THAWD | ذود

## Present

Extract the entire package. Double-click **Launch.cmd**, or open **dist/index.html** in Chrome or Edge. The portable build works directly from disk.

Choose **Enter the experience** for the opening statement. Use the arrow keys or your presentation remote to progress. Press **P** for private speaker notes and the audience-window control. Open **Select path** for the presentation length or custom order. Press **E** for examiner search.

## Cinematic playback

The opening uses a 20-second local prerendered film with frame-accurate scrubbing. Use the bottom timeline, the play button, or mouse-wheel scrubbing. Each act includes a four-beat 3D spatial sequence. Use the chapter timeline or wheel to scrub forward and back. Esc closes the research inspection layer. Reduced-motion and Lightweight settings retain navigation and poster frames. Science spreads use a warm editorial canvas.

## Included materials

- [Presenter guide](dist/Presenter-guide.html)
- [Narration for all 25 acts](dist/Narration.html)
- [Academic evidence index](dist/Evidence-index.html)
- [Technical examiner guide](dist/Examiner-guide.html)
- [Verification summary](Verification.md)

## Source and production build

The application uses local HTML, CSS, JavaScript and Canvas 2D. Open src/index.html for development. Edit scenes.js for narration and act metadata, app.js and exhibits.js for the research interactions, engine.js for controls and synchronization, and field.js for the opening environment. The brand configuration in scenes.js points to the user-selected falcon artwork.

Run `node build.mjs` from this folder to assemble dist and regenerate the four HTML guides. Run `node serve.mjs` for optional local HTTP presentation on 127.0.0.1 port 4173. The file-based launcher requires only a browser.

The research dataset is versioned separately in results.js, configs.js, pages.js and dist/assets. The evidence index links the original evaluation files. The operations walkthrough uses screenshots from the local bb7bbd1 platform snapshot. The research walkthrough illustrates the supported decision stages alongside actual aggregate measurements.

## Repeat the browser rehearsal

With Python Playwright, Chrome and Edge installed, start the optional server and run `python tests/rehearsal.py` and `python tests/compatibility.py`. The tests use isolated temporary browser profiles.

