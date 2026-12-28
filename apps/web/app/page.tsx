import AnalogClockSection from "@/components/AnalogClockSection";
import DigitalClockSection from "@/components/DigitalClockSection";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <AnalogClockSection />
      <hr className="my-8 border-line" />
      <DigitalClockSection />
    </div>
  );
}
