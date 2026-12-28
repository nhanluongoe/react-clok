"use client";

import { AnalogClock } from "react-clok";
import { useForm, useWatch } from "react-hook-form";
import ClockSection from "./ClockSection";
import CheckBoxInput from "./ui/CheckBoxInput";
import ColorInput from "./ui/ColorInput";
import ControlGroup from "./ui/ControlGroup";
import SliderInput from "./ui/SliderInput";
import TextInput from "./ui/TextInput";

export default function AnalogClockSection() {
  const { register, getValues, control } = useForm({
    defaultValues: {
      frameSize: 300,
      frameColor: "#313638",
      frameWidth: 6,
      frameShadow: true,
      hourHandLength: 30,
      hourHandWidth: 10,
      hourHandColor: "#313638",
      minuteHandLength: 40,
      minuteHandWidth: 8,
      minuteHandColor: "#313638",
      secondHandLength: 43,
      secondHandWidth: 2,
      secondHandColor: "#8b0000",
      centerPartColor: "#313638",
      centerPartSize: 5,
      primaryMarkWidth: 6,
      primaryMarkColor: "#313638",
      primaryMarkShow: true,
      secondaryMarkWidth: 3,
      secondaryMarkColor: "#313638",
      secondaryMarkShow: true,
      markNumberSize: "1.5rem",
      markNumberColor: "#313638",
      markNumberShow: true,
    },
  });

  const {
    frameSize,
    frameColor,
    frameWidth,
    frameShadow,
    hourHandLength,
    hourHandWidth,
    hourHandColor,
    minuteHandLength,
    minuteHandWidth,
    minuteHandColor,
    secondHandLength,
    secondHandWidth,
    secondHandColor,
    centerPartColor,
    centerPartSize,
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
          frame={{
            size: `${frameSize}px`,
            color: frameColor,
            width: `${frameWidth}px`,
            boxShadow: frameShadow ? "0 0 10px rgba(0, 0, 0, 0.5)" : "none",
          }}
          hourHand={{
            length: `${hourHandLength}%`,
            width: `${hourHandWidth}px`,
            color: hourHandColor,
          }}
          minuteHand={{
            length: `${minuteHandLength}%`,
            width: `${minuteHandWidth}px`,
            color: minuteHandColor,
          }}
          secondHand={{
            length: `${secondHandLength}%`,
            width: `${secondHandWidth}px`,
            color: secondHandColor,
          }}
          center={{
            color: centerPartColor,
            size: `${centerPartSize}%`,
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
        <CheckBoxInput
          label="Shadow"
          defaultChecked={frameShadow}
          {...register("frameShadow")}
        />
      </ControlGroup>
      <ControlGroup title="Hour hand">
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
      <ControlGroup title="Minute hand">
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
      <ControlGroup title="Second hand">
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
      <ControlGroup title="Center">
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
