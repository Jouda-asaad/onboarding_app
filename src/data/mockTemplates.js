// Mock workflow templates for the Template Builder
export const mockTemplates = [
    {
        id: 'template-001',
        name: 'Malaysia Corporate Account Onboarding',
        productType: 'corporate-account',
        description: 'Complete onboarding flow for Malaysian corporate clients with full compliance verification',
        createdAt: '2026-01-02T10:00:00Z',
        updatedAt: '2026-01-05T14:30:00Z',
        steps: [
            {
                id: 'step-1',
                title: 'KYC Document Collection',
                description: 'Collect and verify all Know Your Customer documents',
                required: true,
                estimatedDays: 2,
                documents: ['ic-copy', 'proof-of-address', 'bank-statement'],
                assigneeRole: 'kyc-officer'
            },
            {
                id: 'step-2',
                title: 'SSM Verification',
                description: 'Verify company registration with SSM (Suruhanjaya Syarikat Malaysia)',
                required: true,
                estimatedDays: 3,
                documents: ['ssm-certificate', 'form-24', 'form-49'],
                assigneeRole: 'compliance-officer'
            },
            {
                id: 'step-3',
                title: 'Director Verification',
                description: 'Verify identity and background of all company directors',
                required: true,
                estimatedDays: 5,
                documents: ['director-ic', 'director-resolution'],
                assigneeRole: 'compliance-officer'
            },
            {
                id: 'step-4',
                title: 'Risk Assessment',
                description: 'Conduct AML/CFT risk assessment and scoring',
                required: true,
                estimatedDays: 2,
                documents: ['risk-assessment-form'],
                assigneeRole: 'risk-analyst'
            },
            {
                id: 'step-5',
                title: 'Account Setup',
                description: 'Create account and configure access permissions',
                required: true,
                estimatedDays: 1,
                documents: ['account-form'],
                assigneeRole: 'ops-agent'
            },
            {
                id: 'step-6',
                title: 'Welcome & Training',
                description: 'Send welcome package and schedule onboarding training',
                required: false,
                estimatedDays: 1,
                documents: ['welcome-pack'],
                assigneeRole: 'customer-success'
            }
        ]
    },
    {
        id: 'template-002',
        name: 'Individual Account Opening',
        productType: 'individual-account',
        description: 'Streamlined onboarding for individual Malaysian clients',
        createdAt: '2026-01-01T08:00:00Z',
        updatedAt: '2026-01-04T11:00:00Z',
        steps: [
            {
                id: 'step-1',
                title: 'Identity Verification',
                description: 'Verify MyKad or passport via e-KYC',
                required: true,
                estimatedDays: 1,
                documents: ['mykad-copy', 'selfie'],
                assigneeRole: 'kyc-officer'
            },
            {
                id: 'step-2',
                title: 'Address Verification',
                description: 'Confirm residential address with utility bill',
                required: true,
                estimatedDays: 1,
                documents: ['utility-bill'],
                assigneeRole: 'kyc-officer'
            },
            {
                id: 'step-3',
                title: 'Risk Profiling',
                description: 'Complete investor suitability questionnaire',
                required: true,
                estimatedDays: 1,
                documents: ['suitability-form'],
                assigneeRole: 'ops-agent'
            },
            {
                id: 'step-4',
                title: 'Account Activation',
                description: 'Activate account and send credentials',
                required: true,
                estimatedDays: 1,
                documents: [],
                assigneeRole: 'ops-agent'
            }
        ]
    },
    {
        id: 'template-003',
        name: 'Foreign Entity Onboarding',
        productType: 'foreign-entity',
        description: 'Comprehensive onboarding for foreign companies operating in Malaysia',
        createdAt: '2025-12-15T09:00:00Z',
        updatedAt: '2026-01-03T16:00:00Z',
        steps: [
            {
                id: 'step-1',
                title: 'Foreign Registration Check',
                description: 'Verify foreign company registration documents',
                required: true,
                estimatedDays: 5,
                documents: ['incorporation-cert', 'good-standing-cert'],
                assigneeRole: 'compliance-officer'
            },
            {
                id: 'step-2',
                title: 'UBO Identification',
                description: 'Identify and verify Ultimate Beneficial Owners',
                required: true,
                estimatedDays: 7,
                documents: ['ubo-declaration', 'ownership-chart'],
                assigneeRole: 'compliance-officer'
            },
            {
                id: 'step-3',
                title: 'Enhanced Due Diligence',
                description: 'Conduct EDD for high-risk jurisdiction',
                required: true,
                estimatedDays: 10,
                documents: ['edd-report', 'source-of-funds'],
                assigneeRole: 'risk-analyst'
            },
            {
                id: 'step-4',
                title: 'BNM Approval',
                description: 'Obtain Bank Negara Malaysia approval if required',
                required: false,
                estimatedDays: 14,
                documents: ['bnm-application'],
                assigneeRole: 'compliance-officer'
            },
            {
                id: 'step-5',
                title: 'Account Configuration',
                description: 'Set up multi-currency account and permissions',
                required: true,
                estimatedDays: 2,
                documents: ['account-config'],
                assigneeRole: 'ops-agent'
            }
        ]
    }
];

export const documentTypes = {
    'ic-copy': { name: 'IC Copy', category: 'identity' },
    'mykad-copy': { name: 'MyKad Copy', category: 'identity' },
    'selfie': { name: 'Selfie Verification', category: 'identity' },
    'proof-of-address': { name: 'Proof of Address', category: 'address' },
    'utility-bill': { name: 'Utility Bill', category: 'address' },
    'bank-statement': { name: 'Bank Statement', category: 'financial' },
    'ssm-certificate': { name: 'SSM Certificate', category: 'company' },
    'form-24': { name: 'Form 24 (Return of Allotment)', category: 'company' },
    'form-49': { name: 'Form 49 (Particulars of Directors)', category: 'company' },
    'director-ic': { name: 'Director IC', category: 'identity' },
    'director-resolution': { name: 'Director Resolution', category: 'company' },
    'risk-assessment-form': { name: 'Risk Assessment Form', category: 'compliance' },
    'account-form': { name: 'Account Opening Form', category: 'account' },
    'welcome-pack': { name: 'Welcome Package', category: 'onboarding' },
    'suitability-form': { name: 'Suitability Questionnaire', category: 'compliance' },
    'incorporation-cert': { name: 'Certificate of Incorporation', category: 'company' },
    'good-standing-cert': { name: 'Certificate of Good Standing', category: 'company' },
    'ubo-declaration': { name: 'UBO Declaration Form', category: 'compliance' },
    'ownership-chart': { name: 'Ownership Structure Chart', category: 'company' },
    'edd-report': { name: 'EDD Report', category: 'compliance' },
    'source-of-funds': { name: 'Source of Funds Declaration', category: 'compliance' },
    'bnm-application': { name: 'BNM Application Form', category: 'regulatory' },
    'account-config': { name: 'Account Configuration Form', category: 'account' }
};

export const assigneeRoles = [
    { id: 'kyc-officer', name: 'KYC Officer', color: '#6366f1' },
    { id: 'compliance-officer', name: 'Compliance Officer', color: '#8b5cf6' },
    { id: 'risk-analyst', name: 'Risk Analyst', color: '#f59e0b' },
    { id: 'ops-agent', name: 'Ops Agent', color: '#10b981' },
    { id: 'customer-success', name: 'Customer Success', color: '#3b82f6' }
];
