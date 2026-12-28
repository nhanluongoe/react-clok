import { DigitalClock, DigitalClockProps } from "react-clok";
import { useForm, useWatch } from "react-hook-form";
import compact from "@/lib/compact";
import toJsx from "@/lib/to-jsx";
import Workspace from "./Workspace";
import CheckBoxInput from "@/components/ui/CheckBoxInput";
import ColorInput from "@/components/ui/ColorInput";
import ControlGroup from "@/components/ui/ControlGroup";
import SliderInput from "@/components/ui/SliderInput";
import TimeZoneInput from "@/components/ui/TimeZoneInput";

const PART_COLORS = [
  "hourSegmentColor",
  "minuteSegmentColor",
  "secondSegmentColor",
  "separatorColor",
  "periodColor",
] as const;

// The same as the defaults of the clock
const DEFAULTS = {
  timeZone: "",
  color: "#313638",
  hour12: false,
  hourSegmentSize: 70,
  hourSegmentColor: "#313638",
  hourSegmentWidth: 5,
  hourSegmentGap: 10,
  minuteSegmentSize: 70,
  minuteSegmentColor: "#313638",
  minuteSegmentWidth: 5,
  minuteSegmentGap: 10,
  secondSegmentSize: 70,
  secondSegmentColor: "#313638",
  secondSegmentWidth: 5,
  secondSegmentGap: 10,
  secondSegmentShow: true,
  separatorSize: 10,
  separatorColor: "#313638",
  separatorShow: true,
  separatorGap: 10,
  periodSize: 28,
  periodColor: "#313638",
  periodGap: 10,
};

export default function DigitalPlayground() {
  const { register, getValues, setValue, control } = useForm({
    defaultValues: DEFAULTS,
  });

  const values = getValues();
  const {
    timeZone,
    color,
    hour12,
    hourSegmentSize,
    hourSegmentColor,
    hourSegmentWidth,
    hourSegmentGap,
    minuteSegmentSize,
    minuteSegmentColor,
    minuteSegmentWidth,
    minuteSegmentGap,
    secondSegmentSize,
    secondSegmentColor,
    secondSegmentWidth,
    secondSegmentGap,
    secondSegmentShow,
    separatorSize,
    separatorColor,
    separatorGap,
    separatorShow,
    periodSize,
    periodColor,
    periodGap,
  } = values;

  useWatch({ control });

  // Values that aren't changed are left out of the code
  const changed = <Name extends keyof typeof DEFAULTS>(name: Name) =>
    values[name] === DEFAULTS[name] ? undefined : values[name];
  const partColor = (name: (typeof PART_COLORS)[number]) =>
    color === DEFAULTS.color || values[name] !== color
      ? changed(name)
      : undefined;

  const props: DigitalClockProps = compact({
    timeZone: timeZone || undefined,
    hour12: changed("hour12"),
    color: changed("color"),
    hourSegment: {
      size: changed("hourSegmentSize"),
      width: changed("hourSegmentWidth"),
      gap: changed("hourSegmentGap"),
      color: partColor("hourSegmentColor"),
    },
    minuteSegment: {
      size: changed("minuteSegmentSize"),
      width: changed("minuteSegmentWidth"),
      gap: changed("minuteSegmentGap"),
      color: partColor("minuteSegmentColor"),
    },
    secondSegment: {
      show: changed("secondSegmentShow"),
      size: changed("secondSegmentSize"),
      width: changed("secondSegmentWidth"),
      gap: changed("secondSegmentGap"),
      color: partColor("secondSegmentColor"),
    },
    separator: {
      show: changed("separatorShow"),
      size: changed("separatorSize"),
      gap: changed("separatorGap"),
      color: partColor("separatorColor"),
    },
    // Only a 12-hour clock has a period
    period: hour12
      ? {
          fontSize: changed("periodSize"),
          gap: changed("periodGap"),
          color: partColor("periodColor"),
        }
      : undefined,
  });

  // The reset of the form leaves the switches as they are
  function onReset() {
    const names = Object.keys(DEFAULTS) as (keyof typeof DEFAULTS)[];
    names.forEach((name) => setValue(name, DEFAULTS[name]));
  }

  return (
    <Workspace
      onReset={onReset}
      code={toJsx("DigitalClock", props)}
      clock={
        <div className="max-xl:[zoom:0.75] max-sm:[zoom:0.5]">
          <DigitalClock {...props} />
        </div>
      }
      options={
        <>
          <TimeZoneInput {...register("timeZone")} />
          <ColorInput
            label="Color"
            current={color}
            {...register("color", {
              onChange: (event) =>
                PART_COLORS.forEach((part) =>
                  setValue(part, event.target.value),
                ),
            })}
          />
          <CheckBoxInput
            label="12-hour"
            defaultChecked={hour12}
            {...register("hour12")}
          />
        </>
      }
    >
      <ControlGroup title="Hours">
        <SliderInput
          label="Size"
          min={30}
          max={70}
          unit="px"
          current={hourSegmentSize}
          {...register("hourSegmentSize", { valueAsNumber: true })}
        />
        <SliderInput
          label="Width"
          min={0}
          max={10}
          unit="px"
          current={hourSegmentWidth}
          {...register("hourSegmentWidth", { valueAsNumber: true })}
        />
        <SliderInput
          label="Gap"
          min={1}
          max={20}
          unit="px"
          current={hourSegmentGap}
          {...register("hourSegmentGap", { valueAsNumber: true })}
        />
        <ColorInput
          label="Color"
          current={hourSegmentColor}
          {...register("hourSegmentColor")}
        />
      </ControlGroup>
      <ControlGroup title="Minutes">
        <SliderInput
          label="Size"
          min={30}
          max={70}
          unit="px"
          current={minuteSegmentSize}
          {...register("minuteSegmentSize", { valueAsNumber: true })}
        />
        <SliderInput
          label="Width"
          min={0}
          max={10}
          unit="px"
          current={minuteSegmentWidth}
          {...register("minuteSegmentWidth", { valueAsNumber: true })}
        />
        <SliderInput
          label="Gap"
          min={1}
          max={20}
          unit="px"
          current={minuteSegmentGap}
          {...register("minuteSegmentGap", { valueAsNumber: true })}
        />
        <ColorInput
          label="Color"
          current={minuteSegmentColor}
          {...register("minuteSegmentColor")}
        />
      </ControlGroup>
      <ControlGroup
        title="Seconds"
        toggle={
          <CheckBoxInput
            label="Show seconds"
            hideLabel
            defaultChecked={secondSegmentShow}
            {...register("secondSegmentShow")}
          />
        }
        faded={!secondSegmentShow}
      >
        <SliderInput
          label="Size"
          min={30}
          max={70}
          unit="px"
          current={secondSegmentSize}
          {...register("secondSegmentSize", { valueAsNumber: true })}
        />
        <SliderInput
          label="Width"
          min={0}
          max={10}
          unit="px"
          current={secondSegmentWidth}
          {...register("secondSegmentWidth", { valueAsNumber: true })}
        />
        <SliderInput
          label="Gap"
          min={1}
          max={20}
          unit="px"
          current={secondSegmentGap}
          {...register("secondSegmentGap", { valueAsNumber: true })}
        />
        <ColorInput
          label="Color"
          current={secondSegmentColor}
          {...register("secondSegmentColor")}
        />
      </ControlGroup>
      <ControlGroup
        title="Separator"
        toggle={
          <CheckBoxInput
            label="Show separator"
            hideLabel
            defaultChecked={separatorShow}
            {...register("separatorShow")}
          />
        }
        faded={!separatorShow}
      >
        <SliderInput
          label="Size"
          min={5}
          max={15}
          unit="px"
          current={separatorSize}
          {...register("separatorSize", { valueAsNumber: true })}
        />
        <SliderInput
          label="Gap"
          min={1}
          max={20}
          unit="px"
          current={separatorGap}
          {...register("separatorGap", { valueAsNumber: true })}
        />
        <ColorInput
          label="Color"
          current={separatorColor}
          {...register("separatorColor")}
        />
      </ControlGroup>
      {hour12 && (
        <ControlGroup title="AM/PM">
          <SliderInput
            label="Size"
            min={12}
            max={60}
            unit="px"
            current={periodSize}
            {...register("periodSize", { valueAsNumber: true })}
          />
          <SliderInput
            label="Gap"
            min={1}
            max={20}
            unit="px"
            current={periodGap}
            {...register("periodGap", { valueAsNumber: true })}
          />
          <ColorInput
            label="Color"
            current={periodColor}
            {...register("periodColor")}
          />
        </ControlGroup>
      )}
    </Workspace>
  );
}
