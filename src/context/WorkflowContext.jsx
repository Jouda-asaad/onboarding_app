import { createContext, useContext, useState, useCallback } from 'react';
import { mockTemplates } from '../data/mockTemplates';
import { mockInstances, getAllBlockers } from '../data/mockInstances';
import { mockAgents } from '../data/mockAgents';
import { generateId } from '../utils/calculations';

const WorkflowContext = createContext(null);

export const useWorkflow = () => {
    const context = useContext(WorkflowContext);
    if (!context) {
        throw new Error('useWorkflow must be used within a WorkflowProvider');
    }
    return context;
};

export const WorkflowProvider = ({ children }) => {
    const [templates, setTemplates] = useState(mockTemplates);
    const [instances, setInstances] = useState(mockInstances);
    const [agents] = useState(mockAgents);

    // Template operations
    const addTemplate = useCallback((template) => {
        const newTemplate = {
            ...template,
            id: generateId('template'),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        setTemplates(prev => [...prev, newTemplate]);
        return newTemplate;
    }, []);

    const updateTemplate = useCallback((id, updates) => {
        setTemplates(prev => prev.map(t =>
            t.id === id
                ? { ...t, ...updates, updatedAt: new Date().toISOString() }
                : t
        ));
    }, []);

    const deleteTemplate = useCallback((id) => {
        setTemplates(prev => prev.filter(t => t.id !== id));
    }, []);

    // Instance operations
    const createInstance = useCallback((templateId, clientData) => {
        const template = templates.find(t => t.id === templateId);
        if (!template) return null;

        const newInstance = {
            id: generateId('instance'),
            templateId,
            templateName: template.name,
            clientName: clientData.clientName,
            clientEmail: clientData.clientEmail,
            dealValue: clientData.dealValue,
            currency: clientData.currency || 'MYR',
            status: 'in-progress',
            priority: clientData.priority || 'medium',
            startDate: new Date().toISOString(),
            expectedEndDate: new Date(Date.now() + template.steps.reduce((sum, s) => sum + s.estimatedDays, 0) * 24 * 60 * 60 * 1000).toISOString(),
            currentStepIndex: 0,
            assignedAgent: clientData.assignedAgent,
            steps: template.steps.map(step => ({
                ...step,
                id: generateId('step'),
                status: 'pending',
                documentStatus: {},
                assignee: null
            })),
            blockers: [],
            auditLog: [
                { timestamp: new Date().toISOString(), action: 'Workflow started', user: clientData.assignedAgent }
            ]
        };

        // Set first step to in-progress
        newInstance.steps[0].status = 'in-progress';
        newInstance.steps[0].startedAt = new Date().toISOString();

        setInstances(prev => [...prev, newInstance]);
        return newInstance;
    }, [templates]);

    const updateInstance = useCallback((id, updates) => {
        setInstances(prev => prev.map(i =>
            i.id === id
                ? { ...i, ...updates }
                : i
        ));
    }, []);

    // Step operations on instances (KEY: workflows are editable)
    const updateStep = useCallback((instanceId, stepId, updates) => {
        setInstances(prev => prev.map(instance => {
            if (instance.id !== instanceId) return instance;

            const newSteps = instance.steps.map(step =>
                step.id === stepId ? { ...step, ...updates } : step
            );

            // Add to audit log
            const auditEntry = {
                timestamp: new Date().toISOString(),
                action: `Step "${newSteps.find(s => s.id === stepId)?.title}" updated`,
                user: updates.assignee || instance.assignedAgent
            };

            return {
                ...instance,
                steps: newSteps,
                auditLog: [...instance.auditLog, auditEntry]
            };
        }));
    }, []);

    const completeStep = useCallback((instanceId, stepId) => {
        setInstances(prev => prev.map(instance => {
            if (instance.id !== instanceId) return instance;

            const stepIndex = instance.steps.findIndex(s => s.id === stepId);
            if (stepIndex === -1) return instance;

            const newSteps = [...instance.steps];
            newSteps[stepIndex] = {
                ...newSteps[stepIndex],
                status: 'completed',
                completedAt: new Date().toISOString()
            };

            // Start next step if exists
            if (stepIndex < newSteps.length - 1) {
                newSteps[stepIndex + 1] = {
                    ...newSteps[stepIndex + 1],
                    status: 'in-progress',
                    startedAt: new Date().toISOString()
                };
            }

            // Check if all required steps completed
            const allRequiredComplete = newSteps
                .filter(s => s.required)
                .every(s => s.status === 'completed');

            const auditEntry = {
                timestamp: new Date().toISOString(),
                action: `Step "${newSteps[stepIndex].title}" completed`,
                user: newSteps[stepIndex].assignee || instance.assignedAgent
            };

            return {
                ...instance,
                steps: newSteps,
                currentStepIndex: Math.min(stepIndex + 1, newSteps.length - 1),
                status: allRequiredComplete ? 'completed' : instance.status,
                completedDate: allRequiredComplete ? new Date().toISOString() : null,
                auditLog: [...instance.auditLog, auditEntry]
            };
        }));
    }, []);

    // Add custom step to instance (editable workflows!)
    const addStepToInstance = useCallback((instanceId, step, afterStepId = null) => {
        setInstances(prev => prev.map(instance => {
            if (instance.id !== instanceId) return instance;

            const newStep = {
                ...step,
                id: generateId('step'),
                status: 'pending',
                documentStatus: {}
            };

            let newSteps;
            if (afterStepId) {
                const index = instance.steps.findIndex(s => s.id === afterStepId);
                newSteps = [
                    ...instance.steps.slice(0, index + 1),
                    newStep,
                    ...instance.steps.slice(index + 1)
                ];
            } else {
                newSteps = [...instance.steps, newStep];
            }

            const auditEntry = {
                timestamp: new Date().toISOString(),
                action: `Step "${step.title}" added`,
                user: instance.assignedAgent
            };

            return {
                ...instance,
                steps: newSteps,
                auditLog: [...instance.auditLog, auditEntry]
            };
        }));
    }, []);

    const removeStepFromInstance = useCallback((instanceId, stepId) => {
        setInstances(prev => prev.map(instance => {
            if (instance.id !== instanceId) return instance;

            const stepToRemove = instance.steps.find(s => s.id === stepId);
            const newSteps = instance.steps.filter(s => s.id !== stepId);

            const auditEntry = {
                timestamp: new Date().toISOString(),
                action: `Step "${stepToRemove?.title}" removed`,
                user: instance.assignedAgent
            };

            return {
                ...instance,
                steps: newSteps,
                auditLog: [...instance.auditLog, auditEntry]
            };
        }));
    }, []);

    // Blocker operations
    const addBlocker = useCallback((instanceId, blocker) => {
        setInstances(prev => prev.map(instance => {
            if (instance.id !== instanceId) return instance;

            const newBlocker = {
                ...blocker,
                id: generateId('blocker'),
                createdAt: new Date().toISOString(),
                status: 'identified'
            };

            const auditEntry = {
                timestamp: new Date().toISOString(),
                action: `Blocker added: ${blocker.title}`,
                user: instance.assignedAgent
            };

            return {
                ...instance,
                status: blocker.severity === 'critical' ? 'at-risk' : instance.status,
                blockers: [...instance.blockers, newBlocker],
                auditLog: [...instance.auditLog, auditEntry]
            };
        }));
    }, []);

    const updateBlocker = useCallback((instanceId, blockerId, updates) => {
        setInstances(prev => prev.map(instance => {
            if (instance.id !== instanceId) return instance;

            const newBlockers = instance.blockers.map(b =>
                b.id === blockerId ? { ...b, ...updates } : b
            );

            // If all blockers resolved, update instance status
            const hasActiveBlockers = newBlockers.some(b => b.status !== 'resolved');

            return {
                ...instance,
                blockers: newBlockers,
                status: !hasActiveBlockers && instance.status === 'at-risk' ? 'in-progress' : instance.status
            };
        }));
    }, []);

    const getAllActiveBlockers = useCallback(() => {
        const blockers = [];
        instances.forEach(instance => {
            instance.blockers
                .filter(b => b.status !== 'resolved')
                .forEach(blocker => {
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

    const value = {
        templates,
        instances,
        agents,
        // Template ops
        addTemplate,
        updateTemplate,
        deleteTemplate,
        // Instance ops
        createInstance,
        updateInstance,
        // Step ops
        updateStep,
        completeStep,
        addStepToInstance,
        removeStepFromInstance,
        // Blocker ops
        addBlocker,
        updateBlocker,
        getAllActiveBlockers
    };

    return (
        <WorkflowContext.Provider value={value}>
            {children}
        </WorkflowContext.Provider>
    );
};

export default WorkflowContext;
