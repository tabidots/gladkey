# Gladkey (Гладкий)

An alternative keyboard layout for typing Russian on a standard row-staggered keyboard.

*Гладкий* means "smooth" (describing a surface). Well, it's not exactly like glide typing on a гладкий smartphone screen, but I'd like to think this layout makes typing Russian a little less effortful!

- [The layout](#the-layout)
- [Comparison](#comparison)
  - [On stretches specifically](#on-stretches-specifically)
- [Layers, symbols & dead keys](#layers-symbols--dead-keys)
  - [Number row](#number-row)
  - [Layers of the letter rows](#layers-of-the-letter-rows)
  - [Stress mark dead key](#stress-mark-dead-key)
- [Rationale](#rationale)
- [Design notes](#design-notes)
  - [Hand-shaped heatmap](#hand-shaped-heatmap)
  - [Consonant clusters](#consonant-clusters)
- [Fingermap](#fingermap)
  - [Caps Lock → QWERTY `B`](#caps-lock--qwerty-b)
  - [Alt fingerings](#alt-fingerings)
  - [Left thumb → QWERTY `V`?](#left-thumb--qwerty-v)
  - [Typing `щё`](#typing-щё)
- [Installation](#installation)
- [How to practice](#how-to-practice)

## The layout

```
 у а я ь ж   щ . д м г ц ф
  и о е с з   л н т к в б
   ы э х й ю   , р ш ч п
                  ␣
```

![Gladkey heatmap](img/gladkey-heatmap.png)

**0.970% SFBs** with no alt fingerings, and **0.794%** with just a couple of them. Scissors and redirects are very low, and both `.` and `,` are present on the base layer.

## Comparison

Gladkey compares quite favorably to the other published Russian layouts on [AKL.gg](https://akl.gg) as of December 2026. Note that *none of the other layouts have punctuation in the three letter rows*, with the exception of JCUKEN (the standard ЙЦУКЕН layout), which has one key reserved for punctuation: the bottom-right pinky key types `.` and, with Shift, `,`.

Layouts not intended for standard row-staggered keyboards are excluded from this table. ↓ means lower is better and ↑ means higher is better. **Bold** marks the best value in each column.

| Layout | Has `.`? | Has `,`? | Vowel hand | SFB% ↓ | SFS% ↓ | Inroll2 ↑ | Red% ↓ | Weak Red% ↓ | Stretch ↓ | Scissor ↓ |
|---|:---:|:---:|:---:|---:|---:|---:|---:|---:|---:|---:|
| gladkey (with alts) | yes | yes | left | **0.79** | 8.71 | **26.98** | 3.50 | **0.01** | 6.05 | 2.98 |
| gladkey (no alts)   | yes | yes | left | 0.97 | 8.68 | **26.98** | 3.38 | **0.01** | 6.05 | **2.91** |
| [folia_ru](https://akl.gg/#.gQC6MDFNMkNaQVFHUzc3WURSUlhGNzNCS05FNEg) | no | no | right | 0.82 | 7.42 | 25.25 | 8.05 | 0.31 | 5.86 | 13.07 |
| [zanda_ru](https://akl.gg/#.gQC6MDFNMkNaUjZNUktXWkU1WkhaOEI4QTdNNjM) | no | no | right | 0.82 | 7.47 | 23.19 | 7.36 | 0.34 | 5.79 | 9.23 |
| [zushi](https://akl.gg/#.gQC6MDFNMkNaUjlSSkQ0QkJWOFY5MDJWMzkxOTQ) | no | no | left | 1.01 | 8.42 | 16.17 | **2.58** | 1.50 | 4.26 | 11.65 |
| [jupiter](https://akl.gg/#.gQC6MDFNMkNaREQ4RVJHV01WQUZKTlYyOEVOSk0) | no | no | left | 1.16 | 6.86 | 23.86 | 6.81 | 0.16 | 7.26 | 8.57 |
| [callisto_alt](https://akl.gg/#.gQC6MDFNMkNaNlgwQjRGQ04xNUQwOE04UkI0RFE) | no | no | left | 1.24 | **6.73** | 22.53 | 7.06 | 0.16 | 6.77 | 8.29 |
| [kharlamak](https://akl.gg/#.gQC6MDFNMkNaREZQUkYyTlpQWjk3NjAwSjY2Slg) | no | no | left | 1.55 | 8.63 | 19.15 | 3.17 | 0.09 | **3.50** | 11.43 |
| [JCUKEN](https://akl.gg/#.gQC6MDFNMkNaREFGVkM1M0gzOERZM1ROTThIUkY) | yes | Shift + `.` | mixed | 19.76 | 18.70 | 13.42 | 6.72 | 0.20 | 10.88 | 25.69 |

> [!NOTE]
> Both Gladkey rows use the modified fingermap described under "Fingermap" below, so some alt fingering is baked in. Only the first row also applies the alt fingerings listed in "Alt fingerings" below. The stats for all layouts besides Gladkey reflect the standard fingermap (as published on AKL.gg).
>
> A further modification involves using the thumb on the `V` key (described below), but the stats above do not reflect this mod.

Gladkey leads on inroll2, weak redirects and scissors. Its SFB is the lowest of any published layout with alts, and third-lowest without, behind folia_ru and zanda_ru, and leads the pack among layouts with vowels on the left hand.

On the other hand, its SFS is the highest of the modern layouts, and stretch is mid-pack. For me, that is an acceptable tradeoff for low scissors, low row jumps, and having punctuation on the base layer. 

### On stretches specifically

AKL.gg describes a stretch as

> a horizontal reach between two fingers on the same hand, most noticeable between the index and middle fingers.

Gladkey's stretches come mostly from the inner index columns. `л`, the 10th most frequent letter, is on `H`, and `G` types `з`, which is only the 19th most frequent, though it appears in many common words like `из` and `за`. 

If you strongly object to common letters on `G` and `H`, this layout isn't for you.

With `ь` on the left middle finger, that letter also contributes to the stretch metric. In practice, I think the left index finger may be more natural, but specifying alt fingerings for `е_ь` and `а_ь` could make the layout harder to learn. I'll only be able to know once I become reasonably fast at typing on it.

Nine of the 11 most frequent letters are on the home row, and moving `з` or `л` off it brings back row jumps. On both Kharlamak and Zushi, the two layouts with the lowest stretch, `д` is on `O` and `л` is on `,`, so the common word *для* begins with a full scissor: ring finger on the top row, middle finger on the bottom row. On Gladkey the same bigram costs a stretch but no scissor.

In the top 15 stretch bigrams and top 15 stretch skipgrams, the only pair that combines an off-core right pinky key (`ц б ф`) with a non-index finger is `фк`, which is pretty much limited to *факт* and *эффект*. The bigrams `цк` (as in *немецкий*) and `фт` (as in *нефть*) are less common than I would have expected.


## Layers, symbols & dead keys

![Type-Fu image of Gladkey layout, showing the base, Shift, and Option layers](img/gladkey-typefu.png)

### Number row

```
Shifted:    ~ ! @ № « % » * ₽ ( ) _ +
Base:       ` 1 2 3 4 5 6 7 8 9 0 " =
```

### Layers of the letter rows

- `D` key: Base → `еЕ`, Option → `ёЁ`
- `R` key: Base → `ьЬ`, Option → `ъЪ`
- `N` key: Base → `,`, Shift → `-` (*что-то*)
- `U` key: Base → `.`, Shift → `?`
- `;` key: Base → `вВ`, Option → `:`, Shift + Option → `;`
- `-` key: Base → `"`, Shift → `_`, Option → `—` (*я — врач*)

Gladkey is designed for typing Russian prose. Symbols used mainly in code aren't included; switch to your English layout for those, as many Russian-speaking programmers already do.

This should cover general punctuation needs. The standard Russian layout only has `"`, and the job of converting those to the guillemets `«»` customary in Russian is best left to a word processor. However, if you need to input them manually, they are on Shift + `4`/`6`.

I additionally moved colon and semicolon to the letter rows on the Option layer (but note that the Shift/non-Shift output is the opposite of QWERTY, since colons are more frequent than semicolons.)

macOS can convert two consecutive hyphens to an em dash in fields that support Smart Dashes (many web inputs don't). I am not sure about other operating systems, but in any case, if you need to input it manually, it is on Option + `-` (note that the U.S. Extended layout on Mac puts em dash on *Shift* + Option + `-`).

### Stress mark dead key

As a non-native speaker of Russian who has also developed a few online dictionary projects, I find it very helpful to have a way to input stress marks. So I have made **Option + `'`** a dead key that applies a stress mark (`´`) to the next vowel you type (or `´` alone if you type something else).

## Rationale

I only started studying Russian as an adult, and I used to type on the Mac phonetic layout ("ЯШЕРТЫ"). But along the way, I learned to touch-type for the first time (on Colemak) and lost the ability to type on QWERTY in the process. So, knowing that the standard Russian layout, ЙЦУКЕН, is far from ergonomically designed, I began looking for alternatives.

The two "pre-modern" alt layouts, Diktor and Zubachyov, are quite suboptimal by today's standards. I then looked at what was being created in the alt layouts community and ended up using Vestnik for a while, but I never became fast on it because there were simply too many awkward movements for me.

So, I took it upon myself to scratch my own itch. I first tried to create my own layout for Russian roughly a year ago. Gladkey is my second attempt, and I think I've succeeded, in large part due to having better tools.

Gladkey was generated with [Jalo](https://github.com/tiagowright/jalo) and refined in the [AKL.gg](https://akl.gg) editor. I changed Jalo's objective function many times along the way, and the search is stochastic, so the exact result can't be reproduced at will. The AKL and Jalo metrics don't exactly coincide, and I don't know what corpus AKL.gg uses for Russian, but this layout managed to achieve a near-best score simultaneously in both programs, as far as I observed. It also matched what I imagined would feel comfortable at higher typing speeds.

**Corpus**: Jalo was run on [Leipzig Wortschatz](https://wortschatz-leipzig.de/en/download/rus) Russian Web-Public, 1M sentences (2019). The AKL.gg figures in the comparison above use AKL.gg's own corpus.

## Design notes

### Hand-shaped heatmap

The heatmap has a more "hand-shaped" form than most high-scoring layouts, much like Altra shoes are marketed as "foot-shaped." There is no metric for this, since it's not as straightforward as per-finger usage or movement, but I had these considerations in mind:

- for keys off the home row, emphasize usage of the index and pinky fingers on the bottom row and usage of the middle and ring fingers on the top row.
- keep awkward key pairs to a minimum. To some degree, this is dependent on your individual dexterity, but for example, I find rolls going from the left pinky or middle finger to left ring (as in Colemak and all layouts with a `NRTS` home row) very awkward. This layout eliminates them, except for the bigram `фо`.

Precedents for this "hand-shaped" design include Arno Klein's [Engram](https://github.com/binarybottle/engram), at least in the left hand. The one exception to Gladkey's hand shape is `а` on the left ring finger, but swapping `а` and `ь` introduces far more problems than it solves.

### Consonant clusters

Another major goal was that no common consonant cluster should make you play Twister with your fingers, which especially seems to plague layouts with the vowels on the right hand.

The very common clusters `стр` and `ств` (the top two three-consonant sequences in Russian) are quite typeable on most alt layouts. However, moving both `с` and `з` to the vowel hand additionally breaks up some of the worst ones: `дст` (#4), `здр `and `взр` (around #50), and the four-letter `встр` (#5) and `взгл` (#10).

In fact, among consonant-consonant bigrams, the only common ones that require a row jump are `др` and `гр`, which follow the shape of the hand. The other CC bigrams that involve a row jump are orders of magnitude less common.

Furthermore, the longest consonant cluster typed exclusively by the right hand is three letters. The most frequent is `нтр` (as in центр, about 1 in 700 words), which ranks only #12 among three-consonant clusters. Next come `ткр` (открыть) and `ндр` (Андрей), at roughly 1 in 1,200 words.

As a tradeoff, the left hand has longer runs, as expected since it holds the vowels, but the common ones mostly revolve around `с` on the index finger. The only left-pinky repeats are `ии` and the rare `уу`, which only occurs in Latin-derived *-uum* words like *vacuum / вакуум*). `ии` is about as frequent (0.27%) as `oo`, a right-pinky repeat on Colemak, is in English (0.28%).

## Fingermap

Gladkey assumes the following deviations from standard touch typing finger assignment:

- Left middle finger on the `R` key, à la NokWTS/Meteorite
- Left middle finger on the `X` key, à la angle mod
- Left index finger on the `C` key, à la angle mod
- Left pinky on Caps Lock as a duplicate `B` key

![Gladkey fingermap with list of alt fingerings](img/gladkey-fingermap.png)

Colors show fingers. Split-colored keys (`ь`, `с`, `я`) have an alt fingering.

### Caps Lock → QWERTY `B`

For Mac users, I recommend using [Karabiner-Elements](https://karabiner-elements.pqrs.org/) to map Caps Lock to the physical B key. This gives you two ways to type `ю`: the conventional way with the index finger for `ию ую`, and an alternative with the pinky for `аю ею ою яю`.

Why do this? After typing `а о я е` with the ring or middle finger, it's not possible to comfortably stretch to press `ю` with the index finger, while the pinky is practically already over the Caps Lock key.

I originally started using this for typing in English (on my current layout, it types `v`), and it turns out that with this particular vowel layout, `ю` occurs at just the right frequency and in the right combinations to make this enhancement worthwhile.

This can easily be done by going to "Simple Modifications" → "For all devices", then in the first drop-down menu, select "Modifier keys" → "Caps Lock" and in the second drop-down menu, select "Letter keys" → "b".

For non-Mac users (these are Claude's suggestions; I have no way to test them):

- **Windows**: `CapsLock::SC030` in AutoHotkey 
- **Linux**: `capslock = b` under [main] in `/etc/keyd/default.conf`

### Alt fingerings

Together, all the alt fingerings account for about 0.15% of keypresses. The main ones are `йс` (index-middle) and the ones involving `ь`. 

Bonus: Due to the way that `ь`, `й`, and `ю` behave in Russian, these alt fingerings are all unidirectional.

The reason for stipulating the left middle finger as the default finger for `ь` is that it makes the rule simpler:

> [!IMPORTANT]  
> Use the index finger for `ь` in `ье ья` (and `ъя ъе ъё`, with the Option key); otherwise, use the middle finger. 

> [!TIP]
> In sequences like `еться`, use whichever is more comfortable (the stats assume middle). The stats also assume middle-pinky for `ью` (`R-Caps Lock`), but index-middle (`RB`) is also reasonable.

The ring finger on `я` might seem like a lot, but it is similar to the `rld` alt in [Eclipse](https://akl.gg/#.gQC6MDFNNzZYWENKWEMxUUpBWUhXNTQ2TlFGRTE). Like `rld`, the words/inflections that contain the relevant sequences (`йся зья жья`) are not numerous.

### Left thumb → QWERTY `V`?

If the `й` stretch bothers you and you type Space with your right thumb, one unconventional option is to use your left thumb for that key, which makes `йс` and all the `_й` bigrams easier. It's not an absolute game-changer in terms of the stats, but it may meaningfully improve typing comfort.

However, if you do this, you will need to exclusively use Caps Lock for `ю`, which means alting `ую ию` with ring-pinky.

### Typing `щё`

`щё` is somewhat similar to `qu` in English: `q` is rare but always followed by `u`. While other letters can and do follow `щ` in Russian, `щё` is both common and difficult to type on this layout, since reaching up to the `Y` key with the index finger takes your thumb far away from the Option key to type `ё`.

Sure, you could just type `е`, but as a learner of Russian, this is a huge pet peeve of mine, especially in participles, where the stress may not be obvious (`-щённый` vs `-щенный`).

Meanwhile, the identically pronounced bigram `що` is practically nonexistent in ordinary Russian text, so a function that automatically converts `що → щё` seems like a no-brainer convenience upgrade.

On Mac, this can be done with [Hammerspoon 2](https://www.hammerspoon.org) using the included `gladkey-yo.js`. It watches what you type and posts a real `ё` in place of the `о`, rather than relying on a dead key, so it also works on sites like Monkeytype that don't handle dead keys well.

**Setup**

1. Install Hammerspoon 2. It's still in beta, and the script was tested on 1.0.0-beta7. It will not work on the original Hammerspoon, which uses Lua.
2. Copy `gladkey-yo.js` into your Hammerspoon config folder. The default is `~/.config/Hammerspoon2/`; if you chose a different location during setup, run `console.log(hs.appinfo.configDir)` in the Hammerspoon console to find it.
3. Add this line to `init.js` in that folder (create the file if it doesn't exist):

   ```js
   require("./gladkey-yo.js")
   ```

4. Grant the permissions Hammerspoon asks for: Accessibility (to watch keystrokes) and the separate event-posting permission (to send the `ё`). Without the second one, the replacement is silently dropped.
5. Reload Hammerspoon.

**What it does**

- `що → щё`, `Що → Щё`, `ЩО → ЩЁ`.
- It only runs while the active input source's ID contains `gladkey`. To check yours, switch to the layout and run `console.log(hs.keycodes.currentSourceID())`. If it doesn't contain `gladkey`, change `SOURCE_MATCH` at the top of the script.
- To undo a replacement, press Backspace and type `о` again; it stays `о`.
- In password fields and anywhere else macOS Secure Input is on, Hammerspoon can't see keystrokes, so you'll just get `що`.
- `ё` is still on the Option layer if you need it after something other than `щ`.


## Installation

The setup above is macOS-specific (Karabiner-Elements, Ukelele, the Option layer, Hammerspoon). Equivalents for Linux (XKB) and Windows (e.g. MSKLC or AutoHotkey) would be welcome. Pull requests and issues are open.

> [!NOTE]
> The macOS installer `mac/Gladkey.dmg` installs a version of the layout with **QWERTY ⌘ shortcuts** (similar to the native *Dvorak + QWERTY ⌘* layout). Additionally, because the layout emits no characters in the `[A-Za-z]` range, its Control shortcuts work based on the hardware (QWERTY) keys, so Terminal hotkeys like `^C` to interrupt the running process work as expected.


## How to practice

Practicing typing in Russian is not quite like practicing in English. For one, most typing trainers just have you type either nonsense words at the beginning (which is motivationally difficult) or only ever give you words in their dictionary form (which is not representative of the language). If you only get fast at typing dictionary forms, you'll be woefully underprepared for real-world Russian.

You need real sentences, but Monkeytype quotes are often too literary or long.

I recommend [Type-Fu](https://type-fu.com/) for getting used to the layout. I have included the following files for use with Type-Fu:

- A layout file, with the Option layer
- The top 2k words from the AKL.gg Russian corpus (not normalized to dictionary forms!)
- A quotes file, with all the Russian Monkeytype quotes, and all punctuation converted to finger-friendly variants: `«»` → `"`, `—` → `-`. Some quotes are very long and literary, though, and many are translations of English aphorisms

I've also included a [Tampermonkey](https://www.tampermonkey.net) userscript that modifies [Monkeytype](https://monkeytype.com) so that when you set the keyboard to emulate the JCUKEN layout, the site remaps the keys *and the keymap* to Gladkey, so you don't need to install anything or spin up a local instance of Monkeytype.

Finally, I recommend [this typing practice Chrome extension](https://chromewebstore.google.com/detail/typing-practice/jmelinmnnkfanophcakljpmanhhndcgj). One undocumented but very helpful feature is that it treats `«»` like `"` and all hyphen-like characters like `-`, so you don't actually have to agonize over proper punctuation.

Some good sites to practice on (that aren't dominated by political news) are:

- https://lifehacker.ru/
- https://knife.media/
- https://34travel.me/
- https://nplus1.ru/
- https://t-j.ru/
- https://vc.ru/
