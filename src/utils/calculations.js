/**
 * Calculate Revenue at Risk based on stall time and deal value
 * Risk = Stall Days × Deal Value × Risk Multiplier
 */
export const calculateRevenueAtRisk = (instances) => {
    const today = new Date();

    return instances
        .filter(instance => instance.status !== 'completed')
        .map(instance => {
            const startDate = new Date(instance.startDate);
            const expectedEnd = new Date(instance.expectedEndDate);
            const daysElapsed = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
            const expectedDays = Math.floor((expectedEnd - startDate) / (1000 * 60 * 60 * 24));

            // Calculate stall days (days over expected, minimum 1 for demo)
            const stallDays = Math.max(1, daysElapsed - expectedDays);

            // Risk multiplier based on priority
            const riskMultipliers = {
                'critical': 1.5,
                'high': 1.2,
                'medium': 1.0,
                'low': 0.8
            };
            const multiplier = riskMultipliers[instance.priority] || 1.0;

            // Calculate risk score (base risk = 0.5% of deal value per stall day)
            const riskAmount = stallDays * instance.dealValue * 0.005 * multiplier;

            return {
                id: instance.id,
                clientName: instance.clientName,
                dealValue: instance.dealValue,
                stallDays,
                riskAmount,
                priority: instance.priority,
                status: instance.status,
                progress: calculateProgress(instance)
            };
        })
        .filter(item => item.riskAmount > 0)
        .sort((a, b) => b.riskAmount - a.riskAmount);
};

/**
 * Calculate progress percentage for an instance
 */
export const calculateProgress = (instance) => {
    const completedSteps = instance.steps.filter(s => s.status === 'completed').length;
    return Math.round((completedSteps / instance.steps.length) * 100);
};

/**
 * Calculate Ops Load per agent
 */
export const calculateOpsLoad = (instances, agents) => {
    const agentLoad = {};

    // Initialize all agents
    agents.forEach(agent => {
        agentLoad[agent.id] = {
            ...agent,
            pendingTasks: 0,
            inProgressTasks: 0,
            totalTasks: 0,
            deals: []
        };
    });

    // Count tasks per agent
    instances.forEach(instance => {
        instance.steps.forEach(step => {
            if (step.assignee && agentLoad[step.assignee]) {
                agentLoad[step.assignee].totalTasks++;

                if (step.status === 'pending') {
                    agentLoad[step.assignee].pendingTasks++;
                } else if (step.status === 'in-progress') {
                    agentLoad[step.assignee].inProgressTasks++;
                }

                if (step.status !== 'completed') {
                    agentLoad[step.assignee].deals.push({
                        instanceId: instance.id,
                        clientName: instance.clientName,
                        stepTitle: step.title
                    });
                }
            }
        });
    });

    // Calculate load levels
    return Object.values(agentLoad).map(agent => ({
        ...agent,
        loadLevel: agent.inProgressTasks + agent.pendingTasks > 10 ? 'critical' :
            agent.inProgressTasks + agent.pendingTasks > 6 ? 'high' :
                agent.inProgressTasks + agent.pendingTasks > 3 ? 'medium' : 'low',
        loadScore: agent.inProgressTasks * 2 + agent.pendingTasks
    }));
};

/**
 * Get dashboard summary metrics
 */
export const getDashboardMetrics = (instances) => {
    const now = new Date();

    const totalDeals = instances.length;
    const completedDeals = instances.filter(i => i.status === 'completed').length;
    const atRiskDeals = instances.filter(i => i.status === 'at-risk').length;
    const inProgressDeals = instances.filter(i => i.status === 'in-progress').length;

    // Total revenue at risk
    const riskData = calculateRevenueAtRisk(instances);
    const totalRevenueAtRisk = riskData.reduce((sum, r) => sum + r.riskAmount, 0);

    // Total deal value in pipeline
    const pipelineValue = instances
        .filter(i => i.status !== 'completed')
        .reduce((sum, i) => sum + i.dealValue, 0);

    // Average completion time (for completed deals)
    const completedInstances = instances.filter(i => i.status === 'completed' && i.completedDate);
    const avgCompletionDays = completedInstances.length > 0
        ? completedInstances.reduce((sum, i) => {
            const start = new Date(i.startDate);
            const end = new Date(i.completedDate);
            return sum + Math.floor((end - start) / (1000 * 60 * 60 * 24));
        }, 0) / completedInstances.length
        : 0;

    // Count all blockers
    const totalBlockers = instances.reduce((sum, i) => sum + i.blockers.length, 0);
    const criticalBlockers = instances.reduce((sum, i) =>
        sum + i.blockers.filter(b => b.severity === 'critical').length, 0);

    return {
        totalDeals,
        completedDeals,
        atRiskDeals,
        inProgressDeals,
        totalRevenueAtRisk,
        pipelineValue,
        avgCompletionDays: Math.round(avgCompletionDays * 10) / 10,
        totalBlockers,
        criticalBlockers,
        completionRate: totalDeals > 0 ? Math.round((completedDeals / totalDeals) * 100) : 0
    };
};

/**
 * Format currency (MYR)
 */
export const formatCurrency = (amount, currency = 'MYR') => {
    return new Intl.NumberFormat('en-MY', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
};

/**
 * Format date
 */
export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-MY', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    }).format(date);
};

/**
 * Format relative time
 */
export const formatRelativeTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMins = Math.floor(diffMs / (1000 * 60));

    if (diffDays > 0) return `${diffDays}d ago`;
    if (diffHours > 0) return `${diffHours}h ago`;
    if (diffMins > 0) return `${diffMins}m ago`;
    return 'Just now';
};

/**
 * Generate unique ID
 */
export const generateId = (prefix = 'id') => {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
