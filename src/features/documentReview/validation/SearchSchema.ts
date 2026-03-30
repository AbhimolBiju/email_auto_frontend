import * as z from "zod";
export const SearchSchema = z.object({
  query: z.string().optional(),
  filter: z.enum(['All Documents', 'Pending Review', 'Low-Confidence', 'Verified', 'Rejected']),
  timeframe: z.enum(['7 days', '30 days', '90 days', 'This Year']),
});

export type SearchFormValues = z.infer<typeof SearchSchema>;