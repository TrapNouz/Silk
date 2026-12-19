# Zen Animations

![Search bar with see-through blur](assets/search-blur.png)

Smooth motion for every button in Zen Browser: items grow on hover while a neon outline travels around them, squeeze when pressed and ease back when released. Highlights fade in quickly and out slowly, the search bar pops out when it opens, new tabs drop into place, and new pages slide down into view.

Covers toolbar, sidebar, space, extension and Library buttons, address bar icons, tabs and their close buttons, toggles, menus and window controls. The mod turns itself off when your system asks for reduced motion.

Made for and tested on Zen 1.26b (Windows 11).

<img src="assets/neon-outline.png" width="320" alt="Neon outline around buttons and tabs">

## Install with Sine

1. Install [Sine](https://github.com/CosmoCreeper/Sine).
2. In the Sine settings, add this repository: `TrapNouz/zen-animations`.

Sine also loads the web page animations, so nothing else is needed.

## Install without Sine (Windows)

1. Download this repository and double-click `Install.cmd`.
2. Restart Zen, then open Settings > Zen Mods.

The installer adds the mod to the Zen profile in use. Zen mods cannot style web pages, so it also adds `pages.css` to `chrome/userContent.css` and turns on the preference that loads it, in `user.js`. Anything already in those files is kept. To remove everything, run `Install.cmd -Uninstall`.

Use one method or the other, not both.

## Web pages

Pages fade in, and results on Google, Bing, DuckDuckGo, Brave Search, Ecosia, Startpage and YouTube appear one after another. Google, Ecosia and Startpage have not been tested yet.

## Settings

- **Animation for menus, panels and search bar:** Pop, Glide, Bloom, Bounce, Swing, Stretch, Sweep, Twirl or Fade. Closing plays the same animation backwards.
- **Animation for new pages:** Drop, or any of the styles above except Pop
- **Animation speed:** Normal, Fast or Relaxed
- **Press and hover strength:** Normal, Subtle or Playful
- **Don't enlarge icons on hover**
- **Hide the outline that travels around items on hover**
- **See-through blur level:** Normal, Clearer, More frosted or Off
- **Pop out whole panels:** solid background instead of blur
- **Search bar glass colour:** Match theme, Light or Black
- **Working with other mods:**
  - Automatic adjusts itself while Transparent Zen is on, so effects are not applied twice.
  - "Let other mods control backgrounds and pages" leaves blur, backgrounds, tab colours and page motion to other mods and keeps only buttons, outline, menus, search bar and tab motion. Use it when another theme mod looks wrong.
  - "Zen Animations always wins" turns the adjustments off.

## Credits

Made by TrapNouz with Claude (AI).
