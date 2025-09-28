
"use client";

import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ProposalSubmissionForm,
  SubmissionSchema,
  type SubmissionFormValues,
} from "@/components/proposal-submission-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AiReviewerAssistant } from "@/components/ai-reviewer-assistant";

export function SubmitPageClient() {
  const form = useForm<SubmissionFormValues>({
    resolver: zodResolver(SubmissionSchema),
    defaultValues: {
      title: "",
      abstract: "",
      keywords: "",
      budget: 0,
      fileDataUri: "",
    },
  });

  return (
    <FormProvider {...form}>
      <div className="mx-auto grid max-w-4xl gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold">New Proposal</h1>
          <p className="text-muted-foreground">
            Draft your proposal, get AI feedback, and submit for evaluation.
          </p>
        </div>
        <Tabs defaultValue="form">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="form">Submission Form</TabsTrigger>
            <TabsTrigger value="assistant">AI Reviewer Assistant</TabsTrigger>
          </TabsList>
          <TabsContent value="form">
            <Card>
              <CardHeader>
                <CardTitle>Proposal Details</CardTitle>
                <CardDescription>
                  Fill out the form below to submit your research proposal for
                  AI evaluation.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ProposalSubmissionForm />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="assistant">
            <Card>
              <CardHeader>
                <CardTitle>AI Reviewer Assistant</CardTitle>
                <CardDescription>
                  Ask questions and get feedback on your draft before
                  submitting. The AI has context of what you've typed in the
                  form.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <AiReviewerAssistant />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </FormProvider>
  );
}
