# Volume Keys for Amazon Music

A Chrome extension that adds volume keyboard shortcuts to the Amazon Music web
player (`music.amazon.co.jp`, `music.amazon.com`), including when it is
installed as an app (PWA) from Chrome.

| Key | Action |
| --- | --- |
| `=` | Volume up (5%) |
| `-` | Volume down (5%) |
| `m` | Toggle mute |

The keys are the same as YouTube Music's, so tools that send keystrokes to a
window (for example [sendkeys](https://github.com/socsieng/sendkeys) from a
Stream Deck button) can control both players the same way:

```sh
sendkeys send -a "Amazon Prime Music" --targeted --no-activate --initial-delay 0 -c "<c:=>"
```

Use the app name that macOS shows for your Amazon Music window.

Shortcuts are ignored while a text field is focused or when Command, Control,
or Option is held. A short overlay shows the new volume.

## How it works

The extension moves the player's own volume slider, so the Amazon Music UI
always shows the current volume. Mute sets the slider to 0 and the next `m`
restores the previous volume. If the slider is not on the page, it falls back
to setting the volume of the page's `<audio>`/`<video>` element directly.

## Install

- From a release: download the zip from
  [Releases](https://github.com/choplin/volume-keys-for-amazon-music/releases),
  unzip it, open `chrome://extensions`, turn on Developer mode, and choose
  **Load unpacked**.
- From source: load the `extension/` directory the same way.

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
