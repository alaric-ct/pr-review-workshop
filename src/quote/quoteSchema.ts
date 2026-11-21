import { z } from "zod";

export const quoteSchema = z.object({
    quoteId: z.string(),
    agentId: z.string(),
    coverageAmount: z.number().positive(),
    yearBuilt: z.number().int(),
    roofAge: z.number().int().optional(),
    roofType: z.enum(["ASPHALT", "METAL", "TILE", "WOOD"]),
});

export type Quote = z.infer<typeof quoteSchema>;
