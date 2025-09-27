'use server';

/**
 * @fileOverview An AI agent to explain proposal scores and compare them with historical projects.
 *
 * - explainProposalScores - A function that explains proposal scores and compares them with historical projects.
 * - ExplainProposalScoresInput - The input type for the explainProposalScores function.
 * - ExplainProposalScoresOutput - The return type for the explainProposalScores function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainProposalScoresInputSchema = z.object({
  proposalTitle: z.string().describe('The title of the proposal.'),
  proposalAbstract: z.string().describe('The abstract of the proposal.'),
  noveltyScore: z.number().describe('The AI score for novelty (0-100).'),
  technicalFeasibilityScore: z.number().describe('The AI score for technical feasibility (0-100).'),
  financialComplianceScore: z.number().describe('The AI score for financial compliance (0-100).'),
});
export type ExplainProposalScoresInput = z.infer<typeof ExplainProposalScoresInputSchema>;

const ExplainProposalScoresOutputSchema = z.object({
  noveltyExplanation: z.string().describe('Explanation for the novelty score, compared to historical projects.'),
  technicalFeasibilityExplanation: z.string().describe('Explanation for the technical feasibility score.'),
  financialComplianceExplanation: z.string().describe('Explanation for the financial compliance score.'),
});
export type ExplainProposalScoresOutput = z.infer<typeof ExplainProposalScoresOutputSchema>;

export async function explainProposalScores(input: ExplainProposalScoresInput): Promise<ExplainProposalScoresOutput> {
  return explainProposalScoresFlow(input);
}

const explainProposalScoresPrompt = ai.definePrompt({
  name: 'explainProposalScoresPrompt',
  input: {schema: ExplainProposalScoresInputSchema},
  output: {schema: ExplainProposalScoresOutputSchema},
  prompt: `You are an AI assistant that explains the scores given to a research proposal.

  Proposal Title: {{{proposalTitle}}}
  Proposal Abstract: {{{proposalAbstract}}}
  Novelty Score: {{{noveltyScore}}}
  Technical Feasibility Score: {{{technicalFeasibilityScore}}}
  Financial Compliance Score: {{{financialComplianceScore}}}

  Provide a detailed explanation for each score, comparing the proposal to historical projects where relevant to justify the score.
  Explain why each score was given, including specific reasons and examples.  Make the explanation actionable so the researcher knows how to improve their scores if they revise and resubmit their proposal.

  Novelty Explanation:
  {{output noveltyExplanation}}

  Technical Feasibility Explanation:
  {{output technicalFeasibilityExplanation}}

  Financial Compliance Explanation:
  {{output financialComplianceExplanation}}`,
});

const explainProposalScoresFlow = ai.defineFlow(
  {
    name: 'explainProposalScoresFlow',
    inputSchema: ExplainProposalScoresInputSchema,
    outputSchema: ExplainProposalScoresOutputSchema,
  },
  async input => {
    const {output} = await explainProposalScoresPrompt(input);
    return output!;
  }
);
