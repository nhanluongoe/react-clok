import { CSSProperties, Fragment } from "react";
import { DEGREE_PER_SECOND } from "../../core/constants";
import { convertToRadians, toCssSize, withDefaults } from "../../core/utils";

interface BaseMarkProps {
  show?: boolean;
  width?: CSSProperties["width"];
  color?: CSSProperties["color"];
}

interface NumberProps {
  show?: boolean;
  color?: CSSProperties["color"];
  fontSize?: CSSProperties["fontSize"];
  fontFamily?: CSSProperties["fontFamily"];
  fontWeight?: CSSProperties["fontWeight"];
}

export interface ClockMarkProps {
  number?: NumberProps;
  primaryMark?: BaseMarkProps;
  secondaryMark?: BaseMarkProps;
  locale?: string;
}

const DEFAULT_CONFIG = {
  locale: "en-US",
  number: {
    show: true,
    color: "#313638",
    // Scales with the clock: 5.5556% of the space inside the frame is 16px on
    // the default clock. Browsers without container units ignore it, and use
    // the font size of the page.
    fontSize: "max(8px, 5.5556cqw)",
    fontFamily: "inherit",
    fontWeight: "bold",
  },
  primaryMark: {
    show: true,
    width: "3px",
    color: "#313638",
  },
  secondaryMark: {
    show: true,
    width: "2px",
    color: "#313638",
  },
};

// The length of a mark, and its distance from the center relative to its length
const PRIMARY_MARK = { length: "6%", offset: "690%" };
const SECONDARY_MARK = { length: "3%", offset: "1470%" };

// The distance of the numbers from the center
const NUMBER_RADIUS = 37;

/**
 * Rounded, because browsers and servers can disagree on the last digits of a
 * cosine, which breaks hydration.
 */
function toPosition(ratio: number): string {
  return `${Number((50 + NUMBER_RADIUS * ratio).toFixed(4))}%`;
}

function Mark({
  deg,
  length,
  offset,
  width,
  color,
  ...rest
}: Omit<BaseMarkProps, "show"> & {
  deg: number;
  length: string;
  offset: string;
}) {
  return (
    <div
      {...rest}
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        width: width === undefined ? undefined : toCssSize(width),
        height: length,
        background: color,
        borderRadius: "16px",
        transformOrigin: "0 0",
        transform: `rotate(${deg - 90}deg) translate(-50%, ${offset})`,
      }}
    />
  );
}

function MarkNumber({
  deg,
  color,
  fontSize,
  fontFamily,
  fontWeight,
  ...rest
}: Omit<NumberProps, "show"> & { deg: number; children: string }) {
  return (
    <span
      {...rest}
      style={{
        position: "absolute",
        left: toPosition(Math.cos(convertToRadians(90 - deg))),
        top: toPosition(-Math.cos(convertToRadians(deg))),
        color,
        fontSize: fontSize === undefined ? undefined : toCssSize(fontSize),
        fontFamily,
        fontWeight,
        transform: "translate(-50%, -50%)",
      }}
    />
  );
}

const MARKS = Array.from({ length: 60 }, (_, index) => index);

export default function ClockMark(props: ClockMarkProps) {
  const { locale = DEFAULT_CONFIG.locale } = props;
  const { show: showNumber, ...number } = withDefaults(
    props.number,
    DEFAULT_CONFIG.number,
  );
  const { show: showPrimaryMark, ...primaryMark } = withDefaults(
    props.primaryMark,
    DEFAULT_CONFIG.primaryMark,
  );
  const { show: showSecondaryMark, ...secondaryMark } = withDefaults(
    props.secondaryMark,
    DEFAULT_CONFIG.secondaryMark,
  );

  return MARKS.map((val) => {
    const deg = val * DEGREE_PER_SECOND;
    const isPrimary = val % 5 === 0;
    if (isPrimary) {
      return (
        <Fragment key={val}>
          {showNumber && (
            <MarkNumber {...number} deg={deg}>
              {(val / 5 === 0 ? 12 : val / 5).toLocaleString(locale)}
            </MarkNumber>
          )}
          {showPrimaryMark && (
            <Mark
              data-testid="clock-primary-mark"
              {...primaryMark}
              {...PRIMARY_MARK}
              deg={deg}
            />
          )}
        </Fragment>
      );
    }

    if (showSecondaryMark) {
      return (
        <Mark
          key={val}
          data-testid="clock-secondary-mark"
          {...secondaryMark}
          {...SECONDARY_MARK}
          deg={deg}
        />
      );
    }

    return null;
  });
}
