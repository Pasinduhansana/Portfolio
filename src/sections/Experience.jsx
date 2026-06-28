import AnimatedTimeline from "../components/AnimatedTimeline";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <AnimatedTimeline
      id="experience"
      label="Experience"
      title="Where I've worked."
      items={experience}
      type="experience"
    />
  );
}
