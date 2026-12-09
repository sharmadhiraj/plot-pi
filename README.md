# Plot π (Pi)

Each dot is one digit of π, placed on an evenly spaced Archimedean spiral and colored by its value.

**[Live demo](https://sharmadhiraj.github.io/plot-pi/)**

![Output](output.png)

## Use

Open the live demo, or serve the folder with any static server and open it:

```sh
python3 -m http.server
```

Hover a dot to see which digit it is and its decimal position.

## Controls

| Control | What it does |
|---|---|
| Digits | How many decimals to plot, 100 to 10,000 |
| Arm gap | Distance between spiral arms, relative to dot spacing |
| Dot size | Dot radius relative to dot spacing |
| Colors | Hue by digit, or one color |
| Highlight | Show only one digit, dim the rest |
| Download PNG | Save the current plot |

The settings are kept in the URL, so a link shares the exact plot, for example `?digits=3000&highlight=7`.

## How it works

- Start: the first decimal sits at the center (0, 0).
- Path: r = bθ, growing linearly outward, with dots at equal arc length.
- Plot: dot color is the digit value, hue = digit × 36°.

## Develop

```sh
node --test
```

## Migrating from 1.x

The page is now responsive and interactive, and the code is ES modules, so it must be served over http instead of opened as a file.

## License

MIT
