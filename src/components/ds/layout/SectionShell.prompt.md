Wrap every page section in `SectionShell` — never hand-roll section padding or a container.

```jsx
<SectionShell ground="dark" rhythm="open" grid>…</SectionShell>
<SectionShell ground="light" rhythm="standard" seam>…</SectionShell>
<SectionShell ground="alt" rhythm="tight">…</SectionShell>
```

Rhythm is the composition: give a page one `open` beat, mostly `standard`, and `tight` only where a section is a continuation of the one above it.

