# react-clok

## 1.4.0

### Minor Changes

- 97189fd: Remove Emotion, so the package no longer has any dependencies

  - Fix a hydration error when a clock is used directly in a server component, for example in the Next.js App Router
  - Reduce the size from about 13 KB to 3.3 KB, minified and gzipped
  - The clocks look the same, and all props work the same
  - The styles are now inline. If your stylesheet overrides the layout of a clock with a specific selector, such as `.page .my-clock { display: grid }`, use the `style` prop or `!important` instead

## 1.3.0

### Minor Changes

- ec956aa: Make the clocks easier to theme

  - Add `color` to set the color of every part of a clock at once
  - Add `frame.background` to the analog clock
  - Add `show` to the hands and the center of the analog clock
  - Add `segment` to share settings between the hours, minutes and seconds of the digital clock

- 0419d1e: Add time options and more ways to customize the clocks

  - Add `timeZone` to show the time in another time zone
  - Add `value` to show a fixed time
  - Add `hour12` to show AM and PM on the digital clock, and `period` to style them
  - Pass `ref` and attributes such as `className` and `style` to the root element
  - Support percentage sizes, such as `frame={{ size: "100%" }}`, on the analog clock
  - Export the `AnalogClockProps` and `DigitalClockProps` types

### Patch Changes

- 7ed44ab: Fix sizing, accessibility and server rendering

  - Include borders in the size of both clocks, so they are the same size with or without a CSS reset. Without a reset, clocks get slightly smaller: the default analog clock goes from 312px to 300px
  - Scale the default border and numbers of the analog clock with its size
  - Support `separator.show`, which was documented but had no effect
  - Make `secondSegment.show` optional
  - Give screen readers the current time as text
  - Leave the time blank until the clock is mounted, instead of showing 00:00:00

## 1.2.0

### Minor Changes

- 8748470: Refine the default look of the analog clock with slimmer hands and marks, shorter hands and smaller numbers

## 1.1.0

### Minor Changes

- Support React 19 and fix clock rendering

  - Allow React 19, and make the `@types/react` peer dependency optional
  - Show the current time on mount instead of 00:00:00 for the first second
  - Treat numeric sizes, such as `size: 250`, as pixels
  - Apply `mark.locale`, which takes priority over the top-level `locale`
  - Keep secondary marks visible when only their color or width is set
  - Stop adding CSS rules to the page every time the hands move
  - Stop rendering styling props as HTML attributes
