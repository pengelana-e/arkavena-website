Use `ImageSlot` anywhere a real project photograph belongs. Never generate or fake a photograph — declare a slot instead.

```jsx
<ImageSlot name="HERO_PROJECT_IMAGE" ratio="21:9" ratioMobile="4:5" focal="62% 44%"
  overlay="strong" intent="Site activity mid-build, real Surabaya rooflines behind">
  {heroContent}
</ImageSlot>
```

Register every new slot in `imagery.md` with intent, ratio, focal point, overlay, and mobile behaviour. When the real photo arrives, add `src` — nothing else changes.

