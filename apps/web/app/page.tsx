import AnalogClockSection from "@/components/AnalogClockSection";
import DigitalClockSection from "@/components/DigitalClockSection";
import Gallery from "@/components/gallery/Gallery";

export default function Home() {
  return (
    <>
      <Gallery />
      <div className="mx-auto max-w-6xl px-6">
        <AnalogClockSection />
        <hr className="my-8 border-line" />
        <DigitalClockSection />
      </div>
    </>
  );
}
