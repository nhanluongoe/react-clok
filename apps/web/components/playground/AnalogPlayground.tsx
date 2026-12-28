import { AnalogClock, AnalogClockProps } from "react-clok";
import { useForm, useWatch } from "react-hook-form";
import compact from "@/lib/compact";
import toJsx from "@/lib/to-jsx";
import Workspace from "./Workspace";
import CheckBoxInput from "@/components/ui/CheckBoxInput";
import ColorInput from "@/components/ui/ColorInput";
import ControlGroup from "@/components/ui/ControlGroup";
import SliderInput from "@/components/ui/SliderInput";
import TextInput from "@/components/ui/TextInput";
import TimeZoneInput from "@/components/ui/TimeZoneInput";

const PART_COLORS = [
  "frameColor",
  "hourHandColor",
  "minuteHandColor",
  "secondHandColor",
  "centerPartColor",
  "primaryMarkColor",
  "secondaryMarkColor",
  "markNumberColor",
] as const;

// The same as the defaults of the clock
const DEFAULTS = {
  timeZone: "",
  color: "#313638",
  frameSize: 300,
  frameColor: "#313638",
  // The color of the page
  frameBackground: "#f1faff",
  frameWidth: 6,
  frameShadow: true,
  hourHandLength: 24,
  hourHandWidth: 5,
  hourHandColor: "#313638",
  hourHandShow: true,
  minuteHandLength: 35,
  minuteHandWidth: 5,
  minuteHandColor: "#313638",
  minuteHandShow: true,
  secondHandLength: 39,
  secondHandWidth: 2,
  secondHandColor: "#8b0000",
  secondHandShow: true,
  centerPartColor: "#313638",
  centerPartSize: 5,
  centerPartShow: true,
  primaryMarkWidth: 3,
  primaryMarkColor: "#313638",
  primaryMarkShow: true,
  secondaryMarkWidth: 2,
  secondaryMarkColor: "#313638",
  secondaryMarkShow: true,
  markNumberSize: "1rem",
  markNumberColor: "#313638",
  markNumberShow: true,
};

export default function AnalogPlayground() {
  const { register, getValues, setValue, control } = useForm({
    defaultValues: DEFAULTS,
  });

  const values = getValues();
  const {
    timeZone,
    color,
    frameSize,
    frameColor,
    frameBackground,
    frameWidth,
    frameShadow,
    hourHandLength,
    hourHandWidth,
    hourHandColor,
    hourHandShow,
    minuteHandLength,
    minuteHandWidth,
    minuteHandColor,
    minuteHandShow,
    secondHandLength,
    secondHandWidth,
    secondHandColor,
    secondHandShow,
    centerPartColor,
    centerPartSize,
    centerPartShow,
    primaryMarkWidth,
    primaryMarkColor,
    primaryMarkShow,
    secondaryMarkWidth,
    secondaryMarkColor,
    secondaryMarkShow,
    markNumberSize,
    markNumberColor,
    markNumberShow,
  } = values;

  useWatch({
    control,
  });

  // Values that aren't changed are left out of the code
  const changed = <Name extends keyof typeof DEFAULTS>(name: Name) =>
    values[name] === DEFAULTS[name] ? undefined : values[name];
  const partColor = (name: (typeof PART_COLORS)[number]) =>
    color === DEFAULTS.color || values[name] !== color
      ? changed(name)
      : undefined;
  const percent = (value?: number) =>
    value === undefined ? undefined : `${value}%`;
  // By default these scale with the clock, so other sizes need them in the code
  const isDefaultSize = frameSize === DEFAULTS.frameSize;

  const props: AnalogClockProps = compact({
    timeZone: timeZone || undefined,
    color: changed("color"),
    frame: {
      size: changed("frameSize"),
      width: isDefaultSize ? changed("frameWidth") : frameWidth,
      color: partColor("frameColor"),
      background: changed("frameBackground"),
      boxShadow: frameShadow ? undefined : "none",
    },
    hourHand: {
      show: changed("hourHandShow"),
      length: percent(changed("hourHandLength")),
      width: changed("hourHandWidth"),
      color: partColor("hourHandColor"),
    },
    minuteHand: {
      show: changed("minuteHandShow"),
      length: percent(changed("minuteHandLength")),
      width: changed("minuteHandWidth"),
      color: partColor("minuteHandColor"),
    },
    secondHand: {
      show: changed("secondHandShow"),
      length: percent(changed("secondHandLength")),
      width: changed("secondHandWidth"),
      color: partColor("secondHandColor"),
    },
    center: {
      show: changed("centerPartShow"),
      size: percent(changed("centerPartSize")),
      color: partColor("centerPartColor"),
    },
    mark: {
      primaryMark: {
        show: changed("primaryMarkShow"),
        width: changed("primaryMarkWidth"),
        color: partColor("primaryMarkColor"),
      },
      secondaryMark: {
        show: changed("secondaryMarkShow"),
        width: changed("secondaryMarkWidth"),
        color: partColor("secondaryMarkColor"),
      },
      number: {
        show: changed("markNumberShow"),
        fontSize: isDefaultSize ? changed("markNumberSize") : markNumberSize,
        color: partColor("markNumberColor"),
      },
    },
  });

  // The reset of the form leaves the switches as they are
  function onReset() {
    const names = Object.keys(DEFAULTS) as (keyof typeof DEFAULTS)[];
    names.forEach((name) => setValue(name, DEFAULTS[name]));
  }

  return (
    <Workspace
      onReset={onReset}
      code={toJsx("AnalogClock", props)}
      clock={
        <div className="max-lg:[zoom:0.6]">
          <AnalogClock {...props} />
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
        </>
      }
    >
      <ControlGroup title="Frame">
        <SliderInput
          label="Size"
          min={200}
          max={500}
          unit="px"
          current={frameSize}
          {...register("frameSize", { valueAsNumber: true })}
        />
        <SliderInput
          label="Width"
          min={0}
          max={10}
          unit="px"
          current={frameWidth}
          {...register("frameWidth", { valueAsNumber: true })}
        />
        <ColorInput
          label="Color"
          current={frameColor}
          {...register("frameColor")}
        />
        <ColorInput
          label="Background"
          current={frameBackground}
          {...register("frameBackground")}
        />
        <CheckBoxInput
          label="Shadow"
          defaultChecked={frameShadow}
          {...register("frameShadow")}
        />
      </ControlGroup>
      <ControlGroup
        title="Hour hand"
        toggle={
          <CheckBoxInput
            label="Show hour hand"
            hideLabel
            defaultChecked={hourHandShow}
            {...register("hourHandShow")}
          />
        }
        faded={!hourHandShow}
      >
        <SliderInput
          label="Length"
          min={10}
          max={50}
          unit="%"
          current={hourHandLength}
          {...register("hourHandLength", { valueAsNumber: true })}
        />
        <SliderInput
          label="Width"
          min={1}
          max={30}
          unit="px"
          current={hourHandWidth}
          {...register("hourHandWidth", { valueAsNumber: true })}
        />
        <ColorInput
          label="Color"
          current={hourHandColor}
          {...register("hourHandColor")}
        />
      </ControlGroup>
      <ControlGroup
        title="Minute hand"
        toggle={
          <CheckBoxInput
            label="Show minute hand"
            hideLabel
            defaultChecked={minuteHandShow}
            {...register("minuteHandShow")}
          />
        }
        faded={!minuteHandShow}
      >
        <SliderInput
          label="Length"
          min={10}
          max={50}
          unit="%"
          current={minuteHandLength}
          {...register("minuteHandLength", { valueAsNumber: true })}
        />
        <SliderInput
          label="Width"
          min={1}
          max={30}
          unit="px"
          current={minuteHandWidth}
          {...register("minuteHandWidth", { valueAsNumber: true })}
        />
        <ColorInput
          label="Color"
          current={minuteHandColor}
          {...register("minuteHandColor")}
        />
      </ControlGroup>
      <ControlGroup
        title="Second hand"
        toggle={
          <CheckBoxInput
            label="Show second hand"
            hideLabel
            defaultChecked={secondHandShow}
            {...register("secondHandShow")}
          />
        }
        faded={!secondHandShow}
      >
        <SliderInput
          label="Length"
          min={10}
          max={50}
          unit="%"
          current={secondHandLength}
          {...register("secondHandLength", { valueAsNumber: true })}
        />
        <SliderInput
          label="Width"
          min={1}
          max={10}
          unit="px"
          current={secondHandWidth}
          {...register("secondHandWidth", { valueAsNumber: true })}
        />
        <ColorInput
          label="Color"
          current={secondHandColor}
          {...register("secondHandColor")}
        />
      </ControlGroup>
      <ControlGroup
        title="Center"
        toggle={
          <CheckBoxInput
            label="Show center"
            hideLabel
            defaultChecked={centerPartShow}
            {...register("centerPartShow")}
          />
        }
        faded={!centerPartShow}
      >
        <SliderInput
          label="Size"
          min={1}
          max={10}
          unit="%"
          current={centerPartSize}
          {...register("centerPartSize", { valueAsNumber: true })}
        />
        <ColorInput
          label="Color"
          current={centerPartColor}
          {...register("centerPartColor")}
        />
      </ControlGroup>
      <ControlGroup
        title="Primary marks"
        toggle={
          <CheckBoxInput
            label="Show primary marks"
            hideLabel
            defaultChecked={primaryMarkShow}
            {...register("primaryMarkShow")}
          />
        }
        faded={!primaryMarkShow}
      >
        <SliderInput
          label="Width"
          min={1}
          max={10}
          unit="px"
          current={primaryMarkWidth}
          {...register("primaryMarkWidth", { valueAsNumber: true })}
        />
        <ColorInput
          label="Color"
          current={primaryMarkColor}
          {...register("primaryMarkColor")}
        />
      </ControlGroup>
      <ControlGroup
        title="Secondary marks"
        toggle={
          <CheckBoxInput
            label="Show secondary marks"
            hideLabel
            defaultChecked={secondaryMarkShow}
            {...register("secondaryMarkShow")}
          />
        }
        faded={!secondaryMarkShow}
      >
        <SliderInput
          label="Width"
          min={1}
          max={10}
          unit="px"
          current={secondaryMarkWidth}
          {...register("secondaryMarkWidth", { valueAsNumber: true })}
        />
        <ColorInput
          label="Color"
          current={secondaryMarkColor}
          {...register("secondaryMarkColor")}
        />
      </ControlGroup>
      <ControlGroup
        title="Numbers"
        toggle={
          <CheckBoxInput
            label="Show numbers"
            hideLabel
            defaultChecked={markNumberShow}
            {...register("markNumberShow")}
          />
        }
        faded={!markNumberShow}
      >
        <TextInput
          label="Size"
          defaultValue={markNumberSize}
          {...register("markNumberSize")}
        />
        <ColorInput
          label="Color"
          current={markNumberColor}
          {...register("markNumberColor")}
        />
      </ControlGroup>
    </Workspace>
  );
}
