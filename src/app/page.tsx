
'use client';

import Hero from "@/components/ui/animated-shader-hero";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  const handlePrimaryClick = () => {
    router.push('/dashboard');
  };

  const handleSecondaryClick = () => {
    router.push('/proposals');
  };

  return (
    <Hero
      trustBadge={{
        text: "AI-Powered Proposal Evaluation.",
        icons: ["✨"]
      }}
      headline={{
        line1: "Accelerate Your",
        line2: "Research Funding"
      }}
      subtitle="EvalAI leverages cutting-edge AI to analyze, score, and explain research proposals, streamlining the entire evaluation process for researchers and reviewers."
      buttons={{
        primary: {
          text: "Get Started",
          onClick: handlePrimaryClick
        },
        secondary: {
          text: "View Proposals",
          onClick: handleSecondaryClick
        }
      }}
    />
  );
}
