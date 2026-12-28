"use client";

import { AnalogClock } from "react-clok";
import { useForm, useWatch } from "react-hook-form";
import ClockSection from "./ClockSection";
import CheckBoxInput from "./ui/CheckBoxInput";
import ColorInput from "./ui/ColorInput";
import ControlGroup from "./ui/ControlGroup";
import SliderInput from "./ui/SliderInput";
import TextInput from "./ui/TextInput";
import TimeZoneInput from "./ui/TimeZoneInput";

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

export default function AnalogClockSection() {
  const { register, getValues, setValue, control } = useForm({
    defaultValues: {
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
    },
  });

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
  } = getValues();

  useWatch({
    control,
  });

  return (
    <ClockSection
      title="Analog clock"
      clock={
        <AnalogClock
          timeZone={timeZone || undefined}
          frame={{
            size: `${frameSize}px`,
            color: frameColor,
            background: frameBackground,
            width: `${frameWidth}px`,
            boxShadow: frameShadow ? "0 0 10px rgba(0, 0, 0, 0.5)" : "none",
          }}
          hourHand={{
            length: `${hourHandLength}%`,
            width: `${hourHandWidth}px`,
            color: hourHandColor,
            show: hourHandShow,
          }}
          minuteHand={{
            length: `${minuteHandLength}%`,
            width: `${minuteHandWidth}px`,
            color: minuteHandColor,
            show: minuteHandShow,
          }}
          secondHand={{
            length: `${secondHandLength}%`,
            width: `${secondHandWidth}px`,
            color: secondHandColor,
            show: secondHandShow,
          }}
          center={{
            color: centerPartColor,
            size: `${centerPartSize}%`,
            show: centerPartShow,
          }}
          mark={{
            primaryMark: {
              width: `${primaryMarkWidth}px`,
              color: primaryMarkColor,
              show: primaryMarkShow,
            },
            secondaryMark: {
              width: `${secondaryMarkWidth}px`,
              color: secondaryMarkColor,
              show: secondaryMarkShow,
            },
            number: {
              fontSize: markNumberSize,
              color: markNumberColor,
              show: markNumberShow,
            },
          }}
        />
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
          {...register("frameSize")}
        />
        <SliderInput
          label="Width"
          min={0}
          max={10}
          unit="px"
          current={frameWidth}
          {...register("frameWidth")}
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
          {...register("hourHandLength")}
        />
        <SliderInput
          label="Width"
          min={5}
          max={30}
          unit="px"
          current={hourHandWidth}
          {...register("hourHandWidth")}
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
          {...register("minuteHandLength")}
        />
        <SliderInput
          label="Width"
          min={5}
          max={30}
          unit="px"
          current={minuteHandWidth}
          {...register("minuteHandWidth")}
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
          {...register("secondHandLength")}
        />
        <SliderInput
          label="Width"
          min={1}
          max={10}
          unit="px"
          current={secondHandWidth}
          {...register("secondHandWidth")}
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
          {...register("centerPartSize")}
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
          {...register("primaryMarkWidth")}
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
          {...register("secondaryMarkWidth")}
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
    </ClockSection>
  );
}
