import Cover from "@/components/ui/cover";
import Line from "@/components/ui/line";
import Motion from "@/components/ui/motion";

import LiquidHoverPreview from "./liquidHoverPreview";

const About = () => {
  return (
    <Cover className="font-space-grotesk text-md leading-relaxed font-medium w-full max-w-xs sm:max-w-md md:max-w-md gap-x-4">
      <Line />
      <Motion>
        <LiquidHoverPreview />
      </Motion>
    </Cover>
  );
};

export default About;
