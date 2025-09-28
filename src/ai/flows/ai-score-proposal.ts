'use server';

/**
 * @fileOverview This file defines a Genkit flow for scoring research proposals based on novelty, technical feasibility, and financial compliance.
 *
 * - aiScoreProposal - The main function to initiate the proposal scoring process.
 * - AIScoreProposalInput - The input type for the aiScoreproposal function.
 * - AIScoreProposalOutput - The output type for the aiScoreProposal function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIScoreProposalInputSchema = z.object({
  title: z.string().describe('The title of the research proposal.'),
  abstract: z.string().describe('A brief summary of the research proposal.'),
  keywords: z.string().describe('Keywords associated with the research proposal.'),
  budget: z.number().describe('The proposed budget for the research project.'),
  fileDataUri: z.string().describe("The proposal document as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});
export type AIScoreProposalInput = z.infer<typeof AIScoreProposalInputSchema>;

const AIScoreProposalOutputSchema = z.object({
  noveltyScore: z.number().describe('A score representing the novelty of the proposal (0-100).'),
  technicalFeasibilityScore: z.number().describe('A score representing the technical feasibility of the proposal (0-100).'),
  financialComplianceScore: z.number().describe('A score representing the financial compliance of the proposal (0-100).'),
  reasoning: z.string().describe('Explanation of the reasoning behind each score, and comparison with historical projects if available.'),
});
export type AIScoreProposalOutput = z.infer<typeof AIScoreProposalOutputSchema>;


export async function aiScoreProposal(input: AIScoreProposalInput): Promise<AIScoreProposalOutput> {
  return aiScoreProposalFlow(input);
}

const aiScoreProposalPrompt = ai.definePrompt({
  name: 'aiScoreProposalPrompt',
  input: {schema: AIScoreProposalInputSchema},
  output: {schema: AIScoreProposalOutputSchema},
  prompt: `You are an expert grant proposal reviewer.

  Analyze the provided research proposal based on the following criteria and provide a score (0-100) for each:

  - Novelty: How original and innovative is the proposed research?
  - Technical Feasibility: How likely is the proposed research to be technically successful given the current state of technology and the resources requested?
  - Financial Compliance: Does the proposed budget align with the project scope and comply with standard research grant funding guidelines?

  Provide a brief explanation of your reasoning for each score.

  Title: {{{title}}}
  Abstract: {{{abstract}}}
  Keywords: {{{keywords}}}
  Budget: {{{budget}}}
  Proposal Document: {{media url=fileDataUri}}

  Return the scores and reasoning in the JSON format specified in the output schema.
`,
});

const aiScoreProposalFlow = ai.defineFlow(
  {
    name: 'aiScoreProposalFlow',
    inputSchema: AIScoreProposalInputSchema,
    outputSchema: AIScoreProposalOutputSchema,
  },
  async input => {
    const {output} = await aiScoreProposalPrompt(input);
    return output!;
  }
);
