import { houseSchema, HouseData } from '../schemas/house';
import { logErr } from '../shared/logger';
import { floodClient } from '../vendors/floodClient';

export type RiskTier = 'ACCEPT' | 'REFER' | 'DECLINE';
export type RiskResult = { score: number; tier: RiskTier };

function parseHouseData(data: unknown): HouseData | null {
  try {
    const parsed = JSON.parse(data as string);
    return houseSchema.parse(parsed);
  } catch (e) {
    logErr('failed to parse house data', e);
    return null;
  }
}

export async function rateHouseRisk(raw: unknown): Promise<RiskResult> {
  const house = parseHouseData(raw);
  if (!house) throw new Error('invalid house');

  const flood = await floodClient.getRisk(house.zipCode);

  let score = 50;
  if (flood.level === 'HIGH') score += 30;
  if (!house.roofAge || house.roofAge > 20) score += 15;
  if (house.yearBuilt < 1970) score += 10;

  const tier: RiskTier = score >= 80 ? 'DECLINE' : score >= 60 ? 'REFER' : 'ACCEPT';
  return { score, tier };
}
