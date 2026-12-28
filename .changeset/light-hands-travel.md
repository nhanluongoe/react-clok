---
"react-clok": minor
---

Remove Emotion, so the package no longer has any dependencies

- Fix a hydration error when a clock is used directly in a server component, for example in the Next.js App Router
- Reduce the size from about 13 KB to 3.3 KB, minified and gzipped
- The clocks look the same, and all props work the same
- The styles are now inline. If your stylesheet overrides the layout of a clock with a specific selector, such as `.page .my-clock { display: grid }`, use the `style` prop or `!important` instead
