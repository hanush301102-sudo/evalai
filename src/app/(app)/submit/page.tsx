import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
  import { ProposalSubmissionForm } from "@/components/proposal-submission-form"
  
  export default function SubmitProposalPage() {
    return (
      <div className="mx-auto grid max-w-4xl gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold">New Proposal Submission</h1>
          <p className="text-muted-foreground">Fill out the form below to submit your research proposal for AI evaluation.</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Proposal Details</CardTitle>
            <CardDescription>
              Provide all the necessary information for your proposal.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProposalSubmissionForm />
          </CardContent>
        </Card>
      </div>
    )
  }
  