# Contributing to Save Point

Thanks for helping! The most useful contribution is a game suggestion with honest, specific content notes.

## Suggesting a game

The easiest way is to [open a "Suggest a game" issue](https://github.com/clarkngo/save-point/issues/new?template=suggest-a-game.yml).

If you'd rather open a pull request, add an entry to `assets/js/games.js`:

```js
{
  title: "Game Title",
  year: 2024,
  platforms: "PC, Switch",
  art: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/<appid>/header.jpg", // optional
  moods: ["unwind", "win"],     // see MOODS at the top of games.js
  session: "bite",              // "bite" | "short" | "long"
  intensity: "gentle",          // "gentle" | "moderate" | "heavy" (emotional weight, not difficulty)
  why: "One or two sentences, in your own words, about why it helps.",
  notes: ["Specific content note", "Another one"]
}
```

## Guidelines

- **Played it yourself.** Describe what it's like to play, not what the store page says.
- **Be specific with content notes.** "Death of a parent" is more useful than "sad".
- **Be careful with claims.** Don't say a game "treats" or "cures" anything. Games can help people feel better; they aren't therapy.
- **No diagnosis language for players.** Describe what a game is about, not who "should" play it.
- **Kindness first.** This project is meant to be a safe space. Be gentle in issues and reviews.

## Resources

If you suggest a mental health resource, please link to the organization's own site and double-check phone numbers.

## Updating the site

When you change CSS or JS, bump the `?v=` number on the asset links in `index.html` so browsers fetch the new files instead of a cached copy.
