import { rateHouseRisk } from './houseRisk';
import { floodClient } from '../vendors/floodClient';

const sampleHouse = {
  zipCode: '75087',
  yearBuilt: 2004,
  roofAge: 8,
  roofType: 'ASPHALT',
};

describe('rateHouseRisk', () => {
  it('rates a house', async () => {
    jest.spyOn(floodClient, 'getRisk').mockResolvedValue({ level: 'LOW' });
    const result = await rateHouseRisk(JSON.stringify(sampleHouse));
    expect(result).toBeDefined();
  });
});
