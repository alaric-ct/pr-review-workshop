import { z } from "zod";

export const houseSchema = z.object({
    zipCode: z.string().min(5),
    yearBuilt: z.number().int(),
    roofAge: z.number().int().nonnegative().optional(),
    roofType: z.enum(["ASPHALT", "METAL", "TILE", "WOOD"]),
});

export type HouseData = z.infer<typeof houseSchema>;
