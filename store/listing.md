# Chrome Web Store listing

## Name

Volume Keys for Amazon Music

## Summary (132 characters max)

Control the Amazon Music web player volume with keyboard shortcuts you can change in Chrome.

## Description

Adds keyboard shortcuts for the volume of the Amazon Music web player
(music.amazon.co.jp and music.amazon.com), including when it is installed as an
app from Chrome.

- Option+Shift+Up (Alt+Shift+Up): volume up (5%)
- Option+Shift+Down (Alt+Shift+Down): volume down (5%)
- Option+Shift+M (Alt+Shift+M): mute / unmute

Change the shortcuts at chrome://extensions/shortcuts. They work from any
Chrome window, and can be set to Global to work while Chrome is in the
background. The player's own volume slider moves with them, and a short overlay
shows the new volume.

This extension is not affiliated with or endorsed by Amazon.

Source code: https://github.com/choplin/volume-keys-for-amazon-music

## Category

Tools

## Single purpose

Adds keyboard shortcuts that change the volume of the Amazon Music web player.

## Permission justification

Host permissions (music.amazon.co.jp, music.amazon.com): the content script on
these sites sets the player's volume, and the service worker finds the open
Amazon Music tabs to send the shortcut to, so the shortcut works from any
Chrome window.

## Data usage

Does not collect or use any user data.

## Privacy policy URL

https://github.com/choplin/volume-keys-for-amazon-music/blob/main/PRIVACY.md

## Assets still needed

- At least one screenshot, 1280x800 or 640x400, showing the overlay on Amazon Music.
