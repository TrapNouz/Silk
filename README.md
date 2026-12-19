# Silk

![Silk in Zen Browser: see-through search bar and sidebar, with a neon outline around a tab](assets/showcase.png)

Smooth motion for every button in Zen Browser: items grow on hover while a shining outline travels around them, squeeze when pressed and ease back when released. Highlights fade in quickly and out slowly, the search bar pops out when it opens, new tabs drop into place, and new pages slide down into view.

Covers toolbar, sidebar, space, extension and Library buttons, address bar icons, tabs and their close buttons, toggles, menus and window controls. The mod turns itself off when your system asks for reduced motion.

Made for and tested on Zen 1.26b (Windows 11).

The picture above uses the Neon outline; the default is softer. Zen's settings window is animated too.

## Install with Sine

1. Install [Sine](https://github.com/CosmoCreeper/Sine).
2. In the Sine settings, add this repository: `TrapNouz/Silk`.

The web page animations are included. Sine cannot style websites in current Zen versions, so a small script (`silk.uc.js`) loads `pages.css` instead. Sine runs scripts only for mods from its store. The same script animates right-click menus and adds the light blur behind menus. If you add this repository by hand, everything else works, and `Install.cmd -PagesOnly` adds the web page animations. The menu parts then need the Sine setting "Enable installing JS from unofficial sources", which applies to every mod you add by hand.

If you used Silk as a normal Zen mod before installing Sine, remove that copy first. Sine may list it without its files, and then it does nothing.

## Install without Sine (Windows)

1. Download this repository and double-click `Install.cmd`.
2. Restart Zen, then open Settings > Zen Mods.

The installer adds the mod to the Zen profile in use. Zen mods cannot style web pages, so it also adds `pages.css` to `chrome/userContent.css` and turns on the preference that loads it, in `user.js`. Anything already in those files is kept. To remove everything, run `Install.cmd -Uninstall`.

Use one method or the other, not both.

## Web pages

While a page loads, its headings, text and pictures drop into place piece by piece. Results on Google, Bing, DuckDuckGo, Brave Search, Ecosia, Startpage and YouTube appear one after another. Only the first few seconds are animated, so chats and live feeds stay still. Google, Ecosia and Startpage have not been tested yet.

## Settings

- **Animation for menus, panels and search bar:** Pop, Glide, Bloom, Bounce, Swing, Stretch, Sweep, Twirl or Fade. Closing plays the same animation backwards.
- **Animation for new pages:** Drop, or any of the styles above except Pop
- **Animation while websites load:** Piece by piece, Fade the whole page or Off
- **Animation speed:** Normal, Fast or Relaxed
- **Press and hover strength:** Normal, Subtle or Playful
- **Don't enlarge icons on hover**
- **Outline glow:** Soft, Neon or Extra bright neon
- **Outline colour:** Match theme, White, Blue, Cyan, Green, Gold, Orange, Red, Pink, Purple or Rainbow
- **Hide the outline that travels around items on hover**
- **See-through blur level:** Normal, Clearer, More frosted or Off
- **Menus and panels:** Clear glass with a light blur, Windows blur (hazier, set by Windows) or Solid
- **Search bar glass colour:** Match theme, Light or Black
- **Working with other mods:**
  - Automatic adjusts itself while Transparent Zen is on, so effects are not applied twice.
  - "Let other mods control backgrounds and pages" leaves blur, backgrounds, tab colours and page motion to other mods and keeps only buttons, outline, menus, search bar and tab motion. Use it when another theme mod looks wrong.
  - "Silk always wins" turns the adjustments off.

## Credits

Made by TrapNouz with Claude (AI).
