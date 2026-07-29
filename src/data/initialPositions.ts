import { PhDPosition } from '../types';

export const INITIAL_POSITIONS: PhDPosition[] = [
  {
    id: 'phd-eth-ai-1',
    title: 'PhD Position in Trustworthy Foundation Models & AI Alignment',
    university: 'ETH Zurich',
    department: 'Department of Computer Science (D-INFK)',
    country: 'Switzerland',
    city: 'Zurich',
    subjectField: 'Computer Science & AI',
    subField: 'Machine Learning & Safety',
    fundingStatus: 'fully_funded',
    fundingDetails: 'Standard Swiss National Science Foundation (SNSF) PhD salary rate (~CHF 54,000–60,000/yr) plus research travel allowance.',
    duration: '4 Years',
    genre: 'user_tracked',
    status: 'shortlisted',
    isShortlisted: true,
    addedAt: '2026-07-01T10:00:00Z',
    updatedAt: '2026-07-20T14:30:00Z',
    description:
      'We invite applications for a fully funded PhD position focusing on robust foundation models, algorithmic safety, and formal verification of deep neural networks. The successful candidate will work at the intersection of machine learning, logic, and multi-modal alignment.',
    keyResponsibilities: [
      'Conduct novel research on safety bounds and robustness guarantees for LLMs and vision-language models.',
      'Publish at top-tier venues (NeurIPS, ICML, ICLR, CVPR, IEEE S&P).',
      'Collaborate with industry partners and international academic labs.',
      'Assist with teaching 1 course per semester (approx. 10% load).'
    ],
    professor: {
      name: 'Prof. Dr. Martin Vechev',
      title: 'Professor of Computer Science',
      email: 'martin.vechev@inf.ethz.ch',
      department: 'SRI Lab, Department of Computer Science',
      labName: 'Secure, Reliable, and Intelligent Systems Lab (SRI)',
      labAddress: 'CAB H 83, Universitätstrasse 6, 8092 Zürich, Switzerland',
      googleScholarUrl: 'https://scholar.google.com/citations?user=vechev',
      labWebsite: 'https://www.sri.inf.ethz.ch/',
      researchInterests: ['Machine Learning Safety', 'Program Synthesis', 'Automated Verification', 'Large Language Models'],
      recentPublications: [
        {
          id: 'pub-eth-1',
          title: 'Provably Defending Large Language Models Against Adversarial Jailbreaks',
          year: 2025,
          journalOrConference: 'ICLR 2025',
          citations: 42,
          summary: 'Introduces a mathematical certificate framework for bounding safety bounds on autoregressive decoding under perturbation.',
          keyTakeaway: 'Focuses on formal guarantees rather than empirical heuristic fine-tuning.'
        },
        {
          id: 'pub-eth-2',
          title: 'Certifying Robustness of Multi-Modal Vision-Language Models',
          year: 2024,
          journalOrConference: 'NeurIPS 2024',
          citations: 88,
          summary: 'Proposes sound convex relaxation techniques for verifying CLIP-based transformer architectures.',
          keyTakeaway: 'Combines abstract interpretation with randomized smoothing.'
        }
      ]
    },
    requirements: {
      minDegree: 'MSc',
      gpaRequirement: '3.7 / 4.0 or equivalent distinction in Master degree',
      languageRequirements: 'Fluent written & spoken English (IELTS 7.5 or TOEFL 102+)',
      greRequirement: 'Not required',
      lettersOfRecommendationCount: 3,
      documentsNeeded: ['CV', 'Statement of Purpose (SOP)', 'MSc Thesis Abstract', 'Transcripts', '2 Sample Code/Publication Repositories'],
      otherCriteria: ['Strong background in mathematics (probability, linear algebra, logic)', 'Proficiency in PyTorch / Rust / C++']
    },
    procedure: {
      portalUrl: 'https://jobs.ethz.ch/site/index',
      deadline: '2026-10-30',
      isRolling: false,
      applicationFee: 'None',
      steps: [
        'Submit full application package through the official ETH online portal.',
        'Shortlisted candidates complete a 45-minute technical interview.',
        'Invited for a 2-day virtual or on-site symposium and research presentation.',
        'Final offer issued within 3 weeks of symposium.'
      ],
      contactEmail: 'sri-recruiting@inf.ethz.ch'
    },
    checklistItems: [
      { id: 'c1', label: 'Revise CV to highlight PyTorch & Math background', completed: true },
      { id: 'c2', label: 'Draft tailored SOP referencing Prof. Vechev\'s 2025 ICLR paper', completed: true },
      { id: 'c3', label: 'Request LORs from MSc Advisor & Lab Director', completed: false },
      { id: 'c4', label: 'Send preliminary cold email to Prof. Vechev', completed: false },
      { id: 'c5', label: 'Submit ETH Portal application', completed: false }
    ]
  },
  {
    id: 'phd-cambridge-bio-1',
    title: 'PhD Studentship in Synthetic Biology & Spatial Transcriptomics',
    university: 'University of Cambridge',
    department: 'Department of Engineering & Gurdon Institute',
    country: 'United Kingdom',
    city: 'Cambridge',
    subjectField: 'Biomedical & Health',
    subField: 'Synthetic Biology & Bioengineering',
    fundingStatus: 'fully_funded',
    fundingDetails: 'UKRI stipend rate (£19,237/yr tax-free) + full University & College tuition fees for domestic or international students via Cambridge International Scholarship.',
    duration: '3.5 Years',
    genre: 'aggregators',
    status: 'shortlisted',
    isShortlisted: true,
    addedAt: '2026-07-05T09:15:00Z',
    updatedAt: '2026-07-18T11:00:00Z',
    description:
      'A PhD position is available to engineer programmable cell therapies using spatial transcriptomics and CRISPR gene circuits. The candidate will design synthetic feedback loops in mammalian cell lines to target solid tumor microenvironments.',
    keyResponsibilities: [
      'Design and construct high-throughput synthetic gene circuits using molecular cloning and microfluidics.',
      'Perform single-cell RNA-seq and spatial mapping on patient-derived tissue samples.',
      'Present findings at international bioengineering conferences.',
      'Supervise undergraduate research projects.'
    ],
    professor: {
      name: 'Prof. Eleanor Vance',
      title: 'Reader in Bioengineering & Director of SynBio Lab',
      email: 'ev284@cam.ac.uk',
      department: 'Department of Engineering / Gurdon Institute',
      labName: 'Vance Laboratory for Cellular Engineering',
      labAddress: 'Tennis Court Road, Cambridge CB2 1QN, United Kingdom',
      googleScholarUrl: 'https://scholar.google.com/citations?user=vancelab',
      labWebsite: 'https://www.gurdon.cam.ac.uk/research/vance',
      researchInterests: ['Synthetic Biology', 'Cellular Microenvironments', 'CRISPR Gene Circuits', 'Cancer Immunology'],
      recentPublications: [
        {
          id: 'pub-cam-1',
          title: 'Spatial Decoupling of Cytokine Signalling via Synthetic Microfluidic Circuits',
          year: 2025,
          journalOrConference: 'Nature Chemical Biology',
          citations: 31,
          summary: 'Engineered synthetic cell-cell signaling loops that respond to localized tumor hypoxia.',
          keyTakeaway: 'Demonstrates spatial control without off-target systemic toxicity.'
        }
      ]
    },
    requirements: {
      minDegree: 'BSc',
      gpaRequirement: 'First Class Honours (UK 1st) or GPA 3.8+',
      languageRequirements: 'IELTS 7.5 overall with 7.0 in all bands',
      greRequirement: 'Not required',
      lettersOfRecommendationCount: 2,
      documentsNeeded: ['CV', 'Research Proposal (1,000 words)', 'Transcripts', 'Academic References'],
      otherCriteria: ['Experience in cell culture or molecular cloning preferred', 'Basic Python/R skills for bioinformatic analysis']
    },
    procedure: {
      portalUrl: 'https://www.postgraduate.study.cam.ac.uk/apply',
      deadline: '2026-12-05',
      isRolling: false,
      applicationFee: '£50 GBP',
      steps: [
        'Contact Prof. Vance with CV and preliminary research proposal.',
        'Submit official application via University Applicant Portal selecting Department of Engineering.',
        'Shortlisted candidates interviewed online by panel in January.'
      ],
      contactEmail: 'postgrad-enquiries@eng.cam.ac.uk'
    },
    checklistItems: [
      { id: 'cam-1', label: 'Finalize 1000-word research proposal draft', completed: false },
      { id: 'cam-2', label: 'Email Prof. Vance for informal query', completed: true },
      { id: 'cam-3', label: 'Obtain official academic transcript from university registrar', completed: true }
    ]
  },
  {
    id: 'phd-mit-energy-1',
    title: 'PhD Position in Next-Generation Solid-State Battery Catalysts',
    university: 'Massachusetts Institute of Technology (MIT)',
    department: 'Department of Materials Science and Engineering (DMSE)',
    country: 'United States',
    city: 'Cambridge, MA',
    subjectField: 'Chemistry & Materials',
    subField: 'Energy Storage & Electrochemistry',
    fundingStatus: 'fully_funded',
    fundingDetails: 'Full tuition coverage + $45,600 annual stipend (Research Assistantship / Teaching Assistantship) + health insurance.',
    duration: '5 Years',
    genre: 'aggregators',
    status: 'discovered',
    isShortlisted: false,
    addedAt: '2026-07-10T14:00:00Z',
    updatedAt: '2026-07-10T14:00:00Z',
    description:
      'Join our multi-disciplinary laboratory developing halide-based solid electrolytes and interfacial coatings for high-energy-density sodium and lithium metal batteries. Focus on operando synchrotron characterization and electro-chemo-mechanical modeling.',
    keyResponsibilities: [
      'Synthesize novel solid electrolyte ceramics and polymer nanocomposites.',
      'Conduct operando X-ray diffraction and NMR spectroscopy at national labs (BNL / Argonne).',
      'Build solid-state pouch cell prototypes and model electrochemical transport.',
      'Draft peer-reviewed journal papers and patent disclosures.'
    ],
    professor: {
      name: 'Prof. Donald Sadoway',
      title: 'John F. Elliott Professor of Materials Chemistry',
      email: 'sadoway@mit.edu',
      department: 'Department of Materials Science & Engineering',
      labName: 'Electrochemistry & Materials Processing Lab',
      labAddress: 'Building 8-409, 77 Massachusetts Ave, Cambridge MA 02139',
      labWebsite: 'https://dmse.mit.edu/faculty/profile/sadoway',
      researchInterests: ['Solid-State Electrolytes', 'Grid-Scale Storage', 'Molten Salt Electrochemistry', 'Battery Safety'],
      recentPublications: [
        {
          id: 'pub-mit-1',
          title: 'Operando Interfacial Stability of Halide Solid Electrolytes in Anode-Free Cells',
          year: 2025,
          journalOrConference: 'Nature Energy',
          citations: 65,
          summary: 'Reveals atomic-level dendrite suppression mechanism using thin-film protective interlayers.',
          keyTakeaway: 'Enables 1000+ stable cycles at fast charging rates.'
        }
      ]
    },
    requirements: {
      minDegree: 'Either',
      gpaRequirement: '3.6 / 4.0 or above',
      languageRequirements: 'TOEFL 100 minimum or IELTS 7.5',
      greRequirement: 'Optional',
      lettersOfRecommendationCount: 3,
      documentsNeeded: ['CV', 'Personal Statement', 'Research Statement', 'Transcripts', '3 Recommendation Letters'],
      otherCriteria: ['Bachelor/Master in Materials Science, Chemical Engineering, or Chemistry']
    },
    procedure: {
      portalUrl: 'https://gradapply.mit.edu/dmse',
      deadline: '2026-12-15',
      isRolling: false,
      applicationFee: '$75 USD (Waivers available)',
      steps: [
        'Complete online MIT DMSE graduate application.',
        'Indicate electrochemistry interest and list Prof. Sadoway as potential advisor.',
        'Departmental admissions committee review in January; candidate interviews in February.'
      ],
      contactEmail: 'dmse-gradinfo@mit.edu'
    },
    checklistItems: [
      { id: 'mit-1', label: 'Check fee waiver eligibility on MIT DMSE portal', completed: true },
      { id: 'mit-2', label: 'Prepare research statement focusing on electrochemistry background', completed: false }
    ]
  },
  {
    id: 'phd-tudelft-quantum-1',
    title: 'PhD Position in Cryogenic CMOS Integrated Circuits for Quantum Computing',
    university: 'TU Delft & QuTech',
    department: 'Faculty of Electrical Engineering, Mathematics and Computer Science (EEMCS)',
    country: 'Netherlands',
    city: 'Delft',
    subjectField: 'Engineering',
    subField: 'Quantum Hardware & Microelectronics',
    fundingStatus: 'fully_funded',
    fundingDetails: 'Full Dutch employee contract: Gross salary starts at €2,872/month in Year 1 rising to €3,670/month in Year 4, plus 8% holiday allowance and 8.3% end-of-year bonus.',
    duration: '4 Years',
    genre: 'user_tracked',
    status: 'contacted_professor',
    isShortlisted: true,
    addedAt: '2026-06-25T16:00:00Z',
    updatedAt: '2026-07-25T18:00:00Z',
    description:
      'QuTech is a world-leading institute for quantum computing. This PhD position focuses on designing cryo-CMOS controllers operating at 4 Kelvin to manipulate spin qubits with high fidelity and ultra-low power dissipation.',
    keyResponsibilities: [
      'Design ultra-low-power analog/mixed-signal ICs in 22nm / 16nm CMOS technologies.',
      'Perform electrical characterization in dilution refrigerators down to 10 mK.',
      'Collaborate closely with quantum physicists testing qubit drive fidelity.',
      'Publish in IEEE ISSCC, IEEE JSSC, and IEEE IEDM.'
    ],
    professor: {
      name: 'Prof. Fabio Sebastiano',
      title: 'Associate Professor & QuTech Principal Investigator',
      email: 'f.sebastiano@tudelft.nl',
      department: 'Quantum & Computer Engineering',
      labName: 'Cryo-CMOS Quantum Electronics Lab',
      labAddress: 'Lorentzweg 1, 2628 CJ Delft, Netherlands',
      googleScholarUrl: 'https://scholar.google.com/citations?user=fsebastiano',
      labWebsite: 'https://qutech.nl/person/fabio-sebastiano/',
      researchInterests: ['Cryo-CMOS', 'Quantum Qubit Control', 'IC Design', 'Low-Noise Electronics'],
      recentPublications: [
        {
          id: 'pub-delft-1',
          title: 'A 4K Cryo-CMOS 128-Channel Qubit Controller with Sub-mW Dissipation',
          year: 2025,
          journalOrConference: 'IEEE ISSCC 2025',
          citations: 18,
          summary: 'Presents a state-of-the-art scalable IC for driving transmon and spin qubits.',
          keyTakeaway: 'Reduces thermal load by 10x compared to discrete AWGs.'
        }
      ]
    },
    requirements: {
      minDegree: 'MSc',
      gpaRequirement: 'B+ or equivalent in EE or Microelectronics',
      languageRequirements: 'English proficiency (IELTS 7.0 or TOEFL 95)',
      greRequirement: 'Not required',
      lettersOfRecommendationCount: 2,
      documentsNeeded: ['CV', 'Cover Letter', 'MSc Thesis or Technical Report', 'Grade Transcripts'],
      otherCriteria: ['Hands-on experience with Cadence Virtuoso, Spectre, or Synopsys', 'Solid understanding of analog circuit design']
    },
    procedure: {
      portalUrl: 'https://www.tudelft.nl/over-tu-delft/werken-bij-tu-delft/vacatures',
      deadline: '2026-09-30',
      isRolling: true,
      applicationFee: 'None',
      steps: [
        'Apply directly via TU Delft vacancy portal with reference code TUD-02941.',
        'Initial online interview with Prof. Sebastiano.',
        'Design test / paper review assignment.',
        'On-site visit to QuTech labs in Delft.'
      ],
      contactEmail: 'f.sebastiano@tudelft.nl'
    },
    checklistItems: [
      { id: 'delft-1', label: 'Send email to Prof. Sebastiano with MSc thesis summary', completed: true },
      { id: 'delft-2', label: 'Submit application via TU Delft official vacancy portal', completed: false }
    ]
  },
  {
    id: 'phd-nus-climate-1',
    title: 'PhD Fellowship in Urban Climate Resilience & AI Physics-Informed Neural Networks',
    university: 'National University of Singapore (NUS)',
    department: 'School of Design and Environment / Dept of Building',
    country: 'Singapore',
    city: 'Singapore',
    subjectField: 'Environmental & Earth Science',
    subField: 'Climate Informatics & Urban Heat Islands',
    fundingStatus: 'fully_funded',
    fundingDetails: 'NUS President Graduate Fellowship (PGF): S$3,700–S$4,200 monthly stipend + full tuition waiver + S$5,000 conference & laptop grant.',
    duration: '4 Years',
    genre: 'aggregators',
    status: 'discovered',
    isShortlisted: false,
    addedAt: '2026-07-12T08:00:00Z',
    updatedAt: '2026-07-12T08:00:00Z',
    description:
      'This project combines satellite remote sensing, microclimate CFD simulations, and physics-informed neural networks (PINNs) to forecast tropical urban heat stress and optimize green infrastructure deployment.',
    keyResponsibilities: [
      'Develop PINN architectures incorporating Navier-Stokes CFD equations with remote sensing land surface data.',
      'Deploy sensor networks across Singapore urban canyons for empirical model validation.',
      'Publish high-impact papers in Nature Climate Change, Remote Sensing of Environment, and Building & Environment.',
      'Collaborate with Singapore Ministry of National Development.'
    ],
    professor: {
      name: 'Prof. Wong Nyuk Hien',
      title: 'Professor & Vice Dean of Research',
      email: 'bdgwongnh@nus.edu.sg',
      department: 'Department of Building & Climate Resilient Cities Lab',
      labName: 'Urban Climate & Energy Resilience Lab',
      labAddress: '4 Architecture Drive, Singapore 117566',
      googleScholarUrl: 'https://scholar.google.com/citations?user=wongnh',
      labWebsite: 'https://cbe.nus.edu.sg/people/wong-nyuk-hien/',
      researchInterests: ['Urban Heat Island', 'Physics-Informed ML', 'Green Roofs & Facades', 'Microclimate Modeling'],
      recentPublications: [
        {
          id: 'pub-nus-1',
          title: 'Physics-Informed Deep Learning for High-Resolution Microclimate Prediction in Dense Tropical Cities',
          year: 2025,
          journalOrConference: 'Building and Environment',
          citations: 29,
          summary: 'Models thermal comfort indices at 1-meter resolution using physics loss constraints.',
          keyTakeaway: 'Achieves 94% accuracy with 100x speedup over traditional CFD.'
        }
      ]
    },
    requirements: {
      minDegree: 'Either',
      gpaRequirement: 'CAP 4.5 / 5.0 or GPA 3.7 / 4.0',
      languageRequirements: 'TOEFL 85+ or IELTS 6.5+',
      greRequirement: 'Recommended (V160, Q165, AW 3.5)',
      lettersOfRecommendationCount: 2,
      documentsNeeded: ['CV', 'Statement of Purpose', 'GRE & TOEFL Reports', 'Transcripts', 'MSc Thesis / Research Publications'],
      otherCriteria: ['Strong proficiency in Python, PyTorch, and geospatial GIS toolkits']
    },
    procedure: {
      portalUrl: 'https://myaapplications.nus.edu.sg',
      deadline: '2026-11-01',
      isRolling: false,
      applicationFee: 'S$50 SGD',
      steps: [
        'Submit NUS Graduate Admission application online for January/August intake.',
        'Upload all supporting documents including GRE score sheet.',
        'Shortlisted candidates interviewed by NUS CDE committee.'
      ],
      contactEmail: 'cde-pgr@nus.edu.sg'
    },
    checklistItems: [
      { id: 'nus-1', label: 'Order GRE official score send to NUS (Code 0677)', completed: false }
    ]
  },
  {
    id: 'phd-maxplanck-physics-1',
    title: 'PhD Position in Quantum Optics & Topological Photonics',
    university: 'Max Planck Institute for the Science of Light & FAU Erlangen',
    department: 'Optical Nanostructures Research Division',
    country: 'Germany',
    city: 'Erlangen',
    subjectField: 'Physics & Quantum',
    subField: 'Nanophotonics & Quantum Optics',
    fundingStatus: 'fully_funded',
    fundingDetails: 'German TV-L E13 (67% to 75% position, approx. €31,000–36,000 net per year) with health insurance and social security.',
    duration: '3.5–4 Years',
    genre: 'user_tracked',
    status: 'preparing',
    isShortlisted: true,
    addedAt: '2026-07-02T11:20:00Z',
    updatedAt: '2026-07-22T09:40:00Z',
    description:
      'Investigation of non-Hermitian topological optical lattices, single-photon emission in 2D semiconductor heterostructures, and robust quantum transport in photonic integrated circuits.',
    keyResponsibilities: [
      'Fabricate nanophotonic waveguides and microcavities in MPI cleanroom facilities.',
      'Perform cryogenic laser spectroscopy and single-photon correlation measurements (g2).',
      'Develop analytical tight-binding models for non-Hermitian topological invariants.'
    ],
    professor: {
      name: 'Prof. Dr. Florian Marquardt',
      title: 'Director at Max Planck Institute for the Science of Light',
      email: 'florian.marquardt@mpl.mpg.de',
      department: 'Theory Division / FAU Erlangen',
      labName: 'Marquardt Division for Quantum Optics',
      labAddress: 'Staudtstraße 2, 91058 Erlangen, Germany',
      googleScholarUrl: 'https://scholar.google.com/citations?user=fmarquardt',
      labWebsite: 'https://www.mpl.mpg.de/divisions/marquardt-division',
      researchInterests: ['Optomechanics', 'Topological Photonics', 'Reinforcement Learning in Physics', 'Quantum Optics'],
      recentPublications: [
        {
          id: 'pub-mpl-1',
          title: 'Discovering Quantum Error Correction Schemes with Machine Learning',
          year: 2025,
          journalOrConference: 'Physical Review X',
          citations: 54,
          summary: 'Employs neural network agents to design fault-tolerant photonic topological states.',
          keyTakeaway: 'Demonstrates automated discovery of novel quantum codes.'
        }
      ]
    },
    requirements: {
      minDegree: 'MSc',
      gpaRequirement: 'Master in Physics or Optics with grade <= 1.5 (German scale)',
      languageRequirements: 'Fluent English',
      greRequirement: 'Not required',
      lettersOfRecommendationCount: 2,
      documentsNeeded: ['CV', 'Letter of Motivation', 'MSc Thesis Summary', 'Transcripts'],
      otherCriteria: ['Background in quantum mechanics, solid state physics, or electrodynamics']
    },
    procedure: {
      portalUrl: 'https://www.mpl.mpg.de/career/phd-program',
      deadline: '2026-10-15',
      isRolling: true,
      applicationFee: 'None',
      steps: [
        'Apply via Max Planck IMPRS Graduate School portal or direct email to Prof. Marquardt.',
        'Remote interview & short presentation of Master thesis project.',
        'On-site visit to MPI Erlangen.'
      ],
      contactEmail: 'mpl-application@mpl.mpg.de'
    },
    checklistItems: [
      { id: 'mpl-1', label: 'Summarize MSc thesis results into 2-page PDF document', completed: true },
      { id: 'mpl-2', label: 'Write custom SOP highlighting physical intuition & coding skills', completed: false }
    ]
  },
  {
    id: 'phd-oxford-social-1',
    title: 'DPhil in Social Data Science: Algorithmic Governance & Public AI Policy',
    university: 'University of Oxford',
    department: 'Oxford Internet Institute (OII)',
    country: 'United Kingdom',
    city: 'Oxford',
    subjectField: 'Social Sciences & Humanities',
    subField: 'AI Policy & Computational Social Science',
    fundingStatus: 'fully_funded',
    fundingDetails: 'Oxford Clarendon Scholarship or ESRC Grand Union DTP: Full UK/Overseas tuition coverage plus ~£19,537 annual stipend.',
    duration: '3–4 Years',
    genre: 'aggregators',
    status: 'discovered',
    isShortlisted: false,
    addedAt: '2026-07-14T13:00:00Z',
    updatedAt: '2026-07-14T13:00:00Z',
    description:
      'The Oxford Internet Institute invites applications for a DPhil (PhD) in Social Data Science focusing on the empirical audit of automated decision systems in public governance, labor markets, and legal frameworks across Europe and Global South.',
    keyResponsibilities: [
      'Conduct large-scale computational audits and causal analysis of public sector AI deployments.',
      'Qualitative interviews with policymakers, tech developers, and impacted communities.',
      'Draft policy whitepapers and scholarly publications.'
    ],
    professor: {
      name: 'Prof. Helen Margetts',
      title: 'Professor of Society and the Internet & Director of Public Policy Programme at Alan Turing Institute',
      email: 'helen.margetts@oii.ox.ac.uk',
      department: 'Oxford Internet Institute',
      labName: 'Digital Governance & Public Policy Group',
      labAddress: '1 St Giles, Oxford OX1 3JS, United Kingdom',
      labWebsite: 'https://www.oii.ox.ac.uk/people/profiles/helen-margetts/',
      researchInterests: ['Digital Governance', 'Data Science for Policy', 'Automated Decision Systems', 'Public Sector Innovation'],
      recentPublications: [
        {
          id: 'pub-ox-1',
          title: 'Auditing Public Sector Algorithmic Allocation: Evidence from 12 European Local Authorities',
          year: 2025,
          journalOrConference: 'Nature Human Behaviour',
          citations: 38,
          summary: 'Framework for testing fairness and transparency in automated welfare distribution.',
          keyTakeaway: 'Highlights systemic gaps between policy guidelines and deployed algorithmic reality.'
        }
      ]
    },
    requirements: {
      minDegree: 'MSc',
      gpaRequirement: 'First Class or Distinction in Master degree (Data Science, Sociology, Public Policy, CS)',
      languageRequirements: 'IELTS 7.5 overall (7.0 per band) / TOEFL 110',
      greRequirement: 'Not required',
      lettersOfRecommendationCount: 3,
      documentsNeeded: ['CV', '2,000-word Research Proposal', 'Writing Sample (max 5,000 words)', 'Transcripts'],
      otherCriteria: ['Demonstrated proficiency in Python/R for quantitative social data analysis']
    },
    procedure: {
      portalUrl: 'https://www.ox.ac.uk/admissions/graduate/courses/dphil-social-data-science',
      deadline: '2026-12-08',
      isRolling: false,
      applicationFee: '£75 GBP',
      steps: [
        'Identify OII supervisor and discuss research proposal idea.',
        'Submit official Oxford University Graduate Application before December deadline to be automatically considered for Clarendon Scholarships.',
        'Interview round in January/February.'
      ],
      contactEmail: 'admissions@oii.ox.ac.uk'
    },
    checklistItems: [
      { id: 'ox-1', label: 'Draft 2000-word research proposal on AI governance', completed: false }
    ]
  },
  {
    id: 'phd-stanford-math-1',
    title: 'PhD Position in High-Dimensional Statistics & Diffusion Model Theory',
    university: 'Stanford University',
    department: 'Department of Statistics',
    country: 'United States',
    city: 'Stanford, CA',
    subjectField: 'Mathematics & Statistics',
    subField: 'Mathematical Data Science & Probability',
    fundingStatus: 'fully_funded',
    fundingDetails: 'Stanford Graduate Fellowship (SGF) / Department Fellowship: $52,000 annual stipend + 100% tuition coverage + medical health insurance.',
    duration: '5 Years',
    genre: 'web_search',
    status: 'discovered',
    isShortlisted: false,
    addedAt: '2026-07-15T15:00:00Z',
    updatedAt: '2026-07-15T15:00:00Z',
    description:
      'Rigorous mathematical analysis of score-based generative models, score matching estimation rates, continuous-time stochastic differential equations (SDEs), and optimal transport bounds in high dimensions.',
    keyResponsibilities: [
      'Prove non-asymptotic convergence bounds for generative diffusion models under heavy-tailed distributions.',
      'Collaborate with faculty across Mathematics, Statistics, and AI Lab.',
      'Serve as Teaching Assistant for undergraduate statistics courses (2 quarters).'
    ],
    professor: {
      name: 'Prof. Emmanuel Candès',
      title: 'Barnum-Simons Chair in Mathematics and Statistics',
      email: 'candes@stanford.edu',
      department: 'Department of Statistics & Mathematics',
      labName: 'Candès Research Group',
      labAddress: 'Sequoia Hall, 390 Jane Stanford Way, Stanford CA 94305',
      googleScholarUrl: 'https://scholar.google.com/citations?user=candes',
      labWebsite: 'https://statweb.stanford.edu/~candes/',
      researchInterests: ['Conformal Prediction', 'High-Dimensional Statistics', 'Compressed Sensing', 'Generative Modeling Theory'],
      recentPublications: [
        {
          id: 'pub-stan-1',
          title: 'Guaranteed Distribution-Free Bounds for Continuous Diffusion Samplers',
          year: 2025,
          journalOrConference: 'Annals of Statistics',
          citations: 51,
          summary: 'Establishes min-max optimal convergence rates for score matching under Wasserstein metric.',
          keyTakeaway: 'First finite-sample theoretical guarantee independent of data dimension.'
        }
      ]
    },
    requirements: {
      minDegree: 'BSc',
      gpaRequirement: '3.85 / 4.0 or top 2% of graduating class',
      languageRequirements: 'TOEFL 100',
      greRequirement: 'GRE General & GRE Math Subject Test recommended',
      lettersOfRecommendationCount: 3,
      documentsNeeded: ['CV', 'Statement of Purpose', 'Transcripts', 'GRE Math Scores', '3 Letters of Recommendation'],
      otherCriteria: ['Rigorous coursework in Real Analysis, Measure Theory, Probability, Linear Algebra']
    },
    procedure: {
      portalUrl: 'https://statistics.stanford.edu/academics/phd-admissions',
      deadline: '2026-12-01',
      isRolling: false,
      applicationFee: '$125 USD (Fee waivers available)',
      steps: [
        'Submit online application to Stanford Graduate Admissions.',
        'Submit GRE Math subject test score report.',
        'Review by Statistics faculty admissions committee in January.'
      ],
      contactEmail: 'stat-admissions@stanford.edu'
    },
    checklistItems: [
      { id: 'stan-1', label: 'Review measure theory fundamentals for SOP', completed: false }
    ]
  }
];
