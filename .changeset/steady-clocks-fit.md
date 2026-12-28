---
"react-clok": patch
---

Fix sizing, accessibility and server rendering

- Include borders in the size of both clocks, so they are the same size with or without a CSS reset. Without a reset, clocks get slightly smaller: the default analog clock goes from 312px to 300px
- Scale the default border and numbers of the analog clock with its size
- Support `separator.show`, which was documented but had no effect
- Make `secondSegment.show` optional
- Give screen readers the current time as text
- Leave the time blank until the clock is mounted, instead of showing 00:00:00
