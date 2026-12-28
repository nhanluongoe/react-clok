"use client";

import { DigitalClock } from "react-clok";
import { useForm, useWatch } from "react-hook-form";
import ClockSection from "./ClockSection";
import CheckBoxInput from "./ui/CheckBoxInput";
import ColorInput from "./ui/ColorInput";
import ControlGroup from "./ui/ControlGroup";
import SliderInput from "./ui/SliderInput";
import TimeZoneInput from "./ui/TimeZoneInput";

const PART_COLORS = [
  "hourSegmentColor",
  "minuteSegmentColor",
  "secondSegmentColor",
  "separatorColor",
  "periodColor",
] as const;

export default function DigitalClockSection() {
  const { register, getValues, setValue, control } = useForm({
    defaultValues: {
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
    },
  });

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
  } = getValues();

  useWatch({ control });

  return (
    <ClockSection
      title="Digital clock"
      clock={
        <div className="max-sm:[zoom:0.5]">
          {" "}
          <DigitalClock
            timeZone={timeZone || undefined}
            hour12={hour12}
            hourSegment={{
              size: hourSegmentSize,
              color: hourSegmentColor,
              width: hourSegmentWidth,
              gap: hourSegmentGap,
            }}
            minuteSegment={{
              size: minuteSegmentSize,
              color: minuteSegmentColor,
              width: minuteSegmentWidth,
              gap: minuteSegmentGap,
            }}
            secondSegment={{
              show: secondSegmentShow,
              size: secondSegmentSize,
              color: secondSegmentColor,
              width: secondSegmentWidth,
              gap: secondSegmentGap,
            }}
            separator={{
              show: separatorShow,
              size: separatorSize,
              color: separatorColor,
              gap: separatorGap,
            }}
            period={{
              fontSize: `${periodSize}px`,
              color: periodColor,
              gap: periodGap,
            }}
          />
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
          {...register("hourSegmentSize")}
        />
        <SliderInput
          label="Width"
          min={0}
          max={10}
          unit="px"
          current={hourSegmentWidth}
          {...register("hourSegmentWidth")}
        />
        <SliderInput
          label="Gap"
          min={1}
          max={20}
          unit="px"
          current={hourSegmentGap}
          {...register("hourSegmentGap")}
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
          {...register("minuteSegmentSize")}
        />
        <SliderInput
          label="Width"
          min={0}
          max={10}
          unit="px"
          current={minuteSegmentWidth}
          {...register("minuteSegmentWidth")}
        />
        <SliderInput
          label="Gap"
          min={1}
          max={20}
          unit="px"
          current={minuteSegmentGap}
          {...register("minuteSegmentGap")}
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
          {...register("secondSegmentSize")}
        />
        <SliderInput
          label="Width"
          min={0}
          max={10}
          unit="px"
          current={secondSegmentWidth}
          {...register("secondSegmentWidth")}
        />
        <SliderInput
          label="Gap"
          min={1}
          max={20}
          unit="px"
          current={secondSegmentGap}
          {...register("secondSegmentGap")}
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
          {...register("separatorSize")}
        />
        <SliderInput
          label="Gap"
          min={1}
          max={20}
          unit="px"
          current={separatorGap}
          {...register("separatorGap")}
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
            {...register("periodSize")}
          />
          <SliderInput
            label="Gap"
            min={1}
            max={20}
            unit="px"
            current={periodGap}
            {...register("periodGap")}
          />
          <ColorInput
            label="Color"
            current={periodColor}
            {...register("periodColor")}
          />
        </ControlGroup>
      )}
    </ClockSection>
  );
}
