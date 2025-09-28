
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import React, { useState } from "react";
import { readFileAsDataURL } from "@/lib/utils";
import { Loader2, UploadCloud } from "lucide-react";
import { Label } from "@/components/ui/label";
import { aiScoreProposal } from "@/ai/flows/ai-score-proposal";
import { getProposals, saveProposals } from "@/lib/data";
import { type Proposal } from "@/lib/types";
import { useRouter } from "next/navigation";

const SubmissionSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  abstract: z.string().min(20, "Abstract must be at least 20 characters."),
  keywords: z.string().min(3, "Please provide at least one keyword."),
  budget: z.coerce.number().min(1000, "Budget must be at least $1,000."),
  fileDataUri: z.string().refine(val => val.startsWith('data:'), {
    message: "File is required."
  }),
});

type SubmissionFormValues = z.infer<typeof SubmissionSchema>;

export function ProposalSubmissionForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = React.useState<string | null>(null);

  const form = useForm<SubmissionFormValues>({
    resolver: zodResolver(SubmissionSchema),
    defaultValues: {
      title: "",
      abstract: "",
      keywords: "",
      budget: 50000,
      fileDataUri: "",
    },
  });

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      try {
        const dataUrl = await readFileAsDataURL(file);
        form.setValue('fileDataUri', dataUrl, { shouldValidate: true });
      } catch (error) {
        console.error("Failed to read file", error);
        form.setError('fileDataUri', { type: 'manual', message: 'Could not read file.' });
      }
    }
  };

  const onSubmit = async (values: SubmissionFormValues) => {
    setIsSubmitting(true);
    try {
      const evaluationResult = await aiScoreProposal(values);
      const existingProposals = await getProposals();
      
      const newProposal: Proposal = {
        id: `PROJ-${String(existingProposals.length + 1).padStart(3, '0')}`,
        title: values.title,
        abstract: values.abstract,
        keywords: values.keywords.split(',').map(k => k.trim()),
        budget: values.budget,
        status: "Submitted",
        submittedAt: new Date().toISOString(),
        submittedBy: "Dr. Evelyn Reed", // Mock user
        versions: [{
          version: 1,
          submittedAt: new
Date().toISOString(),
          fileUrl: "/placeholder.pdf", // The file is in the data URI
          evaluation: evaluationResult,
        }],
        comments: [],
      };

      const updatedProposals = [newProposal, ...existingProposals];
      saveProposals(updatedProposals);
      
      toast({
        title: "Submission Successful",
        description: "Your proposal has been submitted and evaluated.",
      });

      router.push(`/proposals/${newProposal.id}`);

    } catch (error) {
      console.error("Submission failed:", error);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "The AI failed to score the proposal. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8"
      >
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Proposal Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Quantum Entanglement Communication" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="abstract"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Abstract</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="A brief summary of your research proposal..."
                  className="min-h-[120px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="keywords"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Keywords</FormLabel>
              <FormControl>
                <Input placeholder="Quantum Physics, AI, Materials Science" {...field} />
              </FormControl>
              <FormDescription>
                Comma-separated list of keywords.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="budget"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Budget (USD)</FormLabel>
              <FormControl>
                <Input type="number" placeholder="50000" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="fileDataUri"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Proposal Document</FormLabel>
              <FormControl>
                <div>
                  <input type="hidden" {...field} />
                  <div className="relative flex justify-center w-full h-32 px-6 pt-5 pb-6 border-2 border-dashed rounded-md border-border">
                    <div className="space-y-1 text-center">
                      <UploadCloud className="w-10 h-10 mx-auto text-muted-foreground" />
                      <div className="flex text-sm text-muted-foreground">
                        <Label
                          htmlFor="file-upload"
                          className="relative font-medium bg-transparent rounded-md cursor-pointer text-primary hover:text-primary/80 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-ring"
                        >
                          <span>Upload a file</span>
                          <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf,.doc,.docx,.txt" />
                        </Label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-muted-foreground">PDF, DOC, DOCX, TXT up to 10MB</p>
                      {fileName && <p className="text-xs text-foreground pt-2">{fileName}</p>}
                    </div>
                  </div>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              "Submit for Evaluation"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
