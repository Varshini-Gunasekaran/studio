'use server';
/**
 * @fileOverview Regenerates ad copy based on user feedback.
 *
 * - regenerateAdCopyWithFeedback - A function that regenerates ad copy based on user feedback.
 * - RegenerateAdCopyWithFeedbackInput - The input type for the regenerateAdCopyWithFeedback function.
 * - RegenerateAdCopyWithFeedbackOutput - The return type for the regenerateAdCopyWithFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RegenerateAdCopyWithFeedbackInputSchema = z.object({
  originalHeadline: z.string().describe('The original ad headline.'),
  originalBodyText: z.string().describe('The original ad body text.'),
  feedback: z.string().describe('Specific feedback on the ad copy (e.g., shorten the text, add a discount offer).'),
  productName: z.string().describe('The name of the product being advertised.'),
  targetAudience: z.string().describe('The target audience for the ad.'),
  desiredToneStyle: z.string().describe('The desired tone and style of the ad.'),
});
export type RegenerateAdCopyWithFeedbackInput = z.infer<typeof RegenerateAdCopyWithFeedbackInputSchema>;

const RegenerateAdCopyWithFeedbackOutputSchema = z.object({
  regeneratedHeadline: z.string().describe('The regenerated ad headline based on the feedback.'),
  regeneratedBodyText: z.string().describe('The regenerated ad body text based on the feedback.'),
});
export type RegenerateAdCopyWithFeedbackOutput = z.infer<typeof RegenerateAdCopyWithFeedbackOutputSchema>;

export async function regenerateAdCopyWithFeedback(input: RegenerateAdCopyWithFeedbackInput): Promise<RegenerateAdCopyWithFeedbackOutput> {
  return regenerateAdCopyWithFeedbackFlow(input);
}

const decideHowToApplyUserInstructions = ai.defineTool({
    name: 'decideHowToApplyUserInstructions',
    description: 'Decides how to apply user instructions to regenerate the ad copy.',
    inputSchema: z.object({
      feedback: z.string().describe('Specific feedback on the ad copy.'),
    }),
    outputSchema: z.string(),
  },
  async (input) => {
    // Placeholder implementation - replace with actual logic to process feedback
    // and decide how to apply it.
    return `Apply the following feedback: ${input.feedback}`;
  }
);

const prompt = ai.definePrompt({
  name: 'regenerateAdCopyWithFeedbackPrompt',
  tools: [decideHowToApplyUserInstructions],
  input: {schema: RegenerateAdCopyWithFeedbackInputSchema},
  output: {schema: RegenerateAdCopyWithFeedbackOutputSchema},
  prompt: `You are an expert advertising copywriter. Based on the user feedback, regenerate the ad copy.

Original Headline: {{{originalHeadline}}}
Original Body Text: {{{originalBodyText}}}
Feedback: {{{feedback}}}
Product Name: {{{productName}}}
Target Audience: {{{targetAudience}}}
Desired Tone/Style: {{{desiredToneStyle}}}

Apply feedback using tool: {{tools.decideHowToApplyUserInstructions feedback=feedback}}

Regenerated Headline: 
Regenerated Body Text: `,
});

const regenerateAdCopyWithFeedbackFlow = ai.defineFlow(
  {
    name: 'regenerateAdCopyWithFeedbackFlow',
    inputSchema: RegenerateAdCopyWithFeedbackInputSchema,
    outputSchema: RegenerateAdCopyWithFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      regeneratedHeadline: output?.regeneratedHeadline ?? 'Headline generation failed',
      regeneratedBodyText: output?.regeneratedBodyText ?? 'Body Text generation failed',
    };
  }
);
