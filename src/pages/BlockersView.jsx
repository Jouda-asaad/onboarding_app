import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useWorkflow } from '../context/WorkflowContext';
import { formatCurrency, formatRelativeTime } from '../utils/calculations';
import './BlockersView.css';

const BlockersView = () => {
    const { instances, updateBlocker, agents } = useWorkflow();
    const [draggedCard, setDraggedCard] = useState(null);

    // Get all blockers with instance info
    const allBlockers = useMemo(() => {
        const blockers = [];
        instances.forEach(instance => {
            instance.blockers.forEach(blocker => {
                blockers.push({
                    ...blocker,
                    instanceId: instance.id,
                    clientName: instance.clientName,
                    dealValue: instance.dealValue
                });
            });
        });
        return blockers;
    }, [instances]);

    const columns = {
        'identified': {
            title: 'Identified',
            color: 'var(--danger)',
            items: allBlockers.filter(b => b.status === 'identified')
        },
        'in-progress': {
            title: 'In Progress',
            color: 'var(--warning)',
            items: allBlockers.filter(b => b.status === 'in-progress')
        },
        'resolved': {
            title: 'Resolved',
            color: 'var(--success)',
            items: allBlockers.filter(b => b.status === 'resolved')
        }
    };

    const handleDragStart = (e, blocker) => {
        setDraggedCard(blocker);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, newStatus) => {
        e.preventDefault();
        if (draggedCard && draggedCard.status !== newStatus) {
            updateBlocker(draggedCard.instanceId, draggedCard.id, { status: newStatus });
        }
        setDraggedCard(null);
    };

    const handleDragEnd = () => {
        setDraggedCard(null);
    };

    const getAssigneeName = (assigneeId) => {
        const agent = agents.find(a => a.id === assigneeId);
        return agent ? agent.name.split(' ')[0] : 'Unassigned';
    };

    return (
        <div className="page-container blockers-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Blockers</h1>
                    <p className="page-subtitle">Drag and drop to update blocker status</p>
                </div>
                <div className="header-stats">
                    <div className="stat-pill critical">
                        <span className="stat-count">{columns['identified'].items.length}</span>
                        <span className="stat-label">Identified</span>
                    </div>
                    <div className="stat-pill warning">
                        <span className="stat-count">{columns['in-progress'].items.length}</span>
                        <span className="stat-label">In Progress</span>
                    </div>
                    <div className="stat-pill success">
                        <span className="stat-count">{columns['resolved'].items.length}</span>
                        <span className="stat-label">Resolved</span>
                    </div>
                </div>
            </div>

            <div className="kanban-board animate-fade-in">
                {Object.entries(columns).map(([status, column]) => (
                    <div
                        key={status}
                        className={`kanban-column ${draggedCard ? 'drag-active' : ''}`}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, status)}
                    >
                        <div className="column-header" style={{ '--column-color': column.color }}>
                            <div className="column-title">
                                <span className="column-dot"></span>
                                <h3>{column.title}</h3>
                            </div>
                            <span className="column-count">{column.items.length}</span>
                        </div>

                        <div className="column-content">
                            {column.items.map((blocker, index) => (
                                <div
                                    key={blocker.id}
                                    className={`kanban-card ${blocker.severity} ${draggedCard?.id === blocker.id ? 'dragging' : ''} animate-fade-in-up`}
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                    draggable
                                    onDragStart={(e) => handleDragStart(e, blocker)}
                                    onDragEnd={handleDragEnd}
                                >
                                    <div className="card-header">
                                        <span className={`severity-badge ${blocker.severity}`}>
                                            {blocker.severity}
                                        </span>
                                        <span className="card-time">{formatRelativeTime(blocker.createdAt)}</span>
                                    </div>

                                    <h4 className="card-title">{blocker.title}</h4>
                                    <p className="card-desc">{blocker.description}</p>

                                    <Link to={`/workflows/${blocker.instanceId}`} className="card-client">
                                        <span className="client-name">{blocker.clientName}</span>
                                        <span className="client-value">{formatCurrency(blocker.dealValue)}</span>
                                    </Link>

                                    <div className="card-footer">
                                        <div className="assignee">
                                            <div className="avatar avatar-sm">
                                                <span>{getAssigneeName(blocker.assignee).charAt(0)}</span>
                                            </div>
                                            <span>{getAssigneeName(blocker.assignee)}</span>
                                        </div>
                                        {blocker.dueDate && (
                                            <span className="due-date">
                                                Due {new Date(blocker.dueDate).toLocaleDateString('en-MY', { month: 'short', day: 'numeric' })}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}

                            {column.items.length === 0 && (
                                <div className="empty-column">
                                    {status === 'resolved' ? (
                                        <>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="32" height="32">
                                                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                                                <path d="M22 4L12 14.01l-3-3" />
                                            </svg>
                                            <p>Resolved blockers appear here</p>
                                        </>
                                    ) : (
                                        <>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="32" height="32">
                                                <circle cx="12" cy="12" r="10" />
                                                <path d="M8 12h8" />
                                            </svg>
                                            <p>No blockers</p>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default BlockersView;
