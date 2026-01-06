import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useWorkflow } from '../context/WorkflowContext';
import {
    calculateRevenueAtRisk,
    calculateOpsLoad,
    getDashboardMetrics,
    formatCurrency
} from '../utils/calculations';
import RevenueAtRiskChart from '../components/RevenueAtRiskChart';
import OpsHeatmap from '../components/OpsHeatmap';
import './Dashboard.css';

const Dashboard = () => {
    const { instances, agents, getAllActiveBlockers } = useWorkflow();

    const metrics = useMemo(() => getDashboardMetrics(instances), [instances]);
    const riskData = useMemo(() => calculateRevenueAtRisk(instances), [instances]);
    const opsLoad = useMemo(() => calculateOpsLoad(instances, agents), [instances, agents]);
    const blockers = useMemo(() => getAllActiveBlockers(), [getAllActiveBlockers]);

    const recentActivity = useMemo(() => {
        const allLogs = [];
        instances.forEach(instance => {
            instance.auditLog.slice(-3).forEach(log => {
                allLogs.push({
                    ...log,
                    clientName: instance.clientName,
                    instanceId: instance.id
                });
            });
        });
        return allLogs
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
            .slice(0, 5);
    }, [instances]);

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Dashboard</h1>
                    <p className="page-subtitle">Overview of all onboarding workflows</p>
                </div>
                <Link to="/workflows" className="btn btn-primary">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    New Workflow
                </Link>
            </div>

            {/* Metric Cards */}
            <div className="metrics-grid animate-fade-in-up">
                <div className="metric-card">
                    <div className="metric-icon pipeline">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                        </svg>
                    </div>
                    <div className="metric-content">
                        <span className="metric-value">{formatCurrency(metrics.pipelineValue)}</span>
                        <span className="metric-label">Pipeline Value</span>
                    </div>
                </div>

                <div className="metric-card danger">
                    <div className="metric-icon danger">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                            <path d="M12 9v4M12 17h.01" />
                        </svg>
                    </div>
                    <div className="metric-content">
                        <span className="metric-value">{formatCurrency(metrics.totalRevenueAtRisk)}</span>
                        <span className="metric-label">Revenue at Risk</span>
                    </div>
                    <div className="metric-trend down">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                            <path d="M7 17l9.2-9.2M17 17V7H7" />
                        </svg>
                        {metrics.atRiskDeals} at risk
                    </div>
                </div>

                <div className="metric-card">
                    <div className="metric-icon success">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                            <path d="M22 4L12 14.01l-3-3" />
                        </svg>
                    </div>
                    <div className="metric-content">
                        <span className="metric-value">{metrics.completionRate}%</span>
                        <span className="metric-label">Completion Rate</span>
                    </div>
                    <div className="metric-trend up">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                            <path d="M7 7l9.2 9.2M17 7v10H7" />
                        </svg>
                        {metrics.completedDeals} done
                    </div>
                </div>

                <div className="metric-card">
                    <div className="metric-icon warning">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 6v6l4 2" />
                        </svg>
                    </div>
                    <div className="metric-content">
                        <span className="metric-value">{metrics.avgCompletionDays} days</span>
                        <span className="metric-label">Avg. Completion</span>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="charts-grid">
                <div className="chart-card animate-fade-in-up stagger-1">
                    <div className="chart-header">
                        <h3>Revenue at Risk</h3>
                        <span className="chart-subtitle">Stall Time × Deal Value</span>
                    </div>
                    <RevenueAtRiskChart data={riskData} />
                </div>

                <div className="chart-card animate-fade-in-up stagger-2">
                    <div className="chart-header">
                        <h3>Ops Load Heatmap</h3>
                        <span className="chart-subtitle">Tasks per Agent</span>
                    </div>
                    <OpsHeatmap data={opsLoad} />
                </div>
            </div>

            {/* Bottom Section */}
            <div className="bottom-grid">
                {/* Blockers Card */}
                <div className="card blockers-card animate-fade-in-up stagger-3">
                    <div className="card-header">
                        <h3>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 8v4M12 16h.01" />
                            </svg>
                            Active Blockers
                        </h3>
                        <Link to="/blockers" className="btn btn-ghost btn-sm">View All</Link>
                    </div>
                    <div className="blockers-list">
                        {blockers.length === 0 ? (
                            <div className="empty-blockers">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="40" height="40">
                                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                                    <path d="M22 4L12 14.01l-3-3" />
                                </svg>
                                <p>No active blockers</p>
                            </div>
                        ) : (
                            blockers.slice(0, 4).map(blocker => (
                                <Link
                                    key={blocker.id}
                                    to={`/workflows/${blocker.instanceId}`}
                                    className="blocker-item"
                                >
                                    <div className={`blocker-severity ${blocker.severity}`}></div>
                                    <div className="blocker-content">
                                        <span className="blocker-title">{blocker.title}</span>
                                        <span className="blocker-client">{blocker.clientName}</span>
                                    </div>
                                    <span className={`badge badge-${blocker.severity === 'critical' ? 'danger' : blocker.severity === 'high' ? 'warning' : 'info'}`}>
                                        {blocker.severity}
                                    </span>
                                </Link>
                            ))
                        )}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="card activity-card animate-fade-in-up stagger-4">
                    <div className="card-header">
                        <h3>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12,6 12,12 16,14" />
                            </svg>
                            Recent Activity
                        </h3>
                    </div>
                    <div className="activity-list">
                        {recentActivity.map((activity, index) => (
                            <Link
                                key={index}
                                to={`/workflows/${activity.instanceId}`}
                                className="activity-item"
                            >
                                <div className="activity-dot"></div>
                                <div className="activity-content">
                                    <span className="activity-action">{activity.action}</span>
                                    <span className="activity-client">{activity.clientName}</span>
                                </div>
                                <span className="activity-time">
                                    {new Date(activity.timestamp).toLocaleDateString('en-MY', {
                                        month: 'short',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
