import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useWorkflow } from '../context/WorkflowContext';
import { documentTypes, assigneeRoles } from '../data/mockTemplates';
import { generateId } from '../utils/calculations';
import './TemplateBuilder.css';

const TemplateBuilder = () => {
    const navigate = useNavigate();
    const { templates, addTemplate, updateTemplate, deleteTemplate, createInstance, agents } = useWorkflow();
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [showNewWorkflow, setShowNewWorkflow] = useState(false);
    const [editingTemplate, setEditingTemplate] = useState(null);

    const [newWorkflow, setNewWorkflow] = useState({
        clientName: '',
        clientEmail: '',
        dealValue: '',
        priority: 'medium',
        assignedAgent: ''
    });

    const startNewTemplate = () => {
        setEditingTemplate({
            id: null,
            name: '',
            productType: '',
            description: '',
            steps: []
        });
        setIsEditing(true);
    };

    const editTemplate = (template) => {
        setEditingTemplate({ ...template, steps: [...template.steps] });
        setIsEditing(true);
    };

    const addStep = () => {
        setEditingTemplate(prev => ({
            ...prev,
            steps: [...prev.steps, {
                id: generateId('step'),
                title: '',
                description: '',
                required: true,
                estimatedDays: 1,
                documents: [],
                assigneeRole: ''
            }]
        }));
    };

    const updateStep = (index, updates) => {
        setEditingTemplate(prev => ({
            ...prev,
            steps: prev.steps.map((step, i) => i === index ? { ...step, ...updates } : step)
        }));
    };

    const removeStep = (index) => {
        setEditingTemplate(prev => ({
            ...prev,
            steps: prev.steps.filter((_, i) => i !== index)
        }));
    };

    const moveStep = (index, direction) => {
        const newIndex = index + direction;
        if (newIndex < 0 || newIndex >= editingTemplate.steps.length) return;

        setEditingTemplate(prev => {
            const steps = [...prev.steps];
            [steps[index], steps[newIndex]] = [steps[newIndex], steps[index]];
            return { ...prev, steps };
        });
    };

    const saveTemplate = () => {
        if (editingTemplate.id) {
            updateTemplate(editingTemplate.id, editingTemplate);
        } else {
            addTemplate(editingTemplate);
        }
        setIsEditing(false);
        setEditingTemplate(null);
    };

    const handleCreateWorkflow = () => {
        if (!selectedTemplate || !newWorkflow.clientName || !newWorkflow.dealValue) return;

        const instance = createInstance(selectedTemplate.id, {
            ...newWorkflow,
            dealValue: parseFloat(newWorkflow.dealValue)
        });

        if (instance) {
            navigate(`/workflows/${instance.id}`);
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Templates</h1>
                    <p className="page-subtitle">Build and manage workflow templates</p>
                </div>
                <button className="btn btn-primary" onClick={startNewTemplate}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    New Template
                </button>
            </div>

            {/* Template Editor */}
            {isEditing && editingTemplate && (
                <div className="template-editor card animate-fade-in-up">
                    <div className="editor-header">
                        <h3>{editingTemplate.id ? 'Edit Template' : 'New Template'}</h3>
                        <button className="btn btn-ghost btn-sm" onClick={() => setIsEditing(false)}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div className="editor-body">
                        <div className="form-row">
                            <div className="input-group">
                                <label className="input-label">Template Name</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="e.g., Malaysia Corporate Onboarding"
                                    value={editingTemplate.name}
                                    onChange={(e) => setEditingTemplate(prev => ({ ...prev, name: e.target.value }))}
                                />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Product Type</label>
                                <select
                                    className="input"
                                    value={editingTemplate.productType}
                                    onChange={(e) => setEditingTemplate(prev => ({ ...prev, productType: e.target.value }))}
                                >
                                    <option value="">Select type...</option>
                                    <option value="corporate-account">Corporate Account</option>
                                    <option value="individual-account">Individual Account</option>
                                    <option value="foreign-entity">Foreign Entity</option>
                                </select>
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Description</label>
                            <textarea
                                className="input"
                                placeholder="Describe this workflow template..."
                                value={editingTemplate.description}
                                onChange={(e) => setEditingTemplate(prev => ({ ...prev, description: e.target.value }))}
                            />
                        </div>

                        <div className="steps-section">
                            <div className="section-header">
                                <h4>Workflow Steps</h4>
                                <button className="btn btn-secondary btn-sm" onClick={addStep}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                                        <path d="M12 5v14M5 12h14" />
                                    </svg>
                                    Add Step
                                </button>
                            </div>

                            <div className="steps-list">
                                {editingTemplate.steps.map((step, index) => (
                                    <div key={step.id} className="step-card animate-fade-in-left" style={{ animationDelay: `${index * 0.05}s` }}>
                                        <div className="step-number">{index + 1}</div>
                                        <div className="step-content">
                                            <div className="step-row">
                                                <input
                                                    type="text"
                                                    className="input step-title-input"
                                                    placeholder="Step title"
                                                    value={step.title}
                                                    onChange={(e) => updateStep(index, { title: e.target.value })}
                                                />
                                                <input
                                                    type="number"
                                                    className="input step-days-input"
                                                    placeholder="Days"
                                                    value={step.estimatedDays}
                                                    onChange={(e) => updateStep(index, { estimatedDays: parseInt(e.target.value) || 1 })}
                                                />
                                                <select
                                                    className="input step-role-input"
                                                    value={step.assigneeRole}
                                                    onChange={(e) => updateStep(index, { assigneeRole: e.target.value })}
                                                >
                                                    <option value="">Assignee role...</option>
                                                    {assigneeRoles.map(role => (
                                                        <option key={role.id} value={role.id}>{role.name}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <textarea
                                                className="input step-desc-input"
                                                placeholder="Step description..."
                                                value={step.description}
                                                onChange={(e) => updateStep(index, { description: e.target.value })}
                                            />
                                            <div className="step-options">
                                                <label className="checkbox-label">
                                                    <input
                                                        type="checkbox"
                                                        checked={step.required}
                                                        onChange={(e) => updateStep(index, { required: e.target.checked })}
                                                    />
                                                    <span>Required</span>
                                                </label>
                                            </div>
                                        </div>
                                        <div className="step-actions">
                                            <button
                                                className="btn btn-ghost btn-icon btn-sm"
                                                onClick={() => moveStep(index, -1)}
                                                disabled={index === 0}
                                            >
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                                                    <path d="M18 15l-6-6-6 6" />
                                                </svg>
                                            </button>
                                            <button
                                                className="btn btn-ghost btn-icon btn-sm"
                                                onClick={() => moveStep(index, 1)}
                                                disabled={index === editingTemplate.steps.length - 1}
                                            >
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                                                    <path d="M6 9l6 6 6-6" />
                                                </svg>
                                            </button>
                                            <button
                                                className="btn btn-ghost btn-icon btn-sm danger"
                                                onClick={() => removeStep(index)}
                                            >
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                                                    <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                {editingTemplate.steps.length === 0 && (
                                    <div className="empty-steps">
                                        <p>No steps added yet. Click "Add Step" to begin building your workflow.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="editor-footer">
                        <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>Cancel</button>
                        <button
                            className="btn btn-primary"
                            onClick={saveTemplate}
                            disabled={!editingTemplate.name || editingTemplate.steps.length === 0}
                        >
                            Save Template
                        </button>
                    </div>
                </div>
            )}

            {/* Template Grid */}
            {!isEditing && (
                <div className="templates-grid animate-fade-in-up">
                    {templates.map((template, index) => (
                        <div
                            key={template.id}
                            className={`template-card card card-interactive ${selectedTemplate?.id === template.id ? 'selected' : ''}`}
                            onClick={() => setSelectedTemplate(template)}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="template-header">
                                <div className="template-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="3" y="3" width="18" height="18" rx="2" />
                                        <path d="M3 9h18" />
                                        <path d="M9 21V9" />
                                    </svg>
                                </div>
                                <div className="template-actions">
                                    <button
                                        className="btn btn-ghost btn-icon btn-sm"
                                        onClick={(e) => { e.stopPropagation(); editTemplate(template); }}
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <h4 className="template-name">{template.name}</h4>
                            <p className="template-desc">{template.description}</p>
                            <div className="template-meta">
                                <span className="template-steps">{template.steps.length} steps</span>
                                <span className="badge badge-primary">{template.productType}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Create Workflow Modal */}
            {selectedTemplate && !isEditing && (
                <div className="create-workflow-panel card animate-fade-in-up">
                    <div className="panel-header">
                        <h3>Start New Workflow</h3>
                        <p>Using template: <strong>{selectedTemplate.name}</strong></p>
                    </div>
                    <div className="panel-body">
                        <div className="form-row">
                            <div className="input-group">
                                <label className="input-label">Client Name *</label>
                                <input
                                    type="text"
                                    className="input"
                                    placeholder="Company or individual name"
                                    value={newWorkflow.clientName}
                                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, clientName: e.target.value }))}
                                />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Client Email</label>
                                <input
                                    type="email"
                                    className="input"
                                    placeholder="email@company.com"
                                    value={newWorkflow.clientEmail}
                                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, clientEmail: e.target.value }))}
                                />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="input-group">
                                <label className="input-label">Deal Value (MYR) *</label>
                                <input
                                    type="number"
                                    className="input"
                                    placeholder="150000"
                                    value={newWorkflow.dealValue}
                                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, dealValue: e.target.value }))}
                                />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Priority</label>
                                <select
                                    className="input"
                                    value={newWorkflow.priority}
                                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, priority: e.target.value }))}
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                    <option value="critical">Critical</option>
                                </select>
                            </div>
                            <div className="input-group">
                                <label className="input-label">Assigned Agent</label>
                                <select
                                    className="input"
                                    value={newWorkflow.assignedAgent}
                                    onChange={(e) => setNewWorkflow(prev => ({ ...prev, assignedAgent: e.target.value }))}
                                >
                                    <option value="">Select agent...</option>
                                    {agents.map(agent => (
                                        <option key={agent.id} value={agent.id}>{agent.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className="panel-footer">
                        <button className="btn btn-secondary" onClick={() => setSelectedTemplate(null)}>Cancel</button>
                        <button
                            className="btn btn-primary"
                            onClick={handleCreateWorkflow}
                            disabled={!newWorkflow.clientName || !newWorkflow.dealValue}
                        >
                            Create Workflow
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TemplateBuilder;
