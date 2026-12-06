// tested on Hammerspoon 2, version 1.0.0-beta7

// щё autocorrect: after щ/Щ, typing о turns it into ё (що → щё)
// Active only while the Gladkey input source is selected.
hs.notify.show("Hammerspoon 2", "що → щё replacement active.")

const SOURCE_MATCH = "gladkey"
const isRussian = () =>
  (hs.keycodes.currentSourceID() || "").toLowerCase().includes(SOURCE_MATCH)

// Typed-key pair → replacement for the second key (the щ stays on screen)
const YO = {
  "що": "ё",   // що → щё
  "Що": "ё",   // Що → Щё
  "ЩО": "Ё",   // ЩО → ЩЁ
}

// Keys that move the caret or break the typing flow
const RESET_KEYCODES = new Set([36, 48, 51, 117, 123, 124, 125, 126]) // return, tab, delete, fwd-delete, arrows

let prev = ""   // the previous typed character

const keyTap = hs.eventtap.addWatcher(
  [hs.eventtap.eventTypes.keyDown],
  (event) => {
    if (!isRussian()) { prev = ""; return hs.eventtap.emit }

    const mods = hs.eventtap.currentModifiers()
    if (mods.includes("cmd") || mods.includes("ctrl") || RESET_KEYCODES.has(event.keyCode)) {
      prev = ""
      return hs.eventtap.emit
    }

    const ch = event.characters
    if (!ch) return hs.eventtap.emit

    const swap = YO[prev + ch]
    if (swap) {
      hs.eventtap.keyStrokes(swap)
      prev = swap
      return hs.eventtap.consume
    }

    prev = ch
    return hs.eventtap.emit
  }
)
keyTap.start()

// A click moves the caret somewhere unknown
const clickTap = hs.eventtap.addWatcher(
  [hs.eventtap.eventTypes.leftMouseDown],
  () => { prev = ""; return hs.eventtap.emit }
)
clickTap.start()

module.exports = { keyTap, clickTap }