import AnimatedTimeline from "../components/AnimatedTimeline";
import { achievements } from "../data/portfolioData";

export default function Certifications() {
  const items = [...achievements];

  return (
    <AnimatedTimeline
      id="certifications"
      label="Certifications & Achievements"
      title="Credentials & milestones."
      items={items}
      type="certification"
    />
  );
}
