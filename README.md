# Gladkey (Гладкий)

An alternative keyboard layout for typing Russian on a standard row-staggered keyboard.

*Гладкий* means "smooth" (describing a surface). Well, it's not exactly like glide typing on a гладкий smartphone screen, but I'd like to think this layout makes typing Russian a little less effortful!

## The layout

```
 у а я ь ж   щ . д м г х ц
  и о е с з   л н т к в б
   ы э ф й ю   , р ш ч п
                  ␣
```

<img width="492" height="176" alt="gladkey-heat" src="https://github.com/user-attachments/assets/aa5baf74-a9b1-4465-b2b9-2d5345a1da4f" />

**0.997% SFBs** with no alt fingerings, and **0.870%** with just a couple of them. Scissors and redirects are very low, and both `.` and `,` are present on the base layer.

## Comparison

Gladkey compares quite favorably to the other published Russian layouts on [AKL.gg](https://akl.gg) as of December 2026. Note that *none of the other layouts have punctuation in the three letter rows*, with the exception of JCUKEN (the standard ЙЦУКЕН layout), which has one key reserved for punctuation: the bottom-right pinky key types `.` and, with Shift, `,`.

Layouts not intended for standard row-staggered keyboards are excluded from this table. ↓ means lower is better and ↑ means higher is better. **Bold** marks the best value in each column.

| Layout | Has `.`? | Has `,`? | Vowel hand | SFB% ↓ | SFS% ↓ | Inroll2 ↑ | Red% ↓ | Weak Red% ↓ | Stretch ↓ | Scissor ↓ |
|---|:---:|:---:|:---:|---:|---:|---:|---:|---:|---:|---:|
| gladkey (with alts) | yes | yes | left | 0.87 | 8.74 | 26.28 | 3.31 | **0.01** | 6.29 | 3.09 |
| gladkey (no alts) | yes | yes | left | 1.00 | 8.76 | **26.40** | 3.20 | **0.01** | 6.08 | **2.90** |
| [folia_ru](https://akl.gg/#.gQC6MDFNMkNaQVFHUzc3WURSUlhGNzNCS05FNEg) | no | no | right | **0.82** | 7.42 | 25.25 | 8.05 | 0.31 | 5.86 | 13.07 |
| [zanda_ru](https://akl.gg/#.gQC6MDFNMkNaUjZNUktXWkU1WkhaOEI4QTdNNjM) | no | no | right | **0.82** | 7.47 | 23.19 | 7.36 | 0.34 | 5.79 | 9.23 |
| [zushi](https://akl.gg/#.gQC6MDFNMkNaUjlSSkQ0QkJWOFY5MDJWMzkxOTQ) | no | no | left | 1.01 | 8.42 | 16.17 | **2.58** | 1.50 | 4.26 | 11.65 |
| [jupiter](https://akl.gg/#.gQC6MDFNMkNaREQ4RVJHV01WQUZKTlYyOEVOSk0) | no | no | left | 1.16 | 6.86 | 23.86 | 6.81 | 0.16 | 7.26 | 8.57 |
| [callisto_alt](https://akl.gg/#.gQC6MDFNMkNaNlgwQjRGQ04xNUQwOE04UkI0RFE) | no | no | left | 1.24 | **6.73** | 22.53 | 7.06 | 0.16 | 6.77 | 8.29 |
| [kharlamak](https://akl.gg/#.gQC6MDFNMkNaREZQUkYyTlpQWjk3NjAwSjY2Slg) | no | no | left | 1.55 | 8.63 | 19.15 | 3.17 | 0.09 | **3.50** | 11.43 |
| [JCUKEN](https://akl.gg/#.gQC6MDFNMkNaREFGVkM1M0gzOERZM1ROTThIUkY) | no | Shift + `.` | mixed | 19.76 | 18.70 | 13.42 | 6.72 | 0.20 | 10.88 | 25.69 |

> [!NOTE]
> Both Gladkey rows use the modified fingermap described under "Fingermap" below, so some alt fingering is baked in. Only the first row also applies the alt fingerings listed in "Alt fingerings" below. The stats for all layouts besides Gladkey reflect the standard fingermap (as published on AKL.gg).
>
> A further modification involves using the thumb on the `V` key (described below), but the stats above do not reflect this mod.

Gladkey leads on inroll2, weak redirects and scissors. Its SFB is third-lowest either way, behind folia_ru and zanda_ru, and leads the pack among layouts with vowels on the left hand.

On the other hand, its SFS is the highest of the modern layouts, and stretch is mid-pack. For me, that is an acceptable tradeoff for low scissors, low row jumps, and having punctuation on the base layer. 

### On stretches specifically

AKL.gg describes a stretch as

> a horizontal reach between two fingers on the same hand, most noticeable between the index and middle fingers.

Gladkey's stretches come mostly from the inner index columns. `л`, the 10th most frequent letter, is on `H`, and `G` types `з`, which is only the 19th most frequent, though it appears in many common words like `из` and `за`. 

If you strongly object to common letters on `G` and `H`, this layout isn't for you.

With `ь` on the left middle finger, that letter also contributes to the stretch metric. In practice, I think the left index finger may be more natural, but specifying alt fingerings for `е_ь` and `а_ь` could make the layout harder to learn. I'll only be able to know once I become reasonably fast at typing on it.

Nine of the 11 most frequent letters are on the home row, and moving `з` or `л` off it brings back row jumps. On both Kharlamak and Zushi, the two layouts with the lowest stretch, `д` is on `O` and `л` is on `,`, so the common word `для` begins with a full scissor: ring finger on the top row, middle finger on the bottom row. On Gladkey the same bigram costs a stretch but no scissor.

In the top 15 stretch bigrams and top 15 stretch skipgrams, the only pair that combines an off-core right pinky key (`х б ц`) with a non-index finger is `кц`, which comes almost entirely from words like `функция`.

Swapping `з` and `ф` lowered stretch but raised left-index finger speed, because words like `жизнь` and `езжу` now involve a same-finger row jump. 


## Layers, symbols & dead keys

<img width="682" height="250" alt="gladkey-typefu" src="https://github.com/user-attachments/assets/2fd06a0d-98ca-4a09-9257-6caece7bdcb4" />

### Number row

```
Shifted:    ~ ! @ № ; % : * ₽ ( ) _ +
Base:       ` 1 2 3 4 5 6 7 8 9 0 " =
```

### Layers of the letter rows

- `D` key: Base → `еЕ`, Option → `ёЁ`
- `R` key: Base → `ьЬ`, Option → `ъЪ`
- `N` key: Base → `,`, Shift → `-` (*что-то*), Option → `—` (*я — врач*)
- `U` key: Base → `.`, Shift → `?`, Option → `«`, Option+Shift → `»`
- `-` key: Base → `"`, Shift → `_`, Option → `'`

Gladkey is designed for typing Russian prose. Symbols used mainly in code aren't included; switch to your English layout for those, as many Russian-speaking programmers already do.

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

In particular, while the very common clusters `стр ств` are pretty typeable on most alt layouts, putting both `с` and `з` on the vowel hand additionally breaks up the worst clusters: `дст`, `встр`, `взгл`, `здр`.

In fact, among consonant-consonant bigrams, the only common ones that require a row jump are `др` and `гр`, which follow the shape of the hand. The other CC bigrams that involve a row jump are orders of magnitude less common.

### Fingermap

Gladkey uses the NokWTS fingermap with one modification: on the bottom-left, the left middle finger takes `X` rather than the left ring finger (an angle-mod variant: pinky, middle, index, index, index).

<img width="2340" height="1472" alt="gladkey-fingermap" src="https://github.com/user-attachments/assets/a974fab1-0b93-412b-af3e-f0c17a4881ad" />

Colors show fingers. Split-colored keys (`ь`, `с`, `ю`) have an alt fingering.

What's going on with `ю`? (Pun intended.) For more on that, see "Alt fingerings" and "Caps Lock → QWERTY B" below.

### Alt fingerings

The main alt fingerings are `йс` (index-middle) and `ья` (index-middle, with `ь` on the index finger as in standard touch typing). The alts involving `ю` (`аю`, `ею`, `ою`, `яю`) come from the Caps Lock remap described below. Together, all the alt fingerings account for about 0.15% of keypresses.

Bonus: Due to the way that `ь`, `й`, and `ю` behave in Russian, these alt fingerings are all unidirectional.

I did not define an alt fingering for the uncommon bigram `юй`, but there are two options: pinky-index (see "Caps Lock → QWERTY B") or index-middle.

### Left thumb → QWERTY `V`?

If the `й` stretch bothers you and you type Space with your right thumb, one unconventional option is to use your left thumb for that key, which makes `йс` and all the `_й` bigrams easier. It's not an absolute game-changer in terms of the stats, but it may meaningfully improve typing comfort.

However, if you do this, you will need to use the Caps Lock mod described in the next section and exclusively use Caps Lock for `ю`.

## Additional modifications

These aren't reflected in the layout diagram. The Caps Lock mod requires additional setup. The `щё` mod is baked into the Ukelele file for Mac, but you will need to set something up at the OS level for Windows (e.g., via AutoHotkey) and Linux (e.g., via an event-interception rule).

### Caps Lock → QWERTY `B`

I recommend using [Karabiner-Elements](https://karabiner-elements.pqrs.org/) to map Caps Lock to the physical B key. This gives you two ways to type `ю`: the conventional way with the index finger for `ию ую`, and an alternative with the pinky for `аю ею ою яю`.

Why do this? After typing `а о я е` with the ring or middle finger, it's not possible to comfortably stretch to press `ю` with the index finger, while the pinky is practically already over the Caps Lock key.

I originally started using this for typing in English (on my current layout, it types `v`), and it turns out that with this particular vowel layout, `ю` occurs at just the right frequency and in the right combinations to make this enhancement worthwhile.

### Typing `щё`

`щё` is somewhat similar to `qu` in English: `q` is rare but always followed by `u`. While other letters can and do follow `щ` in Russian, `щё` is both common and difficult to type on this layout, since reaching up to the `Y` key with the index finger takes your thumb far away from the Option key to type `ё`.

Sure, you could just type `е`, but as a learner of Russian, this is a huge pet peeve of mine, especially in participles, where the stress may not be obvious (`-щённый` vs `-щенный`).

Meanwhile, the bigram `що` is practically nonexistent in ordinary Russian text, so it is a good candidate for a dead-key substitution. It is also phonetically transparent: `щё` is pronounced identically to `що`, so typing `що` preserves the sequence's pronunciation while the dead-key operation outputs the correct spelling.

The included macOS layout, made in [Ukelele](https://software.sil.org/ukelele/), includes the following two dead-key states:

- Pressing `щ` triggers the state `що → щё`, with `щ` as its terminator. In this state, pressing `о` outputs `щё`.
- Pressing `Щ` triggers the state `Що → Щё`, with `Щ` as its terminator. In this state, pressing `о` outputs `Щё`, and pressing `О` outputs `ЩЁ`.

Pressing any other key after `щ` or `Щ` outputs the letter normally, followed by that key. This makes `щё` considerably easier to type without using another key or layer.


## Platforms

The setup above is macOS-specific (Karabiner-Elements, Ukelele, the Option layer). Equivalents for Linux (XKB) and Windows (e.g. MSKLC or AutoHotkey) would be welcome. Pull requests and issues are open.
