"use client";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Lightbulb, Loader2 } from "lucide-react";
import { getScoreExplanations } from "@/lib/actions";
import type { Proposal, Evaluation } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

type Explanation = {
  noveltyExplanation: string;
  technicalFeasibilityExplanation: string;
  financialComplianceExplanation: string;
};

export function ScoreExplanationDialog({
  proposal,
  evaluation,
}: {
  proposal: Proposal;
  evaluation: Evaluation;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [explanations, setExplanations] = useState<Explanation | null>(
    evaluation.explanations || null
  );
  const { toast } = useToast();

  const handleFetchExplanations = async () => {
    if (explanations) return; // Don't refetch if we already have them

    setIsLoading(true);
    try {
      const result = await getScoreExplanations(proposal, evaluation);
      if (result) {
        setExplanations(result);
        // In a real app, you would persist this result to the database
        evaluation.explanations = result;
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not fetch AI explanations. Please try again.",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "An unexpected error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          onClick={handleFetchExplanations}
        >
          <Lightbulb className="mr-2 h-4 w-4" />
          Explain Scores
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>AI Score Explanations</DialogTitle>
          <DialogDescription>
            Detailed reasoning for each evaluation metric based on the proposal content.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {isLoading ? (
            <div className="flex items-center justify-center h-48">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <p className="ml-4">AI is analyzing the scores...</p>
            </div>
          ) : explanations ? (
            <Accordion type="single" collapsible defaultValue="item-1">
              <AccordionItem value="item-1">
                <AccordionTrigger>Novelty ({evaluation.noveltyScore}/100)</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {explanations.noveltyExplanation}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Technical Feasibility ({evaluation.technicalFeasibilityScore}/100)</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {explanations.technicalFeasibilityExplanation}
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Financial Compliance ({evaluation.financialComplianceScore}/100)</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {explanations.financialComplianceExplanation}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ) : (
             <div className="text-center text-muted-foreground py-8">
                <p>Could not load explanations.</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
