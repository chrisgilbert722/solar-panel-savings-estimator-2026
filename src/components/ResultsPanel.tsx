import { SolarPanelResult } from '../logic/solarPanelCalculations';
interface ResultsPanelProps { result: SolarPanelResult; }
export default function ResultsPanel({ result }: ResultsPanelProps) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const bg = result.paybackYears <= 8 ? 'var(--color-positive)' : 'var(--color-negative)';
    return (
        <div className="results-panel" style={{ background: bg }}>
            <h2>Estimated Annual Solar Savings</h2>
            <div className="hero-number">{fmt(result.annualSavingsLow)} – {fmt(result.annualSavingsHigh)}</div>
            <div className="hero-label">per year in electricity savings</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.lifetimeSavings)}</div><div className="stat-label">25-Year Savings</div></div>
                <div className="secondary-stat"><div className="stat-value">{result.paybackYears} yrs</div><div className="stat-label">Payback Period</div></div>
                <div className="secondary-stat"><div className="stat-value">{result.co2Offset} tons</div><div className="stat-label">CO₂ Offset/Year</div></div>
            </div>
        </div>
    );
}
