import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useWorkflow } from '../context/WorkflowContext';
import { formatDate } from '../utils/calculations';
import './AuditLog.css';

const AuditLog = () => {
    const { instances, agents } = useWorkflow();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');

    const getAgent = (id) => agents.find(a => a.id === id);

    // Combine all audit logs
    const allLogs = useMemo(() => {
        const logs = [];
        instances.forEach(instance => {
            instance.auditLog.forEach(log => {
                logs.push({
                    ...log,
                    instanceId: instance.id,
                    clientName: instance.clientName,
                    templateName: instance.templateName
                });
            });
        });
        return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }, [instances]);

    const filteredLogs = useMemo(() => {
        return allLogs.filter(log => {
            if (search) {
                const searchLower = search.toLowerCase();
                if (!log.action.toLowerCase().includes(searchLower) &&
                    !log.clientName.toLowerCase().includes(searchLower)) {
                    return false;
                }
            }
            return true;
        });
    }, [allLogs, search]);

    // Group logs by date
    const groupedLogs = useMemo(() => {
        const groups = {};
        filteredLogs.forEach(log => {
            const date = new Date(log.timestamp).toDateString();
            if (!groups[date]) {
                groups[date] = [];
            }
            groups[date].push(log);
        });
        return groups;
    }, [filteredLogs]);

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Audit Log</h1>
                    <p className="page-subtitle">Complete history of all workflow activities</p>
                </div>
            </div>

            {/* Filters */}
            <div className="audit-filters animate-fade-in">
                <div className="search-box large">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                        <circle cx="11" cy="11" r="8" />
                        <path d="M21 21l-4.35-4.35" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search actions, clients..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="filter-info">
                    Showing {filteredLogs.length} of {allLogs.length} entries
                </div>
            </div>

            {/* Audit Table */}
            <div className="audit-table-container animate-fade-in-up">
                {Object.entries(groupedLogs).map(([date, logs], groupIndex) => (
                    <div key={date} className="audit-group">
                        <div className="audit-date-header">
                            <span className="date-badge">
                                {new Date(date).toLocaleDateString('en-MY', {
                                    weekday: 'long',
                                    month: 'long',
                                    day: 'numeric',
                                    year: 'numeric'
                                })}
                            </span>
                            <span className="date-count">{logs.length} actions</span>
                        </div>

                        <div className="table-container">
                            <table className="table table-compact audit-table">
                                <thead>
                                    <tr>
                                        <th style={{ width: '100px' }}>Time</th>
                                        <th style={{ width: '200px' }}>Client</th>
                                        <th>Action</th>
                                        <th style={{ width: '140px' }}>User</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {logs.map((log, index) => {
                                        const agent = getAgent(log.user);
                                        return (
                                            <tr
                                                key={`${log.timestamp}-${index}`}
                                                className="animate-fade-in"
                                                style={{ animationDelay: `${(groupIndex * 0.1) + (index * 0.02)}s` }}
                                            >
                                                <td className="time-cell">
                                                    {new Date(log.timestamp).toLocaleTimeString('en-MY', {
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </td>
                                                <td>
                                                    <Link to={`/workflows/${log.instanceId}`} className="client-link">
                                                        {log.clientName}
                                                    </Link>
                                                </td>
                                                <td className="action-cell">
                                                    <span className="action-text">{log.action}</span>
                                                </td>
                                                <td>
                                                    {agent ? (
                                                        <div className="user-cell">
                                                            <div className="avatar avatar-sm">
                                                                <span>{agent.initials}</span>
                                                            </div>
                                                            <span className="user-name">{agent.name.split(' ')[0]}</span>
                                                        </div>
                                                    ) : (
                                                        <span className="text-muted">System</span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ))}

                {filteredLogs.length === 0 && (
                    <div className="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="empty-state-icon">
                            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                            <path d="M14 2v6h6" />
                        </svg>
                        <h4 className="empty-state-title">No logs found</h4>
                        <p className="empty-state-text">Try adjusting your search terms</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AuditLog;
