# react-clok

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
