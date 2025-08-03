// This file holds the Genkit flow for generating color palette suggestions based on a theme.

'use server';

/**
 * @fileOverview Color palette suggestion AI agent.
 *
 * - suggestPaletteFromTheme - A function that handles the color palette suggestion process.
 * - SuggestPaletteFromThemeInput - The input type for the suggestPaletteFromTheme function.
 * - SuggestPaletteFromThemeOutput - The return type for the suggestPaletteFromTheme function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPaletteFromThemeInputSchema = z.object({
  theme: z.string().describe('A description of the desired color theme (e.g., ocean sunset, forest, etc.).'),
});
export type SuggestPaletteFromThemeInput = z.infer<typeof SuggestPaletteFromThemeInputSchema>;

const SuggestPaletteFromThemeOutputSchema = z.object({
  palettes: z.array(
    z.array(
      z.string().describe('A color in HEX format (e.g., #4682B4).')
    ).length(5).describe('A color palette containing 5 colors.')
  ).describe('An array of suggested color palettes.')
});
export type SuggestPaletteFromThemeOutput = z.infer<typeof SuggestPaletteFromThemeOutputSchema>;

export async function suggestPaletteFromTheme(input: SuggestPaletteFromThemeInput): Promise<SuggestPaletteFromThemeOutput> {
  return suggestPaletteFromThemeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestPaletteFromThemePrompt',
  input: {schema: SuggestPaletteFromThemeInputSchema},
  output: {schema: SuggestPaletteFromThemeOutputSchema},
  prompt: `You are a color palette expert. Given a theme, suggest several distinct color palettes that match the theme.  Each palette should consist of 5 colors, and the colors must be returned as an array of HEX color codes.

Theme: {{{theme}}}

Return at least three distinct palettes.`,
});

const suggestPaletteFromThemeFlow = ai.defineFlow(
  {
    name: 'suggestPaletteFromThemeFlow',
    inputSchema: SuggestPaletteFromThemeInputSchema,
    outputSchema: SuggestPaletteFromThemeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
