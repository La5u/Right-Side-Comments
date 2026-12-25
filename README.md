# Right Side Comments

Move YouTube comments to the right sidebar on watch pages.

- Chrome: https://chromewebstore.google.com/detail/right-side-commments/dbbdaiekbopmfbjdchgggfeabapnacnh
- Edge: https://microsoftedge.microsoft.com/addons/detail/ijamadlnojogehkdlgpgmhohcffpofld
- Firefox: https://addons.mozilla.org/en-US/firefox/addon/right-side-comments/
- GitHub: https://github.com/La5u/Right-Side-Comments

## Behavior

- `Extension`: turn the whole extension on/off (Ctrl+Shift+Y).
- `Sidebar`: choose between the custom right-side comments layout, the built-in panel, or disabled.
- `Related videos`: show them in the sidebar, as a grid below the description (needs the comments sidebar and a window wide enough for two columns), or hide them.
- `Expand description`: expand when the extension is enabled; collapse when disabled.
- `Fullscreen comments`: use YouTube's fullscreen comments button while fullscreen is active.
- `Hide scrollbar`: hide scrollbars on the comments area. Supports inner (comments section) and outer (entire sidebar) scrollbars separately.

## Advanced

- `Drag to resize`: adds a grip next to the video for resizing the comments (15-40%) in both `Default` and `Built-in` sidebar modes. Turning it off keeps the width; `Reset` restores the default.
- `Compact comments`: tighter comment spacing.
- `Fixed height`: keeps the comments box the same height while comments load. Turn it off to shrink the box when there are few comments.
- `Hide side margins`: remove spacing on the left and right sides of the video.

## Defaults

- `extensionEnabled: true`
- `sidebarMode: "default"`
- `autoExpand: true`
- `relatedMode: "sidebar"`
- `innerScrollbar: true`
- `outerScrollbar: false`
- `fullscreenComments: false`
- `compactMargins: true`
- `staticCommentBox: true`
- `resizeGrip: false`
- `commentsWidth: null`
- `hideSideMargins: false`

## Shortcut

- Windows: `Ctrl+Shift+Y`
- macOS: `Command+Shift+Y`
- Linux: `Ctrl+Shift+U`
## Local Development
1. run ./build.sh (version)
2. load the zipped folder

## Todo

- Add an in-page toggle to the YouTube comments header for switching between the right sidebar and the normal comments position.
