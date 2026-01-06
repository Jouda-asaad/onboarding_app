import { formatCurrency } from '../utils/calculations';
import './RevenueAtRiskChart.css';

const RevenueAtRiskChart = ({ data }) => {
    if (!data || data.length === 0) {
        return (
            <div className="chart-empty">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                    <path d="M22 4L12 14.01l-3-3" />
                </svg>
                <p>No revenue at risk</p>
            </div>
        );
    }

    const maxRisk = Math.max(...data.map(d => d.riskAmount));
    const maxDealValue = Math.max(...data.map(d => d.dealValue));

    const getBarColor = (priority) => {
        switch (priority) {
            case 'critical': return 'var(--danger)';
            case 'high': return 'var(--warning)';
            case 'medium': return 'var(--info)';
            default: return 'var(--accent-primary)';
        }
    };

    const getRiskLevel = (riskAmount) => {
        const percentage = (riskAmount / maxRisk) * 100;
        if (percentage > 66) return 'high';
        if (percentage > 33) return 'medium';
        return 'low';
    };

    return (
        <div className="revenue-chart">
            <div className="chart-legend">
                <div className="legend-item">
                    <span className="legend-dot critical"></span>
                    <span>Critical</span>
                </div>
                <div className="legend-item">
                    <span className="legend-dot high"></span>
                    <span>High</span>
                </div>
                <div className="legend-item">
                    <span className="legend-dot medium"></span>
                    <span>Medium</span>
                </div>
                <div className="legend-item">
                    <span className="legend-dot low"></span>
                    <span>Low</span>
                </div>
            </div>

            <div className="chart-bars">
                {data.slice(0, 5).map((item, index) => (
                    <div
                        key={item.id}
                        className="bar-row animate-fade-in-left"
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className="bar-label">
                            <span className="bar-client" title={item.clientName}>
                                {item.clientName}
                            </span>
                            <span className="bar-details">
                                {item.stallDays}d stalled • {formatCurrency(item.dealValue)}
                            </span>
                        </div>

                        <div className="bar-container">
                            <div
                                className={`bar-fill ${getRiskLevel(item.riskAmount)}`}
                                style={{
                                    width: `${Math.max(5, (item.riskAmount / maxRisk) * 100)}%`,
                                    background: getBarColor(item.priority)
                                }}
                            >
                                <span className="bar-value">{formatCurrency(item.riskAmount)}</span>
                            </div>
                        </div>

                        <div className={`bar-badge ${item.priority}`}>
                            {item.priority}
                        </div>
                    </div>
                ))}
            </div>

            {data.length > 5 && (
                <div className="chart-footer">
                    <span className="more-items">+{data.length - 5} more workflows</span>
                </div>
            )}
        </div>
    );
};

export default RevenueAtRiskChart;
