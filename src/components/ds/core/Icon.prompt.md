Use `Icon` for every glyph. Never hand-roll SVG, never use emoji.

```jsx
<Icon name="target" size={20}/>
<IconTile name="file-pen"/>
```

Color comes from `currentColor` — default `--text-secondary`, gold only when the icon is the single accent in its block. Intentional addition (see readme): the source provided no icon files, so this wraps Lucide from CDN.

