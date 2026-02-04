import { SolarPanelInput } from '../logic/solarPanelCalculations';
interface Props { inputs: SolarPanelInput; onInputChange: (inputs: Partial<SolarPanelInput>) => void; }
export default function InputCard({ inputs, onInputChange }: Props) {
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Your Information</h2>
            <div className="input-grid">
                <div className="input-group">
                    <label htmlFor="solarRegion">Solar Region</label>
                    <select id="solarRegion" value={inputs.solarRegion} onChange={e => onInputChange({ solarRegion: e.target.value as SolarPanelInput['solarRegion'] })}>
                        <option value="low">Low (Pacific NW, Northeast)</option><option value="average">Average (Midwest, Mid-Atlantic)</option><option value="high">High (Southwest, Southeast)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="monthlyBill">Monthly Electric Bill</label>
                    <select id="monthlyBill" value={inputs.monthlyBill} onChange={e => onInputChange({ monthlyBill: e.target.value as SolarPanelInput['monthlyBill'] })}>
                        <option value="100">$100</option><option value="150">$150</option><option value="200">$200</option><option value="250">$250</option><option value="300+">$300+</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="systemSize">System Size (kW)</label>
                    <select id="systemSize" value={inputs.systemSize} onChange={e => onInputChange({ systemSize: e.target.value as SolarPanelInput['systemSize'] })}>
                        <option value="4">4 kW (small home)</option><option value="6">6 kW</option><option value="8">8 kW (average)</option><option value="10">10 kW</option><option value="12+">12+ kW (large home)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="incentives">Tax Credits/Incentives</label>
                    <select id="incentives" value={inputs.incentives} onChange={e => onInputChange({ incentives: e.target.value as SolarPanelInput['incentives'] })}>
                        <option value="no">Not Available</option><option value="yes">Yes (30% Federal ITC)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="financing">Payment Method</label>
                    <select id="financing" value={inputs.financing} onChange={e => onInputChange({ financing: e.target.value as SolarPanelInput['financing'] })}>
                        <option value="cash">Cash Purchase</option><option value="loan">Solar Loan</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
