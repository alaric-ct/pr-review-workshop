import axios from "axios";
import { normalizeZip } from "../helpers/strings";

export type FloodRisk = { level: "LOW" | "MEDIUM" | "HIGH"; zoneCode?: string };

const FLOOD_VENDOR_URL =
    process.env.FLOOD_VENDOR_URL ?? "http://localhost:4010";

export const floodClient = {
    async getRisk(zipCode: string): Promise<FloodRisk> {
        const res = await axios.get<FloodRisk>(`${FLOOD_VENDOR_URL}/v1/risk`, {
            params: { zip: normalizeZip(zipCode) },
            timeout: 5000,
        });
        return res.data;
    },
};
