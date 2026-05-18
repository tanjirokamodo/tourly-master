# Recording the README hero GIF

A 15–20 second screen capture is the single most impactful addition to the
README. Recruiters and engineers see the visual before they decide whether to
clone or scroll on.

## What to record (a 18-second script)

| Time | Action | Why |
| --- | --- | --- |
| 0:00 | Home page hero loads | Establishing shot — title, tagline, CTA |
| 0:02 | Scroll past the search bar to the value props | Shows the design system breathing |
| 0:04 | Continue to the popular destinations | Confirms multi-section depth |
| 0:06 | Click "View all tours" → catalogue page | Demonstrates real navigation |
| 0:09 | Click "Asia" filter chip → results narrow to 3 | URL-state filter, the killer feature |
| 0:12 | Click into "Kyoto Temple Loop" → detail page | Shows the SSG detail page |
| 0:15 | Toggle dark mode in the header | Reveals the whole site flips |
| 0:18 | End | |

Keep it tight. **Edit out any loading delays.** A jumpy demo reads as slow.

## Tools

- **macOS**: built-in `Cmd+Shift+5`, or [Kap](https://getkap.co/).
- **Windows**: [ScreenToGif](https://www.screentogif.com/) (free, native GIF export).
- **Cross-platform**: [LICEcap](https://www.cockos.com/licecap/) for GIFs;
  [Loom](https://loom.com) for hosted video.

## Export settings

- **Format**: GIF (autoplays in GitHub README) or MP4 (smaller, but needs a
  poster image to autoplay).
- **Resolution**: 1280×720 max. Anything larger inflates the file without
  improving readability in a README.
- **Frame rate**: 15–20 fps. Higher is wasted bandwidth.
- **Target size**: under 5 MB. GitHub previews struggle beyond that. Use
  [gifski](https://gif.ski/) to compress; expect 70–80% size reduction over
  default exports.

## Where it goes

Save the file as `docs/media/hero.gif` and reference from the README:

```markdown
![Tourly demo](./docs/media/hero.gif)
```

The README hero block is reserved for this asset — see the top of
[`README.md`](../README.md).

## Tip

Record at 2× speed in normal use, then export at 1× — that way the demo runs
visibly faster than reality and feels snappy.
