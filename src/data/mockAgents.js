// Mock agents for the Ops Heatmap
export const mockAgents = [
    {
        id: 'agent-001',
        name: 'Sarah Chen',
        email: 'sarah.chen@company.com',
        role: 'kyc-officer',
        avatar: null,
        initials: 'SC',
        department: 'Compliance',
        activeTasks: 8,
        completedToday: 3,
        avgCompletionTime: 1.2 // days
    },
    {
        id: 'agent-002',
        name: 'Ahmad Rahman',
        email: 'ahmad.rahman@company.com',
        role: 'compliance-officer',
        avatar: null,
        initials: 'AR',
        department: 'Compliance',
        activeTasks: 12,
        completedToday: 5,
        avgCompletionTime: 2.1
    },
    {
        id: 'agent-003',
        name: 'Michelle Tan',
        email: 'michelle.tan@company.com',
        role: 'risk-analyst',
        avatar: null,
        initials: 'MT',
        department: 'Risk',
        activeTasks: 6,
        completedToday: 4,
        avgCompletionTime: 1.8
    },
    {
        id: 'agent-004',
        name: 'Raj Kumar',
        email: 'raj.kumar@company.com',
        role: 'ops-agent',
        avatar: null,
        initials: 'RK',
        department: 'Operations',
        activeTasks: 15,
        completedToday: 8,
        avgCompletionTime: 0.5
    },
    {
        id: 'agent-005',
        name: 'Lisa Wong',
        email: 'lisa.wong@company.com',
        role: 'customer-success',
        avatar: null,
        initials: 'LW',
        department: 'Customer Success',
        activeTasks: 4,
        completedToday: 2,
        avgCompletionTime: 0.8
    },
    {
        id: 'agent-006',
        name: 'David Lee',
        email: 'david.lee@company.com',
        role: 'kyc-officer',
        avatar: null,
        initials: 'DL',
        department: 'Compliance',
        activeTasks: 10,
        completedToday: 6,
        avgCompletionTime: 1.5
    },
    {
        id: 'agent-007',
        name: 'Nurul Aisyah',
        email: 'nurul.aisyah@company.com',
        role: 'compliance-officer',
        avatar: null,
        initials: 'NA',
        department: 'Compliance',
        activeTasks: 9,
        completedToday: 3,
        avgCompletionTime: 2.4
    },
    {
        id: 'agent-008',
        name: 'James Ong',
        email: 'james.ong@company.com',
        role: 'ops-agent',
        avatar: null,
        initials: 'JO',
        department: 'Operations',
        activeTasks: 18,
        completedToday: 10,
        avgCompletionTime: 0.4
    }
];

export const getAgentById = (id) => mockAgents.find(agent => agent.id === id);

export const getAgentsByRole = (role) => mockAgents.filter(agent => agent.role === role);

export const getAgentTaskLoad = () => {
    return mockAgents.map(agent => ({
        ...agent,
        loadLevel: agent.activeTasks > 15 ? 'high' : agent.activeTasks > 8 ? 'medium' : 'low'
    }));
};
