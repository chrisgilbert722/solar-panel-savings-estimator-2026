import { SolarPanelResult, SolarPanelInput } from '../logic/solarPanelCalculations';
interface Props { result: SolarPanelResult; inputs: SolarPanelInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const regionLabels: Record<string, string> = { low: 'Low', average: 'Average', high: 'High' };
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Cost Breakdown</h2>
            <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
            <tbody>
                <tr><td>Solar Region</td><td style={{ textAlign: 'right' }}>{regionLabels[inputs.solarRegion]}</td></tr>
                <tr><td>System Size</td><td style={{ textAlign: 'right' }}>{inputs.systemSize} kW</td></tr>
                <tr><td>Tax Credits</td><td style={{ textAlign: 'right' }}>{inputs.incentives === 'yes' ? '30% Federal ITC' : 'None'}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Gross System Cost</td><td style={{ textAlign: 'right' }}>{fmt(result.systemCost)}</td></tr>
                <tr><td>Net Cost (After Incentives)</td><td style={{ textAlign: 'right' }}>{fmt(result.netCostAfterIncentives)}</td></tr>
                <tr><td>Annual Savings</td><td style={{ textAlign: 'right' }}>{fmt(result.annualSavingsLow)} – {fmt(result.annualSavingsHigh)}</td></tr>
                <tr style={{ fontWeight: 700, fontSize: '1.1rem', color: result.paybackYears <= 8 ? 'var(--color-positive)' : 'var(--color-negative)' }}><td>25-Year Net Savings</td><td style={{ textAlign: 'right' }}>{fmt(result.lifetimeSavings)}</td></tr>
            </tbody></table>
        </div>
    );
}
