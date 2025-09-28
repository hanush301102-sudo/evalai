
"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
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
import { submitProposal, type SubmissionState } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import React from "react";
import { readFileAsDataURL } from "@/lib/utils";
import { Loader2, UploadCloud } from "lucide-react";
import { Label } from "@/components/ui/label";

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

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Submitting...
        </>
      ) : (
        "Submit for Evaluation"
      )}
    </Button>
  );
}

export function ProposalSubmissionForm() {
  const { toast } = useToast();
  const initialState: SubmissionState = {};
  const [state, dispatch] = useActionState(submitProposal, initialState);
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
    context: state,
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
  
  React.useEffect(() => {
    if (state?.message && state.errors) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(data => {
            const formData = new FormData();
            Object.entries(data).forEach(([key, value]) => {
                formData.append(key, String(value));
            });
            dispatch(formData);
        })}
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
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {state.errors?.server && (
            <div className="text-sm font-medium text-destructive">{state.errors.server[0]}</div>
        )}

        <div className="flex justify-end">
            <SubmitButton />
        </div>
      </form>
    </Form>
  );
}
