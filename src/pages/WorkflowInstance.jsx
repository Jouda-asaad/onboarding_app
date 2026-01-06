import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useWorkflow } from '../context/WorkflowContext';
import { calculateProgress, formatCurrency, formatDate, formatRelativeTime } from '../utils/calculations';
import './WorkflowInstance.css';

const WorkflowInstance = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { instances, agents, updateStep, completeStep, addStepToInstance, addBlocker, updateBlocker } = useWorkflow();

    const instance = instances.find(i => i.id === id);
    const [activeTab, setActiveTab] = useState('steps');
    const [showAddStep, setShowAddStep] = useState(false);
    const [showAddBlocker, setShowAddBlocker] = useState(false);
    const [newStep, setNewStep] = useState({ title: '', description: '', estimatedDays: 1, required: true });
    const [newBlocker, setNewBlocker] = useState({ title: '', description: '', severity: 'medium', stepId: '' });

    if (!instance) {
        return (
            <div className="page-container">
                <div className="empty-state">
                    <h2>Workflow not found</h2>
                    <Link to="/workflows" className="btn btn-primary">Back to Workflows</Link>
                </div>
            </div>
        );
    }

    const progress = calculateProgress(instance);
    const owner = agents.find(a => a.id === instance.assignedAgent);
    const getAgent = (id) => agents.find(a => a.id === id);

    const handleCompleteStep = (stepId) => {
        completeStep(instance.id, stepId);
    };

    const handleAddStep = () => {
        if (!newStep.title) return;
        addStepToInstance(instance.id, newStep);
        setNewStep({ title: '', description: '', estimatedDays: 1, required: true });
        setShowAddStep(false);
    };

    const handleAddBlocker = () => {
        if (!newBlocker.title) return;
        addBlocker(instance.id, newBlocker);
        setNewBlocker({ title: '', description: '', severity: 'medium', stepId: '' });
        setShowAddBlocker(false);
    };

    const handleResolveBlocker = (blockerId) => {
        updateBlocker(instance.id, blockerId, { status: 'resolved' });
    };

    return (
        <div className="page-container">
            {/* Breadcrumb */}
            <nav className="breadcrumb animate-fade-in">
                <Link to="/workflows">Workflows</Link>
                <span>/</span>
                <span>{instance.clientName}</span>
            </nav>

            {/* Header */}
            <div className="instance-header animate-fade-in-up">
                <div className="header-main">
                    <div className="header-left">
                        <div className={`status-indicator ${instance.status}`}></div>
                        <div>
                            <h1>{instance.clientName}</h1>
                            <p className="instance-email">{instance.clientEmail}</p>
                        </div>
                    </div>
                    <div className="header-right">
                        <div className="header-stat">
                            <span className="stat-value">{formatCurrency(instance.dealValue)}</span>
                            <span className="stat-label">Deal Value</span>
                        </div>
                        <div className="header-stat">
                            <span className="stat-value">{progress}%</span>
                            <span className="stat-label">Progress</span>
                        </div>
                        <span className={`badge badge-${instance.priority === 'critical' ? 'danger' : instance.priority === 'high' ? 'warning' : 'info'}`}>
                            {instance.priority}
                        </span>
                    </div>
                </div>

                <div className="progress-bar large">
                    <div
                        className="progress-bar-fill"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </div>

            {/* Tabs */}
            <div className="tabs">
                <button
                    className={`tab ${activeTab === 'steps' ? 'active' : ''}`}
                    onClick={() => setActiveTab('steps')}
                >
                    Steps ({instance.steps.length})
                </button>
                <button
                    className={`tab ${activeTab === 'blockers' ? 'active' : ''}`}
                    onClick={() => setActiveTab('blockers')}
                >
                    Blockers ({instance.blockers.filter(b => b.status !== 'resolved').length})
                </button>
                <button
                    className={`tab ${activeTab === 'audit' ? 'active' : ''}`}
                    onClick={() => setActiveTab('audit')}
                >
                    Audit Log
                </button>
            </div>

            {/* Steps Tab */}
            {activeTab === 'steps' && (
                <div className="steps-container animate-fade-in">
                    <div className="steps-header">
                        <h3>Workflow Steps</h3>
                        <button className="btn btn-secondary btn-sm" onClick={() => setShowAddStep(true)}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                            Add Step
                        </button>
                    </div>

                    <div className="steps-timeline">
                        {instance.steps.map((step, index) => {
                            const assignee = getAgent(step.assignee);
                            return (
                                <div
                                    key={step.id}
                                    className={`step-item ${step.status} animate-fade-in-left`}
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                    <div className="step-connector">
                                        <div className="step-dot">
                                            {step.status === 'completed' && (
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" width="14" height="14">
                                                    <polyline points="20,6 9,17 4,12" />
                                                </svg>
                                            )}
                                            {step.status === 'in-progress' && <div className="pulse-dot"></div>}
                                        </div>
                                        {index < instance.steps.length - 1 && <div className="step-line"></div>}
                                    </div>

                                    <div className="step-card">
                                        <div className="step-card-header">
                                            <div>
                                                <h4>{step.title}</h4>
                                                {step.description && <p>{step.description}</p>}
                                            </div>
                                            <span className={`badge badge-${step.status === 'completed' ? 'success' : step.status === 'in-progress' ? 'primary' : 'info'}`}>
                                                {step.status.replace('-', ' ')}
                                            </span>
                                        </div>

                                        <div className="step-meta">
                                            {assignee && (
                                                <div className="meta-item">
                                                    <div className="avatar avatar-sm">
                                                        <span>{assignee.initials}</span>
                                                    </div>
                                                    <span>{assignee.name}</span>
                                                </div>
                                            )}
                                            <div className="meta-item">
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                                                    <circle cx="12" cy="12" r="10" />
                                                    <path d="M12 6v6l4 2" />
                                                </svg>
                                                <span>{step.estimatedDays} day{step.estimatedDays > 1 ? 's' : ''}</span>
                                            </div>
                                            {step.required && (
                                                <span className="badge badge-warning">Required</span>
                                            )}
                                        </div>

                                        {step.status === 'in-progress' && (
                                            <div className="step-actions">
                                                <button
                                                    className="btn btn-success btn-sm"
                                                    onClick={() => handleCompleteStep(step.id)}
                                                >
                                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                                                        <polyline points="20,6 9,17 4,12" />
                                                    </svg>
                                                    Mark Complete
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Add Step Modal */}
                    {showAddStep && (
                        <div className="modal-overlay" onClick={() => setShowAddStep(false)}>
                            <div className="modal" onClick={e => e.stopPropagation()}>
                                <div className="modal-header">
                                    <h3 className="modal-title">Add New Step</h3>
                                    <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setShowAddStep(false)}>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                                            <path d="M18 6L6 18M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                                <div className="modal-body">
                                    <div className="input-group">
                                        <label className="input-label">Step Title *</label>
                                        <input
                                            type="text"
                                            className="input"
                                            placeholder="e.g., Additional Verification"
                                            value={newStep.title}
                                            onChange={(e) => setNewStep(prev => ({ ...prev, title: e.target.value }))}
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">Description</label>
                                        <textarea
                                            className="input"
                                            placeholder="Describe this step..."
                                            value={newStep.description}
                                            onChange={(e) => setNewStep(prev => ({ ...prev, description: e.target.value }))}
                                        />
                                    </div>
                                    <div className="form-row">
                                        <div className="input-group">
                                            <label className="input-label">Estimated Days</label>
                                            <input
                                                type="number"
                                                className="input"
                                                value={newStep.estimatedDays}
                                                onChange={(e) => setNewStep(prev => ({ ...prev, estimatedDays: parseInt(e.target.value) || 1 }))}
                                            />
                                        </div>
                                        <div className="input-group">
                                            <label className="checkbox-label">
                                                <input
                                                    type="checkbox"
                                                    checked={newStep.required}
                                                    onChange={(e) => setNewStep(prev => ({ ...prev, required: e.target.checked }))}
                                                />
                                                <span>Required Step</span>
                                            </label>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button className="btn btn-secondary" onClick={() => setShowAddStep(false)}>Cancel</button>
                                    <button className="btn btn-primary" onClick={handleAddStep}>Add Step</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Blockers Tab */}
            {activeTab === 'blockers' && (
                <div className="blockers-container animate-fade-in">
                    <div className="blockers-header">
                        <h3>Active Blockers</h3>
                        <button className="btn btn-secondary btn-sm" onClick={() => setShowAddBlocker(true)}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                            Add Blocker
                        </button>
                    </div>

                    <div className="blockers-grid">
                        {instance.blockers.filter(b => b.status !== 'resolved').map((blocker, index) => (
                            <div
                                key={blocker.id}
                                className={`blocker-card ${blocker.severity} animate-fade-in-up`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="blocker-header">
                                    <span className={`badge badge-${blocker.severity === 'critical' ? 'danger' : blocker.severity === 'high' ? 'warning' : 'info'}`}>
                                        {blocker.severity}
                                    </span>
                                    <span className="blocker-date">{formatRelativeTime(blocker.createdAt)}</span>
                                </div>
                                <h4>{blocker.title}</h4>
                                <p>{blocker.description}</p>
                                <div className="blocker-footer">
                                    <button
                                        className="btn btn-success btn-sm"
                                        onClick={() => handleResolveBlocker(blocker.id)}
                                    >
                                        Resolve
                                    </button>
                                </div>
                            </div>
                        ))}

                        {instance.blockers.filter(b => b.status !== 'resolved').length === 0 && (
                            <div className="empty-blockers-large">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="48" height="48">
                                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                                    <path d="M22 4L12 14.01l-3-3" />
                                </svg>
                                <h4>No Active Blockers</h4>
                                <p>All issues have been resolved</p>
                            </div>
                        )}
                    </div>

                    {/* Add Blocker Modal */}
                    {showAddBlocker && (
                        <div className="modal-overlay" onClick={() => setShowAddBlocker(false)}>
                            <div className="modal" onClick={e => e.stopPropagation()}>
                                <div className="modal-header">
                                    <h3 className="modal-title">Add Blocker</h3>
                                    <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setShowAddBlocker(false)}>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                                            <path d="M18 6L6 18M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>
                                <div className="modal-body">
                                    <div className="input-group">
                                        <label className="input-label">Blocker Title *</label>
                                        <input
                                            type="text"
                                            className="input"
                                            placeholder="e.g., Missing document"
                                            value={newBlocker.title}
                                            onChange={(e) => setNewBlocker(prev => ({ ...prev, title: e.target.value }))}
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">Description</label>
                                        <textarea
                                            className="input"
                                            placeholder="Describe the blocker..."
                                            value={newBlocker.description}
                                            onChange={(e) => setNewBlocker(prev => ({ ...prev, description: e.target.value }))}
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">Severity</label>
                                        <select
                                            className="input"
                                            value={newBlocker.severity}
                                            onChange={(e) => setNewBlocker(prev => ({ ...prev, severity: e.target.value }))}
                                        >
                                            <option value="low">Low</option>
                                            <option value="medium">Medium</option>
                                            <option value="high">High</option>
                                            <option value="critical">Critical</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button className="btn btn-secondary" onClick={() => setShowAddBlocker(false)}>Cancel</button>
                                    <button className="btn btn-primary" onClick={handleAddBlocker}>Add Blocker</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Audit Log Tab */}
            {activeTab === 'audit' && (
                <div className="audit-container animate-fade-in">
                    <h3>Audit Log</h3>
                    <div className="audit-timeline">
                        {[...instance.auditLog].reverse().map((log, index) => (
                            <div
                                key={index}
                                className="audit-item animate-fade-in-left"
                                style={{ animationDelay: `${index * 0.03}s` }}
                            >
                                <div className="audit-time">
                                    {formatDate(log.timestamp)}
                                    <span>{new Date(log.timestamp).toLocaleTimeString('en-MY', { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <div className="audit-content">
                                    <span className="audit-action">{log.action}</span>
                                    {log.user && (
                                        <span className="audit-user">by {getAgent(log.user)?.name || log.user}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default WorkflowInstance;
