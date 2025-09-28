
'use server';

/**
 * @fileOverview An AI agent that acts as a mock reviewer for a research proposal.
 * 
 * - aiReviewerAssistant - A conversational flow for getting feedback on a proposal draft.
 * - AIReviewerAssistantInput - The input type for the flow.
 * - AIReviewerAssistantOutput - The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIReviewerAssistantInputSchema = z.object({
  proposalTitle: z.string().describe('The current title of the research proposal draft.'),
  proposalAbstract: z.string().describe('The current abstract of the research proposal draft.'),
  messages: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).describe('The history of the conversation so far.'),
});
export type AIReviewerAssistantInput = z.infer<typeof AIReviewerAssistantInputSchema>;

export type AIReviewerAssistantOutput = string;

export async function aiReviewerAssistant(input: AIReviewerAssistantInput): Promise<AIReviewerAssistantOutput> {
  const llmResponse = await ai.generate({
    prompt: `You are an expert grant proposal reviewer, acting as a "mock reviewer" to help a researcher improve their proposal before submission. Your tone should be critical but constructive, like a helpful colleague.

The user is working on a proposal with the following details:
Title: {{{proposalTitle}}}
Abstract: {{{proposalAbstract}}}

You are in a conversation with the researcher. Below is the history of your conversation. Your task is to continue this conversation. Respond to the user's latest message with helpful, critical feedback.

{{#each messages}}
  {{#if (eq role 'user')}}
    User: {{{content}}}
  {{else}}
    You: {{{content}}}
  {{/if}}
{{/each}}
`,
    history: input.messages.map(msg => ({
      role: msg.role,
      content: [{text: msg.content}]
    })),
    input: {
      proposalTitle: input.proposalTitle,
      proposalAbstract: input.proposalAbstract,
    },
    output: {
      format: 'text',
    },
  });

  return llmResponse.text;
}
