# Volume Keys for Amazon Music

A Chrome extension that adds keyboard shortcuts for the volume of the Amazon
Music web player (`music.amazon.co.jp`, `music.amazon.com`), including when it
is installed as an app (PWA) from Chrome.

| Default shortcut | Action |
| --- | --- |
| Option+Shift+Up (Alt+Shift+Up) | Volume up (5%) |
| Option+Shift+Down (Alt+Shift+Down) | Volume down (5%) |
| Option+Shift+M (Alt+Shift+M) | Mute / unmute |

Change the shortcuts at `chrome://extensions/shortcuts`. They work in any
Chrome window, not only the Amazon Music one. To use them while Chrome is in the
background, set their scope to **Global** there.

A short overlay on the Amazon Music page shows the new volume.

## How it works

The extension moves the player's own volume slider, so the Amazon Music UI
always shows the current volume. Mute sets the slider to 0 and unmuting
restores the previous volume. If the slider is not on the page, it falls back
to setting the volume of the page's `<audio>`/`<video>` element directly.

## Use with a Stream Deck or other macro tools

Send the shortcut to Chrome, for example with
[sendkeys](https://github.com/socsieng/sendkeys):

```sh
sendkeys send -a "Amazon Prime Music" --targeted --no-activate --initial-delay 0 -c "<c:up:option,shift>"
```

Use the app name that macOS shows for your Amazon Music window. With a Global
shortcut, a plain hotkey action is enough.

## Install

- From a release: download the zip from
  [Releases](https://github.com/choplin/volume-keys-for-amazon-music/releases),
  unzip it, open `chrome://extensions`, turn on Developer mode, and choose
  **Load unpacked**.
- From source: load the `extension/` directory the same way.

After installing or updating, reload any open Amazon Music pages.

## Release

1. Update `version` in `extension/manifest.json` and `CHANGELOG.md`.
2. Push a tag `v<version>`. The Release workflow builds the zip with
   `scripts/package.sh` and attaches it to a GitHub release.
3. Upload the same zip to the Chrome Web Store Developer Dashboard.
   Listing text is in `store/listing.md`.

## Privacy

The extension collects no data. See [PRIVACY.md](PRIVACY.md).

Amazon Music is a trademark of Amazon.com, Inc. This project is not affiliated
with or endorsed by Amazon.
