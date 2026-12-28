# [react-clok](https://react-clok.vercel.app)

Simple and customizable analog and digital clock component for React applications.

## Installation

```bash
npm install react-clok
# or
yarn add react-clok
```

## Usage

```tsx
import { AnalogClock, DigitalClock } from "react-clok";

const App = () => (
  <>
    <AnalogClock />
    <DigitalClock />
  </>
);
```

### World clock

```tsx
<AnalogClock timeZone="Asia/Tokyo" />
<DigitalClock timeZone="America/New_York" hour12 />
```

### Theme

```tsx
<AnalogClock
  color="white"
  frame={{ background: "#1e293b" }}
  secondHand={{ color: "tomato" }}
/>
<DigitalClock color="tomato" segment={{ size: 40, width: 4 }} />
```

Use `color="currentColor"` to follow the text color of the page, for example in dark mode.

### Fixed time

```tsx
<AnalogClock value={new Date(2024, 0, 1, 10, 8, 30)} />
```

### Responsive size

```tsx
<div style={{ width: "50vw" }}>
  <AnalogClock frame={{ size: "100%" }} />
</div>
```

## Props
> [!NOTE]
> These props are all optional. If you don't provide any props, the clock will be rendered with the default configuration.

Both clocks also accept a `ref` and the attributes of a `<time>` element, such as `className`, `style` and `id`.

### Analog clock

<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Default value</th>
      <th>Note</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>timeZone</td>
      <td>
        <pre>
string
        </pre>
      </td>
      <td>
        <pre>
the user's time zone
        </pre>
      </td>
      <td>An IANA time zone, such as <code>Asia/Tokyo</code></td>
    </tr>
    <tr>
      <td>value</td>
      <td>
        <pre>
Date | number
        </pre>
      </td>
      <td>
        <pre>
the current time
        </pre>
      </td>
      <td>A fixed time to show instead of the current time. With a <code>timeZone</code>, it is also rendered on the server</td>
    </tr>
    <tr>
      <td>color</td>
      <td>
        <pre>
string
        </pre>
      </td>
      <td>
        <pre>
'#313638', and 'darkred' for the second hand
        </pre>
      </td>
      <td>The color of every part that doesn't have its own color, including the second hand</td>
    </tr>
    <tr>
      <td>frame</td>
      <td>
        <pre>
{
  size:  CSSProperties['width']
  background: CSSProperties['background']
  color: CSSProperties['color']
  width: CSSProperties['width']
  boxShadow: CSSProperties['boxShadow']
}
      </pre
        >
      </td>
      <td>
        <pre>
{
  size:'300px'   
  background: none
  color: "#313638"   
  width: 2% of the size, 6px at 300px
  boxShadow: '0 0 15px rgba(0, 0, 0, 0.3)' 
}
        </pre
        >
      </td>
      <td>Configuration for the clock frame. The size includes the border</td>
    </tr>
    <tr>
      <td>hourHand</td>
      <td>
        <pre>
{   
  show: boolean
  length: CSSProperties['width']
  width: CSSProperties['width']
  color: CSSProperties['color']
}
       </pre
        >
      </td>
      <td>
        <pre>
{
  show: true
  length: '24%'   
  width: '5px'
  color: '#313638'
}
        </pre>
      </td>
      <td>Configuration for the hour hand</td>
    </tr>
    <tr>
      <td>minuteHand</td>
      <td>
        <pre>
{
  show: boolean
  length: CSSProperties['width']
  width: CSSProperties['width']
  color: CSSProperties['color']
}
       </pre
        >
      </td>
      <td>
        <pre>
{
  show: true
  length: '35%'
  width: '5px'
  color: '#313638'
}
        </pre
        >
      </td>
      <td>Configuration for the minute hand</td>
    </tr>
    <tr>
      <td>secondHand</td>
      <td>
        <pre>
{
  show: boolean
  length: CSSProperties['width']
  width: CSSProperties['width']
  color: CSSProperties['color']
}
       </pre
        >
      </td>
      <td>
        <pre>
{
  show: true
  length: '39%'
  width: '2px'
  color: 'darkred'
}
        </pre>
      </td>
      <td>Configuration for the second hand</td>
    </tr>
    <tr>
      <td>center</td>
      <td>
        <pre>
{
  show: boolean
  size: number;
  color: CSSProperties['color']
}
       </pre
        >
      </td>
      <td>
        <pre>
{
  show: true
  size: '5%'
  color: '#313638'
}
       </pre
        >
      </td>
      <td>Configuration for the center circle of the clock</td>
    </tr>
    <tr>
      <td>mark</td>
      <td>
        <pre>
{
  primaryMark: {
    width: CSSProperties['width']
    color: CSSProperties['color']
    show: boolean
  }
  secondaryMark: {
    width: CSSProperties['width']
    color: CSSProperties['color']
    show: boolean
  }
  number: {
    fontSize: CSSProperties['fontSize']
    fontFamily: CSSProperties['fontFamily']
    fontWeight: 'bold'
    color: CSSProperties['color']
    show: true
  }
}
        </pre>
      </td>
      <td>
        <pre>
{
  primaryMark: {
  width: '3px'
  color: '#313638'
  show: boolean
  }
  secondaryMark: {
    width: '2px'
    color: '#313638'
    show: true
  }
  number: {
    fontSize: scales with the clock, 16px at 300px, at least 8px
    fontFamily: 'inherit';
    fontWeight: 'bold'
    color: '#313638'
    show: true
  }
}
        </pre
        >
      </td>
      <td>
        Configuration for the marks of the clock including primary marks,
        secondary marks and the number on the clock.
      </td>
    </tr>
  </tbody>
</table>

### Digital clock

<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Default value</th>
      <th>Note</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>timeZone</td>
      <td>
        <pre>
string
        </pre>
      </td>
      <td>
        <pre>
the user's time zone
        </pre>
      </td>
      <td>An IANA time zone, such as <code>Asia/Tokyo</code></td>
    </tr>
    <tr>
      <td>value</td>
      <td>
        <pre>
Date | number
        </pre>
      </td>
      <td>
        <pre>
the current time
        </pre>
      </td>
      <td>A fixed time to show instead of the current time. With a <code>timeZone</code>, it is also rendered on the server</td>
    </tr>
    <tr>
      <td>hour12</td>
      <td>
        <pre>
boolean
        </pre>
      </td>
      <td>
        <pre>
false
        </pre>
      </td>
      <td>Show a 12-hour clock with AM or PM</td>
    </tr>
    <tr>
      <td>color</td>
      <td>
        <pre>
string
        </pre>
      </td>
      <td>
        <pre>
'#313638'
        </pre>
      </td>
      <td>The color of every part that doesn't have its own color</td>
    </tr>
    <tr>
      <td>segment</td>
      <td>
        <pre>
{
  size: number
  color: CSSProperties['color']
  width: number
  gap: number
}
        </pre>
      </td>
      <td>
        <pre>
{
  size: 70
  color: '#313638'
  width: 5
  gap: 10
}
        </pre>
      </td>
      <td>Shared configuration for the hour, minute and second segments. Each segment can override it</td>
    </tr>
    <tr>
      <td>hourSegment</td>
      <td>
        <pre>
{
  size: number
  color: CSSProperties['color']
  width: number
  gap: CSSProperties['gap']
}
      </td>
      <td>
        <pre>
{
  size: 70 
  color: '#313638'
  width: 5 
  gap: 10
}
      </pre>
      </td>
      <td>Configuration for the hour segment. Due to the implementation, the size and width should be in pixel</td>
    </tr>
    <tr>
      <td>minuteSegment</td>
      <td>
        <pre>
{
  size: number
  color: CSSProperties['color']
  width: number
  gap: CSSProperties['gap']
}
      </pre>
      </td>
      <td>
        <pre>
{
  size: 70 
  color: '#313638'
  width: 5 
  gap: 10
}
      </pre>
      </td>
      <td>Configuration for the minute segment. Due to the implementation, the size and width should be in pixel</td>
    </tr>
    <tr>
      <td>secondSegment</td>
      <td>
        <pre>
{
  show: boolean
  size: number
  color: CSSProperties['color']
  width: number
  gap: CSSProperties['gap']
}
      </pre>
      </td>
      <td>
        <pre>
{
  show: true
  size: 70 
  color: '#313638'
  width: 5 
  gap:  10 
}
      </pre>
      </td>
      <td>Configuration for the second segment. Due to the implementation, the size and width should be in pixel</td>
    </tr>
    <tr>
      <td>separator</td>
      <td>
        <pre>
{
  show: boolean;
  size: CSSProperties['width'];
  color: CSSProperties['color']
  gap: CSSProperties['gap']
}
      </pre>
      </td>
      <td>
        <pre>
{
  show: true
  size: '10px'
  color: '#313638'
  gap:  10 
}
      </pre>
      </td>
      <td>Configuration for the separator between segments</td>
    </tr>
    <tr>
      <td>period</td>
      <td>
        <pre>
{
  show: boolean
  color: CSSProperties['color']
  fontSize: CSSProperties['fontSize']
  fontFamily: CSSProperties['fontFamily']
  fontWeight: CSSProperties['fontWeight']
  gap: number
}
        </pre>
      </td>
      <td>
        <pre>
{
  show: true
  color: '#313638'
  fontSize: '28px'
  fontFamily: 'inherit'
  fontWeight: 'bold'
  gap: 10
}
        </pre>
      </td>
      <td>Configuration for the AM or PM of a 12-hour clock</td>
    </tr>
  </tbody>
</table>

## Contributing

If you have any ideas on how to improve this package, feel free to open an issue or submit a pull request. All contributions are welcome!

## License

Licensed under the MIT License.

## Author

Made with 🍠 by [Nhan Luong](https://nhanluong.dev)
