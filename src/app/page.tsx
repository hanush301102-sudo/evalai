
'use client';

import Hero from "@/components/ui/animated-shader-hero";
import { FeatureSteps } from "@/components/ui/feature-section";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  const handlePrimaryClick = () => {
    router.push('/dashboard');
  };

  const handleSecondaryClick = () => {
    router.push('/proposals');
  };

  const features = [
    {
      step: 'Step 1',
      title: 'Submit Your Proposal',
      content: 'Easily upload your research proposal, including abstract, budget, and supporting documents.',
      image: PlaceHolderImages.find(img => img.id === 'feature-submit')?.imageUrl || 'https://picsum.photos/seed/1/1000/500'
    },
    {
      step: 'Step 2',
      title: 'AI-Powered Evaluation',
      content: 'Our advanced AI analyzes your proposal for novelty, feasibility, and compliance, providing scores in minutes.',
      image: PlaceHolderImages.find(img => img.id === 'feature-evaluate')?.imageUrl || 'https://picsum.photos/seed/2/1000/500'
    },
    {
      step: 'Step 3',
      title: 'Review and Revise',
      content: 'Receive detailed, actionable feedback and explanations to improve your proposal for resubmission.',
      image: PlaceHolderImages.find(img => img.id === 'feature-review')?.imageUrl || 'https://picsum.photos/seed/3/1000/500'
    },
  ];

  return (
    <>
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
      <div className="bg-background">
        <FeatureSteps features={features} title="How EvalAI Works" />
      </div>
    </>
  );
}
