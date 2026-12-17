# Save Point

**A gentle place to pause.** Game suggestions by mood, habits for healthy play, con survival tips, and mental health resources for players.

🌐 **Live site:** https://clarkngo.github.io/save-point/

## What's here

- **How are you feeling?** Pick a mood (unwind, lonely, carrying something heavy, can't focus, need a win, want to create, want to move) and get game suggestions. Filter by how much time you have and how emotionally heavy you want it. Every game lists content notes. Filtered views are shareable (the filters live in the URL).
- **Play well:** practical habits for keeping gaming good for you.
- **At the con:** survival tips for PAX and other big shows.
- **Resources:** crisis lines and support organizations.

## Inspiration

This project is inspired by [Take This](https://www.takethis.org), a nonprofit working on mental health in the games industry and community. Save Point is an independent volunteer project and is **not affiliated with or endorsed by Take This**. If you want to support this work, consider [supporting them](https://www.takethis.org).

## Run it locally

It's plain HTML, CSS and JavaScript: no build step.

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Project layout

```
index.html            the whole site
assets/css/styles.css styles (light + dark mode)
assets/js/games.js    game list and moods: edit this to add games
assets/js/app.js      mood picker and filters
```

## Contributing

Game suggestions are very welcome. See [CONTRIBUTING.md](CONTRIBUTING.md), or [open a suggestion](https://github.com/clarkngo/save-point/issues/new?template=suggest-a-game.yml).

## Not medical advice

Nothing on this site is medical advice. If you're struggling, please reach out to a professional or a crisis line. In the US, call or text **988**. Elsewhere, see [findahelpline.com](https://findahelpline.com).

## License

Code is released under the [MIT License](LICENSE). Written content (game descriptions, tips) is shared under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Game names and artwork belong to their respective owners; artwork is official store or publisher art (Steam, Nintendo, Minecraft.net) loaded from those sites, not hosted in this repo.
