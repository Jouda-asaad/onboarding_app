// Mock workflow instances - these are EDITABLE copies of templates
export const mockInstances = [
    {
        id: 'instance-001',
        templateId: 'template-001',
        templateName: 'Malaysia Corporate Account Onboarding',
        clientName: 'TechVenture Sdn Bhd',
        clientEmail: 'admin@techventure.com.my',
        dealValue: 250000,
        currency: 'MYR',
        status: 'in-progress',
        priority: 'high',
        startDate: '2025-12-20T00:00:00Z',
        expectedEndDate: '2026-01-10T00:00:00Z',
        currentStepIndex: 2,
        assignedAgent: 'agent-002',
        steps: [
            {
                id: 'step-1',
                title: 'KYC Document Collection',
                description: 'Collect and verify all Know Your Customer documents',
                status: 'completed',
                required: true,
                estimatedDays: 2,
                actualDays: 3,
                documents: ['ic-copy', 'proof-of-address', 'bank-statement'],
                documentStatus: { 'ic-copy': 'approved', 'proof-of-address': 'approved', 'bank-statement': 'approved' },
                assignee: 'agent-001',
                completedAt: '2025-12-23T14:00:00Z',
                notes: 'All documents verified successfully'
            },
            {
                id: 'step-2',
                title: 'SSM Verification',
                description: 'Verify company registration with SSM',
                status: 'completed',
                required: true,
                estimatedDays: 3,
                actualDays: 4,
                documents: ['ssm-certificate', 'form-24', 'form-49'],
                documentStatus: { 'ssm-certificate': 'approved', 'form-24': 'approved', 'form-49': 'approved' },
                assignee: 'agent-002',
                completedAt: '2025-12-28T10:00:00Z',
                notes: 'SSM records confirmed - Company active since 2020'
            },
            {
                id: 'step-3',
                title: 'Director Verification',
                description: 'Verify identity and background of all directors',
                status: 'in-progress',
                required: true,
                estimatedDays: 5,
                actualDays: null,
                documents: ['director-ic', 'director-resolution'],
                documentStatus: { 'director-ic': 'pending', 'director-resolution': 'approved' },
                assignee: 'agent-002',
                startedAt: '2025-12-29T09:00:00Z',
                notes: 'Waiting for director IC from second director'
            },
            {
                id: 'step-4',
                title: 'Risk Assessment',
                status: 'pending',
                required: true,
                estimatedDays: 2,
                documents: ['risk-assessment-form'],
                documentStatus: {},
                assignee: 'agent-003'
            },
            {
                id: 'step-5',
                title: 'Account Setup',
                status: 'pending',
                required: true,
                estimatedDays: 1,
                documents: ['account-form'],
                documentStatus: {},
                assignee: 'agent-004'
            },
            {
                id: 'step-6',
                title: 'Welcome & Training',
                status: 'pending',
                required: false,
                estimatedDays: 1,
                documents: ['welcome-pack'],
                documentStatus: {},
                assignee: 'agent-005'
            }
        ],
        blockers: [
            {
                id: 'blocker-001',
                stepId: 'step-3',
                title: 'Pending Director IC',
                description: 'Second director Mr. Lim has not submitted his IC copy',
                severity: 'high',
                status: 'in-progress',
                createdAt: '2026-01-02T10:00:00Z',
                assignee: 'agent-002',
                dueDate: '2026-01-08T00:00:00Z'
            }
        ],
        auditLog: [
            { timestamp: '2025-12-20T09:00:00Z', action: 'Workflow started', user: 'agent-002' },
            { timestamp: '2025-12-23T14:00:00Z', action: 'Step 1 completed', user: 'agent-001' },
            { timestamp: '2025-12-28T10:00:00Z', action: 'Step 2 completed', user: 'agent-002' },
            { timestamp: '2026-01-02T10:00:00Z', action: 'Blocker added: Pending Director IC', user: 'agent-002' }
        ]
    },
    {
        id: 'instance-002',
        templateId: 'template-001',
        templateName: 'Malaysia Corporate Account Onboarding',
        clientName: 'Golden Dragon Trading',
        clientEmail: 'ops@goldendragon.com.my',
        dealValue: 180000,
        currency: 'MYR',
        status: 'in-progress',
        priority: 'medium',
        startDate: '2025-12-28T00:00:00Z',
        expectedEndDate: '2026-01-15T00:00:00Z',
        currentStepIndex: 1,
        assignedAgent: 'agent-007',
        steps: [
            {
                id: 'step-1',
                title: 'KYC Document Collection',
                status: 'completed',
                required: true,
                estimatedDays: 2,
                actualDays: 2,
                documents: ['ic-copy', 'proof-of-address', 'bank-statement'],
                documentStatus: { 'ic-copy': 'approved', 'proof-of-address': 'approved', 'bank-statement': 'approved' },
                assignee: 'agent-006',
                completedAt: '2025-12-30T16:00:00Z'
            },
            {
                id: 'step-2',
                title: 'SSM Verification',
                status: 'in-progress',
                required: true,
                estimatedDays: 3,
                documents: ['ssm-certificate', 'form-24', 'form-49'],
                documentStatus: { 'ssm-certificate': 'pending', 'form-24': 'pending', 'form-49': 'pending' },
                assignee: 'agent-007',
                startedAt: '2026-01-02T09:00:00Z'
            },
            {
                id: 'step-3',
                title: 'Director Verification',
                status: 'pending',
                required: true,
                estimatedDays: 5,
                documents: ['director-ic', 'director-resolution'],
                documentStatus: {},
                assignee: 'agent-007'
            },
            {
                id: 'step-4',
                title: 'Risk Assessment',
                status: 'pending',
                required: true,
                estimatedDays: 2,
                documents: ['risk-assessment-form'],
                documentStatus: {},
                assignee: 'agent-003'
            },
            {
                id: 'step-5',
                title: 'Account Setup',
                status: 'pending',
                required: true,
                estimatedDays: 1,
                documents: ['account-form'],
                documentStatus: {},
                assignee: 'agent-004'
            }
        ],
        blockers: [],
        auditLog: [
            { timestamp: '2025-12-28T10:00:00Z', action: 'Workflow started', user: 'agent-007' },
            { timestamp: '2025-12-30T16:00:00Z', action: 'Step 1 completed', user: 'agent-006' }
        ]
    },
    {
        id: 'instance-003',
        templateId: 'template-002',
        templateName: 'Individual Account Opening',
        clientName: 'Tan Wei Ming',
        clientEmail: 'weiming.tan@gmail.com',
        dealValue: 50000,
        currency: 'MYR',
        status: 'completed',
        priority: 'low',
        startDate: '2025-12-15T00:00:00Z',
        expectedEndDate: '2025-12-20T00:00:00Z',
        completedDate: '2025-12-19T00:00:00Z',
        currentStepIndex: 3,
        assignedAgent: 'agent-004',
        steps: [
            {
                id: 'step-1',
                title: 'Identity Verification',
                status: 'completed',
                required: true,
                estimatedDays: 1,
                actualDays: 1,
                documents: ['mykad-copy', 'selfie'],
                documentStatus: { 'mykad-copy': 'approved', 'selfie': 'approved' },
                assignee: 'agent-001',
                completedAt: '2025-12-16T14:00:00Z'
            },
            {
                id: 'step-2',
                title: 'Address Verification',
                status: 'completed',
                required: true,
                estimatedDays: 1,
                actualDays: 1,
                documents: ['utility-bill'],
                documentStatus: { 'utility-bill': 'approved' },
                assignee: 'agent-001',
                completedAt: '2025-12-17T11:00:00Z'
            },
            {
                id: 'step-3',
                title: 'Risk Profiling',
                status: 'completed',
                required: true,
                estimatedDays: 1,
                actualDays: 1,
                documents: ['suitability-form'],
                documentStatus: { 'suitability-form': 'approved' },
                assignee: 'agent-004',
                completedAt: '2025-12-18T15:00:00Z'
            },
            {
                id: 'step-4',
                title: 'Account Activation',
                status: 'completed',
                required: true,
                estimatedDays: 1,
                actualDays: 1,
                documents: [],
                documentStatus: {},
                assignee: 'agent-004',
                completedAt: '2025-12-19T10:00:00Z'
            }
        ],
        blockers: [],
        auditLog: [
            { timestamp: '2025-12-15T09:00:00Z', action: 'Workflow started', user: 'agent-001' },
            { timestamp: '2025-12-19T10:00:00Z', action: 'Workflow completed', user: 'agent-004' }
        ]
    },
    {
        id: 'instance-004',
        templateId: 'template-003',
        templateName: 'Foreign Entity Onboarding',
        clientName: 'Singapore Holdings Ltd',
        clientEmail: 'compliance@singaporeholdings.sg',
        dealValue: 500000,
        currency: 'MYR',
        status: 'at-risk',
        priority: 'critical',
        startDate: '2025-12-01T00:00:00Z',
        expectedEndDate: '2026-01-15T00:00:00Z',
        currentStepIndex: 2,
        assignedAgent: 'agent-002',
        steps: [
            {
                id: 'step-1',
                title: 'Foreign Registration Check',
                status: 'completed',
                required: true,
                estimatedDays: 5,
                actualDays: 7,
                documents: ['incorporation-cert', 'good-standing-cert'],
                documentStatus: { 'incorporation-cert': 'approved', 'good-standing-cert': 'approved' },
                assignee: 'agent-002',
                completedAt: '2025-12-10T16:00:00Z'
            },
            {
                id: 'step-2',
                title: 'UBO Identification',
                status: 'completed',
                required: true,
                estimatedDays: 7,
                actualDays: 10,
                documents: ['ubo-declaration', 'ownership-chart'],
                documentStatus: { 'ubo-declaration': 'approved', 'ownership-chart': 'approved' },
                assignee: 'agent-002',
                completedAt: '2025-12-22T14:00:00Z'
            },
            {
                id: 'step-3',
                title: 'Enhanced Due Diligence',
                status: 'in-progress',
                required: true,
                estimatedDays: 10,
                documents: ['edd-report', 'source-of-funds'],
                documentStatus: { 'edd-report': 'pending', 'source-of-funds': 'rejected' },
                assignee: 'agent-003',
                startedAt: '2025-12-23T09:00:00Z'
            },
            {
                id: 'step-4',
                title: 'BNM Approval',
                status: 'pending',
                required: false,
                estimatedDays: 14,
                documents: ['bnm-application'],
                documentStatus: {},
                assignee: 'agent-002'
            },
            {
                id: 'step-5',
                title: 'Account Configuration',
                status: 'pending',
                required: true,
                estimatedDays: 2,
                documents: ['account-config'],
                documentStatus: {},
                assignee: 'agent-008'
            }
        ],
        blockers: [
            {
                id: 'blocker-002',
                stepId: 'step-3',
                title: 'Source of Funds Document Rejected',
                description: 'The submitted source of funds declaration is incomplete and needs revision',
                severity: 'critical',
                status: 'identified',
                createdAt: '2026-01-03T09:00:00Z',
                assignee: 'agent-003',
                dueDate: '2026-01-07T00:00:00Z'
            },
            {
                id: 'blocker-003',
                stepId: 'step-3',
                title: 'Third-party verification pending',
                description: 'Waiting for World-Check screening results',
                severity: 'medium',
                status: 'in-progress',
                createdAt: '2026-01-04T11:00:00Z',
                assignee: 'agent-003',
                dueDate: '2026-01-10T00:00:00Z'
            }
        ],
        auditLog: [
            { timestamp: '2025-12-01T09:00:00Z', action: 'Workflow started', user: 'agent-002' },
            { timestamp: '2025-12-10T16:00:00Z', action: 'Step 1 completed', user: 'agent-002' },
            { timestamp: '2025-12-22T14:00:00Z', action: 'Step 2 completed', user: 'agent-002' },
            { timestamp: '2026-01-03T09:00:00Z', action: 'Blocker added: Source of Funds Rejected', user: 'agent-003' },
            { timestamp: '2026-01-04T11:00:00Z', action: 'Blocker added: Third-party verification', user: 'agent-003' }
        ]
    },
    {
        id: 'instance-005',
        templateId: 'template-002',
        templateName: 'Individual Account Opening',
        clientName: 'Nurul Huda binti Ahmad',
        clientEmail: 'nurulhuda@yahoo.com',
        dealValue: 35000,
        currency: 'MYR',
        status: 'in-progress',
        priority: 'medium',
        startDate: '2026-01-04T00:00:00Z',
        expectedEndDate: '2026-01-10T00:00:00Z',
        currentStepIndex: 0,
        assignedAgent: 'agent-006',
        steps: [
            {
                id: 'step-1',
                title: 'Identity Verification',
                status: 'in-progress',
                required: true,
                estimatedDays: 1,
                documents: ['mykad-copy', 'selfie'],
                documentStatus: { 'mykad-copy': 'pending', 'selfie': 'pending' },
                assignee: 'agent-006',
                startedAt: '2026-01-04T10:00:00Z'
            },
            {
                id: 'step-2',
                title: 'Address Verification',
                status: 'pending',
                required: true,
                estimatedDays: 1,
                documents: ['utility-bill'],
                documentStatus: {},
                assignee: 'agent-006'
            },
            {
                id: 'step-3',
                title: 'Risk Profiling',
                status: 'pending',
                required: true,
                estimatedDays: 1,
                documents: ['suitability-form'],
                documentStatus: {},
                assignee: 'agent-004'
            },
            {
                id: 'step-4',
                title: 'Account Activation',
                status: 'pending',
                required: true,
                estimatedDays: 1,
                documents: [],
                documentStatus: {},
                assignee: 'agent-004'
            }
        ],
        blockers: [],
        auditLog: [
            { timestamp: '2026-01-04T10:00:00Z', action: 'Workflow started', user: 'agent-006' }
        ]
    }
];

export const getInstanceById = (id) => mockInstances.find(instance => instance.id === id);

export const getInstancesByStatus = (status) => mockInstances.filter(instance => instance.status === status);

export const getAllBlockers = () => {
    const blockers = [];
    mockInstances.forEach(instance => {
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
};
