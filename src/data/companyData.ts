import { EngineerInfo, ServiceItem } from '../types';

export const COMPANY_INFO = {
  name: 'SKYBUILD CONSTRUCTIONS',
  shortName: 'SKYBUILD',
  tagline: 'The signature of Excellence',
  bannerHeading: 'BUILDING BETTER TOMORROWS',
  bannerSub: 'Brick by Brick, Dream by Dream',
  established: 'Solapur, Maharashtra',
  address: {
    line1: 'Shobha Devi nagar',
    line2: 'Plot No. 67/A, Nai Zindagi',
    city: 'Solapur',
    state: 'Maharashtra',
    full: 'Shobha Devi nagar, Plot No. 67/A, Nai Zindagi, Solapur, Maharashtra'
  },
  phones: [
    { label: 'Er. Umarfarukh Vasan', number: '+91 9322431931', raw: '+919322431931' },
    { label: 'Er. Sohel Shaikh', number: '+91 90219 91150', raw: '+919021991150' }
  ],
  whatsappDefault: '+919322431931',
  email: 'skybuild.solapur@gmail.com',
  workingHours: 'Mon - Sat: 9:00 AM - 8:30 PM | Sun: Site Visits on Appointment',
  pillars: [
    {
      title: 'SAFETY IN EVERY STEP',
      description: 'Strict adherence to IS safety codes, scaffolding standards, labor PPE, and structural load factors.',
      icon: 'ShieldCheck'
    },
    {
      title: 'QUALITY IN EVERY DETAIL',
      description: 'Zero-compromise grade testing for cement (53 Grade), Fe-550D TMT steel, curing protocols, and precision drawings.',
      icon: 'Target'
    },
    {
      title: 'TRUST IN EVERY PROJECT',
      description: 'Transparent BOQ estimations, milestone-based billing, on-time project delivery, and lifetime structural integrity.',
      icon: 'Handshake'
    }
  ],
  stats: [
    { value: '15+', label: 'Detailed Design Drawings' },
    { value: '100%', label: 'Vastu & Bye-law Compliance' },
    { value: 'M25/M30', label: 'Engineered Concrete Standards' },
    { value: 'Turnkey', label: 'Design to Handover Services' }
  ]
};

export const ENGINEERS: EngineerInfo[] = [
  {
    name: 'Er. UMARFARUKH VASAN',
    title: 'Civil Engineer',
    role: 'Co-Founder & Chief Structural Planner',
    phone: '+91 9322431931',
    experience: '8+ Years Field & Structural Engineering',
    specialization: [
      'RCC Structural Design & Analysis',
      'Site Layout & Setting Out Execution',
      'Municipal Sanction Liaisoning',
      'Vastu-Compliant 2D/3D Planning'
    ],
    bio: 'Dedicated civil engineer specializing in precision structural design, high-accuracy setting out, and end-to-end project management. Focused on bringing architectural dreams into durable, earthquake-resistant realities.'
  },
  {
    name: 'Er. SOHEL SHAIKH',
    title: 'Civil Engineer',
    role: 'Co-Founder & Site Operations Director',
    phone: '+91 90219 91150',
    experience: '8+ Years Civil Construction & Execution',
    specialization: [
      'Project Supervision & Quality Control',
      'Turnkey Civil Construction Execution',
      'Renovation & Structural Retrofitting',
      'Cost Estimation & Material Optimization'
    ],
    bio: 'Experienced in on-site construction management, rigorous material quality assurance, labor coordination, and fast-track execution of residential and commercial structures across Solapur.'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'planning-and-design',
    title: 'Planning and Design',
    cardTitle: 'PLANNING AND DESIGN',
    tagline: 'Comprehensive 2D & 3D Architectural Blueprint Suites',
    description: 'Custom architectural layouts, sanction drawings for Solapur Municipal Corporation (SMC), climate-responsive designs, and Vastu-optimized space planning for residential & commercial ventures.',
    iconName: 'Compass',
    deliverables: [
      '15 Detailed Design Drawings Package',
      '3D Realistic Elevation & Walkthrough Renders',
      'Municipal Corporation Approval Drawings',
      'Structural Stability & Column Grid Design'
    ],
    standards: 'NBC 2016 & IS 962 Compliant',
    turnaroundTime: '3 - 7 Working Days'
  },
  {
    id: 'civil-related-work',
    title: 'All Civil Related Work',
    cardTitle: 'ALL CIVIL RELATED WORK',
    tagline: 'From Earthwork Excavation to Final Slab Castings',
    description: 'Full-fledged civil engineering execution with mechanized batching, premium grade materials (Fe-550D TMT, 53 Grade OPC/PPC), precise formwork, and RCC framed structure construction.',
    iconName: 'HardHat',
    deliverables: [
      'Excavation, PCC, and Footing Casting',
      'Plinth Beam, DPC, and Column Erection',
      'High-grade Brickwork & Internal/External Plaster',
      'Slab Casting with Concrete Vibrators & Curing'
    ],
    standards: 'IS 456:2000 (Plain & Reinforced Concrete)',
    turnaroundTime: 'Milestone-governed execution'
  },
  {
    id: 'renovation-and-remodeling',
    title: 'Renovation and Remodeling',
    cardTitle: 'RENOVATION AND REMODELING',
    tagline: 'Modernizing Spaces with Structural Safety',
    description: 'Transform outdated buildings into contemporary luxury spaces. We handle structural strengthening, space reconfiguration, waterproof treatments, facade revamps, and premium flooring.',
    iconName: 'Building',
    deliverables: [
      'Structural Load Assessment & Beam Jacketing',
      'Interior Layout Re-engineering & Wall Removals',
      'Modern Toilet, Plumbing & Electrical Overhauls',
      'Exterior Facade Elevation Elevation Updates'
    ],
    standards: 'IS 15988: Retrofitting Standards',
    turnaroundTime: 'Custom Schedule'
  },
  {
    id: 'project-supervision',
    title: 'Project Supervision and Management',
    cardTitle: 'PROJECT SUPERVISION AND MANAGEMENT',
    tagline: 'Strict On-Site Quality Control & Daily Tracking',
    description: 'Dedicated site engineers oversee steel rebar binding spacing, concrete slump tests, curing schedules, and contractor execution to guarantee zero site errors.',
    iconName: 'Users',
    deliverables: [
      'Daily & Weekly Site Progress Reporting',
      'Steel Binding & Shuttering Pre-Pour Inspection',
      'Vendor & Sub-contractor Management',
      'Budget & BOQ Tracking with Material Audits'
    ],
    standards: 'Daily Engineering Checklists & Quality Logs',
    turnaroundTime: 'Continuous on-site presence'
  },
  {
    id: 'quality-assurance',
    title: 'Quality Assurance',
    cardTitle: 'QUALITY ASSURANCE',
    tagline: 'Certified Material Testing & Workmanship Guarantees',
    description: 'Rigorous engineering quality protocol: cube compression testing, ultrasonic rebound hammer checks, water absorption checks for bricks, and leak-proof waterproofing warranties.',
    iconName: 'Award',
    deliverables: [
      'Concrete Cube Test Verification (7 & 28 Days)',
      'Waterproofing Flood Testing (48-Hour ponding)',
      'Plumb & Right Angle (Gunia) Alignment Audits',
      'Comprehensive Structural Stability Certificate'
    ],
    standards: 'IS 516 (Concrete Testing) & IS 1199',
    turnaroundTime: 'Integrated across all phases'
  }
];
