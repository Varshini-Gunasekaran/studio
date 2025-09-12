'use server';
/**
 * @fileOverview Generates ad copy variations based on product information.
 *
 * - generateAdCopyVariations - A function that generates ad copy variations.
 * - AdCopyInput - The input type for the generateAdCopyVariations function.
 * - AdCopyOutput - The return type for the generateAdCopyVariations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdCopyInputSchema = z.object({
  productName: z.string().describe('The name of the product being advertised.'),
  productDescription: z.string().describe('A detailed description of the product.'),
  targetAudience: z.string().describe('The intended target audience for the ad.'),
  toneStyle: z.string().describe('The desired tone and style of the ad copy (e.g., funny, serious, professional).'),
});
export type AdCopyInput = z.infer<typeof AdCopyInputSchema>;

const AdCopyOutputSchema = z.object({
  adVariations: z.array(
    z.object({
      headline: z.string().describe('The headline of the ad copy.'),
      bodyText: z.string().describe('The body text of the ad copy.'),
      imageSuggestion: z.string().describe('Suggestions for images or backgrounds. '),
    })
  ).length(5).describe('An array of exactly 5 ad copy variations.')
});
export type AdCopyOutput = z.infer<typeof AdCopyOutputSchema>;

export async function generateAdCopyVariations(input: AdCopyInput): Promise<AdCopyOutput> {
  return generateAdCopyVariationsFlow(input);
}

const generateAdCopyPrompt = ai.definePrompt({
  name: 'generateAdCopyPrompt',
  input: {schema: AdCopyInputSchema},
  output: {schema: AdCopyOutputSchema},
  prompt: `You are an expert advertising copywriter. Generate exactly 5 different ad copy variations, including a headline and body text, based on the following product information:

Product Name: {{{productName}}}
Product Description: {{{productDescription}}}
Target Audience: {{{targetAudience}}}
Desired Tone/Style: {{{toneStyle}}}

Each ad copy variation should also include suggestions for suitable images or backgrounds. You must provide exactly 5 variations.

Output in JSON format:
{{$schema}}`,
});

const generateAdCopyVariationsFlow = ai.defineFlow(
  {
    name: 'generateAdCopyVariationsFlow',
    inputSchema: AdCopyInputSchema,
    outputSchema: AdCopyOutputSchema,
  },
  async input => {
    const {output} = await generateAdCopyPrompt(input);
    return output!;
  }
);
