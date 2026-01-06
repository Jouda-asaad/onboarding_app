import './OpsHeatmap.css';

const OpsHeatmap = ({ data }) => {
    if (!data || data.length === 0) {
        return (
            <div className="heatmap-empty">
                <p>No agent data available</p>
            </div>
        );
    }

    const maxLoad = Math.max(...data.map(d => d.loadScore));

    const getLoadColor = (loadScore) => {
        const intensity = loadScore / maxLoad;
        if (intensity > 0.75) return 'critical';
        if (intensity > 0.5) return 'high';
        if (intensity > 0.25) return 'medium';
        return 'low';
    };

    const getLoadOpacity = (loadScore) => {
        return Math.max(0.3, loadScore / maxLoad);
    };

    // Group agents by department
    const departments = [...new Set(data.map(a => a.department))];

    return (
        <div className="ops-heatmap">
            <div className="heatmap-legend">
                <span className="legend-label">Load:</span>
                <div className="legend-scale">
                    <div className="scale-item low">Low</div>
                    <div className="scale-item medium">Med</div>
                    <div className="scale-item high">High</div>
                    <div className="scale-item critical">Critical</div>
                </div>
            </div>

            <div className="heatmap-grid">
                {departments.map(dept => (
                    <div key={dept} className="department-section">
                        <div className="department-label">{dept}</div>
                        <div className="agents-row">
                            {data
                                .filter(agent => agent.department === dept)
                                .map((agent, index) => (
                                    <div
                                        key={agent.id}
                                        className={`agent-cell ${getLoadColor(agent.loadScore)} animate-scale-in`}
                                        style={{
                                            animationDelay: `${index * 0.1}s`,
                                            '--load-opacity': getLoadOpacity(agent.loadScore)
                                        }}
                                        title={`${agent.name}: ${agent.inProgressTasks + agent.pendingTasks} active tasks`}
                                    >
                                        <div className="agent-avatar">
                                            {agent.initials}
                                        </div>
                                        <div className="agent-info">
                                            <span className="agent-name">{agent.name.split(' ')[0]}</span>
                                            <span className="agent-tasks">
                                                <span className="task-count in-progress">{agent.inProgressTasks}</span>
                                                <span className="task-separator">/</span>
                                                <span className="task-count pending">{agent.pendingTasks}</span>
                                            </span>
                                        </div>
                                        <div className="load-indicator">
                                            <div
                                                className="load-bar"
                                                style={{ width: `${(agent.loadScore / maxLoad) * 100}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="heatmap-summary">
                <div className="summary-item">
                    <span className="summary-value">
                        {data.reduce((sum, a) => sum + a.inProgressTasks, 0)}
                    </span>
                    <span className="summary-label">In Progress</span>
                </div>
                <div className="summary-item">
                    <span className="summary-value">
                        {data.reduce((sum, a) => sum + a.pendingTasks, 0)}
                    </span>
                    <span className="summary-label">Pending</span>
                </div>
                <div className="summary-item">
                    <span className="summary-value">
                        {data.filter(a => a.loadLevel === 'critical' || a.loadLevel === 'high').length}
                    </span>
                    <span className="summary-label">Overloaded</span>
                </div>
            </div>
        </div>
    );
};

export default OpsHeatmap;
