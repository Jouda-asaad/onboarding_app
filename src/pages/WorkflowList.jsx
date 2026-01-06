import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useWorkflow } from '../context/WorkflowContext';
import { calculateProgress, formatCurrency, formatDate } from '../utils/calculations';
import './WorkflowList.css';

const WorkflowList = () => {
    const { instances, agents, templates } = useWorkflow();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('startDate');
    const [sortOrder, setSortOrder] = useState('desc');

    const getAgent = (id) => agents.find(a => a.id === id);

    const filteredInstances = useMemo(() => {
        return instances
            .filter(instance => {
                if (filter !== 'all' && instance.status !== filter) return false;
                if (search && !instance.clientName.toLowerCase().includes(search.toLowerCase())) return false;
                return true;
            })
            .sort((a, b) => {
                let aVal, bVal;
                switch (sortBy) {
                    case 'clientName':
                        aVal = a.clientName;
                        bVal = b.clientName;
                        break;
                    case 'dealValue':
                        aVal = a.dealValue;
                        bVal = b.dealValue;
                        break;
                    case 'progress':
                        aVal = calculateProgress(a);
                        bVal = calculateProgress(b);
                        break;
                    default:
                        aVal = new Date(a.startDate);
                        bVal = new Date(b.startDate);
                }
                if (sortOrder === 'asc') return aVal > bVal ? 1 : -1;
                return aVal < bVal ? 1 : -1;
            });
    }, [instances, filter, search, sortBy, sortOrder]);

    const statusCounts = useMemo(() => ({
        all: instances.length,
        'in-progress': instances.filter(i => i.status === 'in-progress').length,
        'at-risk': instances.filter(i => i.status === 'at-risk').length,
        completed: instances.filter(i => i.status === 'completed').length
    }), [instances]);

    const toggleSort = (column) => {
        if (sortBy === column) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(column);
            setSortOrder('desc');
        }
    };

    const StatusBadge = ({ status }) => {
        const config = {
            'in-progress': { label: 'In Progress', class: 'info' },
            'at-risk': { label: 'At Risk', class: 'danger' },
            'completed': { label: 'Completed', class: 'success' }
        };
        const { label, class: cls } = config[status] || { label: status, class: 'default' };
        return <span className={`badge badge-${cls}`}>{label}</span>;
    };

    const PriorityBadge = ({ priority }) => {
        const colors = {
            critical: 'danger',
            high: 'warning',
            medium: 'info',
            low: 'primary'
        };
        return <span className={`badge badge-${colors[priority] || 'primary'}`}>{priority}</span>;
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Workflows</h1>
                    <p className="page-subtitle">Manage client onboarding workflows</p>
                </div>
                <Link to="/templates" className="btn btn-primary">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    New Workflow
                </Link>
            </div>

            {/* Filters */}
            <div className="filters-bar animate-fade-in">
                <div className="filter-tabs">
                    {['all', 'in-progress', 'at-risk', 'completed'].map(status => (
                        <button
                            key={status}
                            className={`filter-tab ${filter === status ? 'active' : ''}`}
                            onClick={() => setFilter(status)}
                        >
                            {status === 'all' ? 'All' : status.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                            <span className="tab-count">{statusCounts[status]}</span>
                        </button>
                    ))}
                </div>

                <div className="filter-actions">
                    <div className="search-box">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                            <circle cx="11" cy="11" r="8" />
                            <path d="M21 21l-4.35-4.35" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search clients..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="table-container animate-fade-in-up">
                <table className="table workflow-table">
                    <thead>
                        <tr>
                            <th className="sortable" onClick={() => toggleSort('clientName')}>
                                Client
                                {sortBy === 'clientName' && (
                                    <span className="sort-icon">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                                )}
                            </th>
                            <th>Template</th>
                            <th className="sortable" onClick={() => toggleSort('dealValue')}>
                                Deal Value
                                {sortBy === 'dealValue' && (
                                    <span className="sort-icon">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                                )}
                            </th>
                            <th className="sortable" onClick={() => toggleSort('progress')}>
                                Progress
                                {sortBy === 'progress' && (
                                    <span className="sort-icon">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                                )}
                            </th>
                            <th>Status</th>
                            <th>Priority</th>
                            <th>Owner</th>
                            <th className="sortable" onClick={() => toggleSort('startDate')}>
                                Started
                                {sortBy === 'startDate' && (
                                    <span className="sort-icon">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                                )}
                            </th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredInstances.map((instance, index) => {
                            const progress = calculateProgress(instance);
                            const owner = getAgent(instance.assignedAgent);

                            return (
                                <tr
                                    key={instance.id}
                                    className="animate-fade-in"
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                    <td>
                                        <div className="client-cell">
                                            <span className="client-name">{instance.clientName}</span>
                                            <span className="client-email">{instance.clientEmail}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="template-name">{instance.templateName}</span>
                                    </td>
                                    <td className="deal-value">
                                        {formatCurrency(instance.dealValue, instance.currency)}
                                    </td>
                                    <td>
                                        <div className="progress-cell">
                                            <div className="progress-bar">
                                                <div
                                                    className="progress-bar-fill"
                                                    style={{ width: `${progress}%` }}
                                                ></div>
                                            </div>
                                            <span className="progress-text">{progress}%</span>
                                        </div>
                                    </td>
                                    <td><StatusBadge status={instance.status} /></td>
                                    <td><PriorityBadge priority={instance.priority} /></td>
                                    <td>
                                        {owner && (
                                            <div className="owner-cell">
                                                <div className="avatar avatar-sm">
                                                    <span>{owner.initials}</span>
                                                </div>
                                                <span className="owner-name">{owner.name.split(' ')[0]}</span>
                                            </div>
                                        )}
                                    </td>
                                    <td className="date-cell">{formatDate(instance.startDate)}</td>
                                    <td>
                                        <Link to={`/workflows/${instance.id}`} className="btn btn-ghost btn-sm">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                                                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                                                <polyline points="15,3 21,3 21,9" />
                                                <line x1="10" y1="14" x2="21" y2="3" />
                                            </svg>
                                        </Link>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                {filteredInstances.length === 0 && (
                    <div className="empty-state">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="empty-state-icon">
                            <path d="M3 12h4l3-9 4 18 3-9h4" />
                        </svg>
                        <h4 className="empty-state-title">No workflows found</h4>
                        <p className="empty-state-text">
                            {search ? 'Try adjusting your search terms' : 'Create your first workflow from a template'}
                        </p>
                        <Link to="/templates" className="btn btn-primary">
                            View Templates
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WorkflowList;
