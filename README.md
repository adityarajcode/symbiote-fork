# Symbiote

A Venom-inspired dark mode toggle that takes over your page.

I made this for [my portfolio](https://vishalkaithoju.com/). Click the toggle and the symbiote spreads across the screen, turning the page dark as it moves. Posted it on X, people liked it, so I’m sharing the code for anyone who wants to use it on their own site.

[![Black tendrils spread from the theme button across my portfolio, then pull back to reveal light mode.](https://raw.githubusercontent.com/vishalx0707/symbiote/main/assets/preview.gif)][video]

[Live demo](https://vishalkaithoju.com/) · [Download MP4 (1080p, 60 fps)][video]

[video]: https://raw.githubusercontent.com/vishalx0707/symbiote/main/assets/Venom-X-1080p60.mp4

Try the sun or moon button in the top-right corner.

## Use it on your site

### npm

The package is an ES module with TypeScript declarations and no runtime dependencies. Once published, install it with the following command.

```sh
npm install symbiote-toggle
```

Before the first release, run `npm pack` in a checkout and install the resulting file in your app with `npm install /path/to/symbiote-toggle-1.0.0.tgz`.

```js
import { symbiote } from 'symbiote-toggle'

// Run in the browser after the button mounts.
const theme = symbiote('#theme')
// Call theme.destroy() when the button unmounts.
```

Use the button and theme styles below with either installation method.

### Plain HTML

Save [symbiote.js](https://raw.githubusercontent.com/vishalx0707/symbiote/main/symbiote.js) next to your HTML file. It’s a single JavaScript module with no dependencies.

```html
<style>
  :root { color-scheme: light; --paper: #fff; --ink: #141414; }
  :root[data-theme="dark"] { color-scheme: dark; --paper: #0a0a0a; --ink: #fafafa; }
  body { background: var(--paper); color: var(--ink); }
</style>

<button id="theme" type="button">Dark mode</button>

<script type="module">
  import { symbiote } from './symbiote.js'
  symbiote('#theme')
</script>
```

Click again mid-animation to reverse it. Symbiote sets `aria-pressed` on your button immediately and updates `data-theme` on `<html>` when the animation finishes. Your CSS controls the final colors.

For a styled sun and moon switch, see [index.html](https://github.com/vishalx0707/symbiote/blob/main/index.html).

## Already have a dark theme?

Pass your existing button or its CSS selector. Here’s an example for a site that uses a `.dark` class.

```js
import { symbiote } from './symbiote.js'

const theme = symbiote('#theme', {
  darkClass: 'dark',
  storageKey: 'site-theme',
  duration: 1400
})

// When you unmount the button
// theme.destroy()
```

| Option | Default | What it does |
| --- | --- | --- |
| `darkClass` | `null` | Also toggles a class on `<html>`. |
| `storageKey` | `'symbiote-theme'` | Remembers the choice across visits and tabs. Set to `null` to disable storage. |
| `duration` | Automatic | Time in milliseconds. The default is shorter on phones. Set to `0` for an instant switch. |

The saved choice wins on load. Otherwise the toggle reads your existing `data-theme` or configured dark class and defaults to light. Use `theme.toggle()` to switch from code.

## How it works

Two temporary canvases share one moving outline. One inverts the page inside the outline. The other draws the branching strands along its edge. When they finish, your CSS takes over and both canvases disappear.

Images, videos, and canvases keep their colors during the sweep. Add `data-symbiote-ignore` to any other artwork you want to protect. The effect works best with contrasting light and dark backgrounds. Custom colors can shift slightly as your theme takes over.

With reduced motion enabled, the theme switches instantly. Scrolling, resizing, or leaving the tab during the animation finishes the switch immediately.

## Run and deploy the demo

From the repository folder, run `python3 -m http.server 3000` and open [localhost:3000](http://localhost:3000/).

To deploy on Vercel or another static host, use Node.js 24, install with `npm ci`, build with `npm run build` and serve `dist/`. The demo uses relative paths and works under a subdirectory. To preview the build locally, run `python3 -m http.server 3000 --directory dist`.

See [Contributing](https://github.com/vishalx0707/symbiote/blob/main/CONTRIBUTING.md) for browser tests and release instructions.

## License

The code is available under the [MIT License](https://github.com/vishalx0707/symbiote/blob/main/LICENSE). The preview GIF and video are for demonstration only.
