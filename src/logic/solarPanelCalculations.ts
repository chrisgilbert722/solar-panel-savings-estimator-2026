export interface SolarPanelInput {
    solarRegion: 'low' | 'average' | 'high';
    monthlyBill: '100' | '150' | '200' | '250' | '300+';
    systemSize: '4' | '6' | '8' | '10' | '12+';
    incentives: 'no' | 'yes';
    financing: 'cash' | 'loan';
}

export interface SolarPanelResult {
    annualSavingsLow: number;
    annualSavingsHigh: number;
    lifetimeSavings: number;
    systemCost: number;
    netCostAfterIncentives: number;
    paybackYears: number;
    co2Offset: number;
}

export const defaultValues: SolarPanelInput = {
    solarRegion: 'average',
    monthlyBill: '200',
    systemSize: '8',
    incentives: 'yes',
    financing: 'loan'
};

export function calculateSolarPanel(input: SolarPanelInput): SolarPanelResult {
    const billAmounts: Record<string, number> = { '100': 100, '150': 150, '200': 200, '250': 250, '300+': 350 };
    const systemSizes: Record<string, number> = { '4': 4, '6': 6, '8': 8, '10': 10, '12+': 12 };
    const regionMultiplier: Record<string, number> = { low: 0.75, average: 1.0, high: 1.3 };
    const costPerWatt = 2.75;

    const monthlyBill = billAmounts[input.monthlyBill];
    const sizeKw = systemSizes[input.systemSize];
    const region = regionMultiplier[input.solarRegion];

    // Annual production: kW * sun hours * 365 * efficiency
    const avgSunHours = 4.5 * region;
    const annualKwh = sizeKw * avgSunHours * 365 * 0.85;
    const electricityRate = monthlyBill / 900; // Estimate rate from bill

    const annualSavingsBase = annualKwh * electricityRate;
    const annualSavingsLow = Math.round(annualSavingsBase * 0.85);
    const annualSavingsHigh = Math.round(annualSavingsBase * 1.15);

    const systemCost = sizeKw * 1000 * costPerWatt;
    const federalCredit = input.incentives === 'yes' ? systemCost * 0.30 : 0;
    const netCostAfterIncentives = Math.round(systemCost - federalCredit);

    const lifetimeSavings = Math.round(annualSavingsBase * 25 - netCostAfterIncentives);
    const paybackYears = Math.round(netCostAfterIncentives / annualSavingsBase * 10) / 10;
    const co2Offset = Math.round(annualKwh * 0.0007); // tons per year

    return {
        annualSavingsLow,
        annualSavingsHigh,
        lifetimeSavings,
        systemCost: Math.round(systemCost),
        netCostAfterIncentives,
        paybackYears,
        co2Offset
    };
}
