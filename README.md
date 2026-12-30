# jarvisar.com

A simple list of my web apps and games that are deployed right now. Visit [jarvisar.com](https://jarvisar.com/) to see it.

Plain HTML and CSS with no build step. The look matches SVGmap and City Model, and it follows the system light or dark mode.

Each row on the home page opens the project itself. `Details` opens a page about it in `projects/`, with pictures, features, and controls. `projects/projects.css` styles these pages, and `projects/gallery.js` opens their pictures in a viewer.

Enter **Up Up Down Down Left Right Left Right B A**, or tap the top-left icon 2 times within four seconds, to unlock gravity. The page breaks apart and falls. Drag and throw the pieces (several at once on touch screens), click or tap empty space to blast nearby pieces away, use the arrow keys to change the direction of gravity, and try **Shake it up** or **Zero G** (also Space). Project links still work with a click or tap. Gravity also works on the project pages. **Restore**, **Escape**, or entering the code again sends every piece back to its place; press **Escape** twice to skip the animation.

`gravity.js` loads the locally vendored [Matter.js 0.20.0](https://github.com/liabru/matter-js/tree/0.20.0) only on activation. Its MIT license is in `vendor/MATTER-LICENSE.txt`; no CDN or build step is required. The animation pauses in background tabs and when the pieces settle. When reduced motion is requested, the motion is gentler and the collapse and return animations are skipped.

On devices with orientation sensors, tilt the device to steer gravity in portrait or landscape, and shake it to mix up the pieces. Allow motion and orientation access if the browser asks when unlocking the easter egg (requires HTTPS or localhost). Devices without sensor data, or with access denied, keep normal downward gravity. Pressing an arrow key turns off tilt steering until the next unlock. **Zero G** pauses gravity until switched off, and **Restore** stops listening to the sensors. Hard impacts trigger a short vibration on phones that support it.

## Adding a Project

1. Copy one of the `<li>` rows in `index.html` and update the link, name, description and host. Update the count in that section's heading too.
2. Save the project's `apple-touch-icon` to `icons/` at 80x80.
3. Add the URL to `sitemap.xml`.

## Adding a Project Page

1. Copy a folder in `projects/` and update the text, links, and pictures. In the `<head>`, update the title, description, canonical link, Open Graph tags, and structured data.
2. Save each picture as WebP at up to 1600 pixels wide, plus a copy 640 pixels wide ending in `-640`. The picture at the top also has a `-1080` copy.
3. Save `social.jpg` at 1200x630 for link previews, and `icon.png` at 128x128.
4. Add the `project` class and a `details` link to the row in `index.html`, and add the page to `sitemap.xml`.
5. When a page changes, update its `lastmod` in `sitemap.xml`.
