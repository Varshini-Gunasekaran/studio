'use server';

import { generateAdCopyVariations, AdCopyInput, AdCopyOutput } from '@/ai/flows/generate-ad-copy-variations';
import { regenerateAdCopyWithFeedback, RegenerateAdCopyWithFeedbackInput, RegenerateAdCopyWithFeedbackOutput } from '@/ai/flows/regenerate-ad-copy-with-feedback';

export async function generateAdsAction(input: AdCopyInput): Promise<{ data?: AdCopyOutput; error?: string }> {
  try {
    const output = await generateAdCopyVariations(input);
    return { data: output };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unknown error occurred.' };
  }
}

export async function regenerateAdAction(input: RegenerateAdCopyWithFeedbackInput): Promise<{ data?: RegenerateAdCopyWithFeedbackOutput; error?: string }> {
  try {
    const output = await regenerateAdCopyWithFeedback(input);
    return { data: output };
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unknown error occurred.' };
  }
}
