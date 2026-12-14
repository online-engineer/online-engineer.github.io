/**
 * ALL SITE CONTENT LIVES HERE.
 * Edit text, projects, experience, publications and certificates in this file;
 * components read from it and never need to change.
 *
 * Images are imported from src/assets so Astro can optimise them
 * (responsive sizes, AVIF/WebP, lazy loading). See README.md.
 */
import type { ImageMetadata } from 'astro';

// ---------- Photos ----------
import heroPhoto from '../assets/photos/hero.jpg';
import convocationPhoto from '../assets/photos/convocation.jpg';
import about1 from '../assets/photos/about-1.jpg';
import about2 from '../assets/photos/about-2.jpg';
import about3 from '../assets/photos/about-3.jpg';
// Hands-on work at Solem Agro (photos from my SIWES report, 2023)
import workColdRoom from '../assets/photos/work-cold-room.jpg';
import workSplitUnit from '../assets/photos/work-split-unit.jpg';
import workPanels from '../assets/photos/work-control-panels.jpg';

// ---------- Certificate thumbnails ----------
import certBeng from '../assets/certificates/BEng_Mechanical_Engineering_FUTO.jpg';
import certNuesa from '../assets/certificates/NUESA_Certificate_of_Service.jpg';
import certNimeche from '../assets/certificates/NiMechE_Certificate_of_Appreciation.jpg';
import certRotaract from '../assets/certificates/Rotaract_Certificate_of_Membership.jpg';

// ---------- Project figures ----------
import fz1 from '../assets/projects/freezer-fault-detection/p3_fig1_compressor_switch_on.png';
import fz2 from '../assets/projects/freezer-fault-detection/p3_fig2_error_by_model_age.png';
import fz3 from '../assets/projects/freezer-fault-detection/p3_fig3_twin_rates.png';
import fz4 from '../assets/projects/freezer-fault-detection/p3_fig4_detector_ranks.png';
import fz5 from '../assets/projects/freezer-fault-detection/p3_fig5_sensitivity.png';
import fz6 from '../assets/projects/freezer-fault-detection/p3_fig6_fault_case.png';
import se1 from '../assets/projects/stable-explanations/p2_fig1_failure_rules.png';
import se2 from '../assets/projects/stable-explanations/p2_fig2_tool_wear.png';
import se3 from '../assets/projects/stable-explanations/p2_fig3_recall_by_cause.png';
import se4 from '../assets/projects/stable-explanations/p2_fig4_correctness_by_cause.png';
import se5 from '../assets/projects/stable-explanations/p2_fig5_checks_vs_correctness.png';
import se6 from '../assets/projects/stable-explanations/p2_fig6_stability_measures.png';
import se7 from '../assets/projects/stable-explanations/p2_fig7_limits.png';
import se8 from '../assets/projects/stable-explanations/p2_fig8_scania_stability.png';
import se9 from '../assets/projects/stable-explanations/p2_fig9_scania_weight.png';
import am1 from '../assets/projects/ann-mpc-cold-storage/fig01_framework.png';
import am6 from '../assets/projects/ann-mpc-cold-storage/fig06_training_performance.png';
import am7 from '../assets/projects/ann-mpc-cold-storage/fig07_regression.png';
import am10 from '../assets/projects/ann-mpc-cold-storage/fig10_temperature_comparison.png';
import am11 from '../assets/projects/ann-mpc-cold-storage/fig11_power_comparison.png';
import am12 from '../assets/projects/ann-mpc-cold-storage/fig12_cop_comparison.png';
import am13 from '../assets/projects/ann-mpc-cold-storage/fig13_health_index.png';
import am18 from '../assets/projects/ann-mpc-cold-storage/fig18_summary_bars.png';
import eu1 from '../assets/projects/eu-energy-pathways/fig1_pathways_by_country.png';
import eu3 from '../assets/projects/eu-energy-pathways/fig3_model_comparison.png';
import eu5 from '../assets/projects/eu-energy-pathways/fig5_theme_importance.png';
import eu6 from '../assets/projects/eu-energy-pathways/fig6_country_effects.png';
import eu7 from '../assets/projects/eu-energy-pathways/fig7_country_indicators.png';
import eu8 from '../assets/projects/eu-energy-pathways/fig8_intention_importance.png';

// =====================================================================
// Types
// =====================================================================
export type Area =
  | 'Predictive Maintenance'
  | 'Machine Learning'
  | 'Explainable AI'
  | 'Digital Twins'
  | 'Control & Simulation'
  | 'Data Science'
  | 'Energy';

export type Status = 'Complete' | 'Under review' | 'Preprint';

export interface Photo { src: ImageMetadata; alt: string; position?: string; caption?: string; wide?: boolean }
export interface Figure { src: ImageMetadata; caption: string }
export interface Link { label: string; href: string }

export interface Project {
  slug: string;
  title: string;
  short: string;
  oneLiner: string;
  areas: Area[];
  tools: string[];
  status: Status;
  statusDetail: string;
  /** research period [start year, end year], used on the dashboard timeline */
  period: [number, number];
  keyResult: string;
  problem: string;
  data: string;
  method: string;
  results: string[];
  links: Link[];
  /** repo name under github.com/online-engineer, for live stars/language */
  repo?: string;
  cover: Figure;
  figures: Figure[];
  /** file in src/data/dashboards */
  dashboard: string;
}

// =====================================================================
// Site / person
// =====================================================================
export const site = {
  name: 'Victor Chimaobi Chukwu',
  shortName: 'Victor Chukwu',
  tabTitle: 'Victor Chimaobi Chukwu | Predictive Maintenance, Predictive Control and Machine Learning',
  title: 'Mechanical Engineer · Predictive Maintenance, Predictive Control and Explainable Machine Learning',
  description:
    'Victor Chimaobi Chukwu is a mechanical engineering graduate in Lagos, Nigeria, researching data-driven predictive maintenance, sensor-based fault detection, explainable machine learning and predictive control of thermal and energy systems. Research, publications, CV and contact details.',
  rotating: [
    'Predictive Maintenance',
    'Python · XGBoost · scikit-learn',
    'MATLAB/Simulink · Model Predictive Control',
    'Refrigeration & Cold-Chain Systems',
    'SolidWorks · AutoCAD · Fusion',
    'Explainable AI',
    'Generator & Plant Maintenance',
  ],
  location: 'Lagos, Nigeria',
  email: 'victorchukwu462@gmail.com',
  github: 'https://github.com/online-engineer',
  githubUser: 'online-engineer',
  linkedin: 'https://linkedin.com/in/victor-chukwu-33b8b2206',
  orcid: 'https://orcid.org/0009-0003-3817-4401',
  orcidId: '0009-0003-3817-4401',
  cv: 'docs/Victor_Chukwu_CV.pdf',
  zip: 'docs/Victor_Chukwu_Documents.zip',
  availability: 'Seeking Master’s and PhD research positions, and open to engineering, data science and AI roles',
  /** one line under the headline on the home page */
  intro:
    'I use equipment sensor data, physics-based models and machine learning to detect faults early, explain what models see and control thermal and energy systems more efficiently, grounded in hands-on work on refrigeration plant and an 850 kVA diesel generator.',
};

export const bio = [
  'I’m a mechanical engineering graduate (B.Eng., Federal University of Technology Owerri, 2025; Second Class Honours, Upper Division; CGPA 3.88/5.00) with research interests in data-driven predictive maintenance, sensor-based fault detection, explainable machine learning and predictive control of thermal and energy systems.',
  'My research combines physics-based modelling, statistical learning and engineering domain knowledge to study equipment reliability and energy efficiency. In four first-author manuscripts (three public preprints; all four under review), built in Python and MATLAB/Simulink, I have used equipment sensor data, survey data and simulation to study fault detection, whether model explanations are correct, energy use and control. Hands-on work maintaining refrigeration and cold-chain plant and an 850 kVA diesel generator keeps that research grounded in how equipment actually runs and fails.',
  'I’m seeking Master’s and PhD research positions where I can develop reliable, interpretable monitoring and control methods for industrial engineering systems. I’m also open to engineering, data science and AI roles.',
];

// Research interests (About section and CV)
export const interests = [
  'Data-driven predictive maintenance and condition monitoring',
  'Sensor-based fault detection and early warning',
  'Explainable machine learning: testing whether explanations are correct',
  'Model predictive control of thermal and energy systems',
  'Physics-based (grey-box) models and digital twins',
];

// My part in every first-author paper (shown on project pages and the CV)
export const myRole = 'Conceptualisation, methodology, software, formal analysis and writing (original draft)';

// =====================================================================
// Photos. Change which photo goes where here.
// =====================================================================
export const photos = {
  hero: { src: heroPhoto, alt: 'Victor Chukwu in a black kaftan, studio portrait', position: '50% 12%' } as Photo,
  convocation: {
    src: convocationPhoto,
    alt: 'Victor Chukwu in academic gown and FUTO hood, holding his degree scroll',
    position: '50% 20%',
  } as Photo,
  strip: [
    { src: workColdRoom, alt: 'Walk-in cold room under construction at Solem Agro, with insulated panels stacked on the floor', caption: 'Walk-in cold room build · Solem Agro', wide: true },
    { src: about1, alt: 'Victor seated in a studio portrait, black kaftan', position: '50% 20%' },
    { src: workSplitUnit, alt: 'Condensing unit of a split refrigeration system on its stand at Solem Agro', caption: 'Split refrigeration unit · Solem Agro', wide: true },
    { src: about2, alt: 'Victor in white lace agbada against a dark green backdrop', position: '50% 18%' },
    { src: workPanels, alt: 'Open refrigeration control panels with wiring and sensors at Solem Agro', caption: 'Controls and sensors · Solem Agro', wide: true },
    { src: about3, alt: 'Victor in a grey jacket and brown trousers, full-length studio portrait', position: '50% 15%' },
  ] as Photo[],
};

// =====================================================================
// Key numbers (count-up)
// =====================================================================
export const stats = [
  { value: 4, label: 'first-author manuscripts' },
  { value: 3, label: 'public preprints' },
  { value: 11, label: 'years of sensor data' },
  { value: 37, label: 'freezers analysed' },
  { value: 9806, label: 'firms analysed' },
  { value: 20, label: 'countries' },
];

// =====================================================================
// Areas & skills
// =====================================================================
export const skillAreas = [
  {
    name: 'Predictive Maintenance & Reliability',
    icon: 'gauge',
    items: ['Condition monitoring from sensor logs', 'Fault detection', 'Root-cause analysis', 'Equipment reliability', 'Troubleshooting', 'Generator maintenance'],
  },
  {
    name: 'Machine Learning & Data Science',
    icon: 'chart',
    items: ['Python (pandas, NumPy, scikit-learn, XGBoost)', 'Time-series forecasting', 'Gradient boosting', 'Random forest', 'Neural networks', 'Cross-validation', 'SQL', 'Excel', 'SAP', 'Google Colab'],
  },
  {
    name: 'Explainable AI',
    icon: 'eye',
    items: ['SHAP', 'LIME', 'Testing whether explanations are correct', 'Model auditing'],
  },
  {
    name: 'Control, Simulation & Digital Twins',
    icon: 'loop',
    items: ['MATLAB/Simulink', 'Model predictive control', 'Physics-based (grey-box) modelling', 'Digital twins'],
  },
  {
    name: 'Engineering Systems & Design',
    icon: 'snow',
    items: ['Refrigeration and cold chain', 'HVAC', 'Heat transfer', 'Thermal and energy systems', 'Power generation', 'SolidWorks', 'AutoCAD', 'Autodesk Fusion'],
  },
  {
    name: 'Tools',
    icon: 'tool',
    items: ['Git and GitHub', 'Zenodo (citable code releases)', 'Google Colab', 'Jupyter'],
  },
];

// =====================================================================
// Technical toolkit (interactive "Skills" section).
// `used` lists where each skill was actually applied: a project slug or an
// experience key from `experienceKeys` below. Leave `used` empty when there is
// nothing on the site to point to yet (the skill still shows, just without links).
// =====================================================================
export type SkillGroup = 'Software & data' | 'Machine learning & AI' | 'Control & simulation' | 'CAD & design' | 'Hands-on engineering' | 'Automotive engineering' | 'Research tooling';
export const skillGroups: { name: SkillGroup; icon: string; blurb: string }[] = [
  { name: 'Software & data', icon: 'chart', blurb: 'Cleaning and analysing large operating logs and survey data.' },
  { name: 'Machine learning & AI', icon: 'eye', blurb: 'Forecasting, classification and explaining what models learned.' },
  { name: 'Control & simulation', icon: 'loop', blurb: 'Simulating plants and designing controllers before touching hardware.' },
  { name: 'CAD & design', icon: 'doc', blurb: 'Mechanical design and drafting.' },
  { name: 'Hands-on engineering', icon: 'tool', blurb: 'Maintaining and building real refrigeration and power equipment.' },
  { name: 'Automotive engineering', icon: 'gauge', blurb: 'Engines, vehicle diagnostics and maintenance.' },
  { name: 'Research tooling', icon: 'github', blurb: 'Reproducible, citable code releases.' },
];
export const experienceKeys = {
  solem: { label: 'Engineering Intern · Solem Agro Ventures (Sun Group), 2023', href: '#experience' },
  powerflicks: { label: 'Engineering Technician · PowerFlicks Technical Services, 2020–21', href: '#experience' },
  futo: { label: 'Engineering Intern · Dept. of Mechanical Engineering, FUTO, 2022–23', href: '#experience' },
  tata: { label: 'Mechanical Engineer (NYSC) · TATA Africa Services, 2026', href: '#experience' },
  beng: { label: 'B.Eng. Mechanical Engineering (Automotive Engineering option), FUTO, 2025', href: '#about' },
  thesis: { label: 'B.Eng. thesis · AI-powered control and maintenance for walk-in cold storage', href: '#about' },
} as const;
type Used = keyof typeof experienceKeys | 'freezer-fault-detection' | 'stable-explanations' | 'ann-mpc-cold-storage' | 'eu-energy-pathways';
// The 12 core research competencies, shown first in the Skills section (names must match the toolkit below)
export const coreSkills = [
  'Python', 'Time-series forecasting', 'XGBoost', 'Neural networks', 'SHAP', 'MATLAB/Simulink',
  'Model predictive control', 'Physics-based (grey-box) modelling', 'Digital twins',
  'Fault diagnosis & troubleshooting', 'Refrigeration maintenance', 'Prespecified analysis protocols',
];
export const toolkit: { name: string; group: SkillGroup; used: Used[] }[] = [
  { name: 'Python', group: 'Software & data', used: ['freezer-fault-detection', 'stable-explanations', 'eu-energy-pathways'] },
  { name: 'pandas', group: 'Software & data', used: ['freezer-fault-detection'] },
  { name: 'NumPy', group: 'Software & data', used: [] },
  { name: 'SciPy', group: 'Software & data', used: ['freezer-fault-detection'] },
  { name: 'scikit-learn', group: 'Software & data', used: ['stable-explanations', 'eu-energy-pathways'] },
  { name: 'SQL', group: 'Software & data', used: [] },
  { name: 'Excel', group: 'Software & data', used: [] },
  { name: 'SAP (inventory)', group: 'Software & data', used: ['tata'] },
  { name: 'Google Colab', group: 'Software & data', used: ['freezer-fault-detection'] },
  { name: 'XGBoost', group: 'Machine learning & AI', used: ['freezer-fault-detection', 'stable-explanations', 'eu-energy-pathways'] },
  { name: 'Time-series forecasting', group: 'Machine learning & AI', used: ['freezer-fault-detection'] },
  { name: 'Random forest', group: 'Machine learning & AI', used: ['eu-energy-pathways'] },
  { name: 'Logistic regression', group: 'Machine learning & AI', used: ['stable-explanations', 'eu-energy-pathways'] },
  { name: 'Neural networks', group: 'Machine learning & AI', used: ['ann-mpc-cold-storage', 'stable-explanations'] },
  { name: 'Cross-validation', group: 'Machine learning & AI', used: [] },
  { name: 'Bootstrap & permutation tests', group: 'Machine learning & AI', used: [] },
  { name: 'SHAP', group: 'Machine learning & AI', used: ['stable-explanations', 'eu-energy-pathways'] },
  { name: 'LIME', group: 'Machine learning & AI', used: ['stable-explanations'] },
  { name: 'MATLAB/Simulink', group: 'Control & simulation', used: ['ann-mpc-cold-storage', 'thesis'] },
  { name: 'Model predictive control', group: 'Control & simulation', used: ['ann-mpc-cold-storage', 'thesis'] },
  { name: 'Physics-based (grey-box) modelling', group: 'Control & simulation', used: ['freezer-fault-detection'] },
  { name: 'Digital twins', group: 'Control & simulation', used: ['freezer-fault-detection'] },
  { name: 'SolidWorks', group: 'CAD & design', used: [] },
  { name: 'AutoCAD', group: 'CAD & design', used: [] },
  { name: 'Autodesk Fusion', group: 'CAD & design', used: [] },
  { name: 'Refrigeration maintenance', group: 'Hands-on engineering', used: ['solem'] },
  { name: 'Cold-storage construction', group: 'Hands-on engineering', used: ['solem'] },
  { name: 'Diesel generator maintenance (850 kVA)', group: 'Hands-on engineering', used: ['solem'] },
  { name: 'Cold-chain operations', group: 'Hands-on engineering', used: ['solem'] },
  { name: 'Fault diagnosis & troubleshooting', group: 'Hands-on engineering', used: ['powerflicks'] },
  { name: 'Equipment maintenance', group: 'Hands-on engineering', used: ['powerflicks', 'futo'] },
  { name: 'Parts inventory & documentation', group: 'Hands-on engineering', used: ['tata'] },
  { name: 'Heat transfer & thermal systems', group: 'Hands-on engineering', used: ['thesis', 'ann-mpc-cold-storage'] },
  { name: 'Internal combustion engines and engine performance', group: 'Automotive engineering', used: ['beng', 'futo'] },
  { name: 'Automotive engineering (B.Eng. option)', group: 'Automotive engineering', used: ['beng', 'futo'] },
  { name: 'Vehicle diagnostics, fault finding and maintenance', group: 'Automotive engineering', used: ['beng', 'futo'] },
  { name: 'Git & GitHub', group: 'Research tooling', used: ['stable-explanations'] },
  { name: 'Zenodo (citable releases)', group: 'Research tooling', used: ['freezer-fault-detection', 'stable-explanations', 'eu-energy-pathways'] },
  { name: 'Jupyter', group: 'Research tooling', used: [] },
  { name: 'Prespecified analysis protocols', group: 'Research tooling', used: ['freezer-fault-detection', 'stable-explanations'] },
  { name: 'Reference management (Mendeley)', group: 'Research tooling', used: [] },
];

// =====================================================================
// Services (freelance work). Shown in the "Work with me" section.
// =====================================================================
export const services = {
  intro:
    'I offer freelance research support, tutoring, data analysis, website development and engineering design for students, researchers and organisations, in any field. Send a short brief with your goal, what you need delivered and your deadline, and I’ll reply with a plan and a quote.',
  // Grouped so the section stays scannable. Keep every card tied to a skill
  // or experience listed elsewhere on the site.
  groups: [
    {
      name: 'Research, writing & teaching',
      items: [
        {
          icon: 'pen',
          title: 'Research writing support',
          text: 'I help you refine your research question, plan the literature search, outline your proposal, thesis or article and organise the evidence for your own draft. You remain the author and make the research decisions.',
          tags: ['Proposals', 'Theses & projects', 'Journal articles', 'Literature reviews'],
        },
        {
          icon: 'review',
          title: 'Review & editing',
          text: 'I review your draft paper, project, assignment or report and return annotated feedback on structure, argument, clarity, references and journal requirements. For student work, feedback and editing stay within your institution’s rules.',
          tags: ['Papers', 'Projects', 'Assignments', 'Referencing'],
        },
        {
          icon: 'cap',
          title: 'Tutoring & mentoring',
          text: 'One-to-one lessons in mathematics, engineering subjects and research methods, and help getting started with Python or MATLAB for your coursework or project.',
          tags: ['Mathematics', 'Heat transfer', 'Research methods', 'Python & MATLAB'],
        },
      ],
    },
    {
      name: 'Data, AI & software',
      items: [
        {
          icon: 'chart',
          title: 'Data analysis & statistics',
          text: 'Study design, cleaning, statistics and publication-ready figures for experimental, sensor or survey data, with reproducible code you keep.',
          tags: ['Python', 'MATLAB', 'Statistics', 'Survey data'],
        },
        {
          icon: 'eye',
          title: 'Machine learning & explainable AI',
          text: 'I build classification and forecasting models, document how they were validated and explain the limits of their predictions and explanations.',
          tags: ['XGBoost', 'Neural networks', 'SHAP & LIME', 'Cross-validation'],
        },
        {
          icon: 'gauge',
          title: 'Predictive maintenance & sensor analytics',
          text: 'Fault detection and early warning from equipment or sensor logs: cleaning, baselines, anomaly alerts and physics-based (grey-box) models.',
          tags: ['Sensor data', 'Time series', 'Anomaly alerts', 'Digital twins'],
        },
        {
          icon: 'dashboard',
          title: 'Dashboards & data visualisation',
          text: 'Turn spreadsheets or databases into clear charts and interactive dashboards, in Excel, Python or on the web.',
          tags: ['Excel', 'SQL', 'Charts', 'Interactive dashboards'],
        },
        {
          icon: 'code',
          title: 'Websites',
          text: 'I build fast, responsive portfolios and project sites, with interactive charts and dashboards where the content calls for them, like this one.',
          tags: ['Portfolios', 'Dashboards', 'Responsive', 'Accessible'],
        },
        {
          icon: 'github',
          title: 'Research code & reproducibility',
          text: 'Tidy, documented analysis code in Jupyter and Git, released with a citable DOI on Zenodo, plus analysis protocols written before the models are fitted.',
          tags: ['Git & GitHub', 'Jupyter', 'Zenodo DOI', 'Prespecified protocols'],
        },
      ],
    },
    {
      name: 'Engineering & design',
      items: [
        {
          icon: 'loop',
          title: 'Simulation & control',
          text: 'Models of thermal and mechanical systems in MATLAB/Simulink, and controller design, including model predictive control, tested in simulation first.',
          tags: ['MATLAB/Simulink', 'Model predictive control', 'Thermal models'],
        },
        {
          icon: 'snow',
          title: 'Refrigeration, cold chain & maintenance',
          text: 'Practical advice on cold rooms, refrigeration and generator upkeep: troubleshooting, energy efficiency, maintenance schedules, procedures and parts records.',
          tags: ['Cold storage', 'Energy efficiency', 'Maintenance plans', 'Troubleshooting'],
        },
        {
          icon: 'cube',
          title: '2D & 3D design',
          text: 'Engineering drawings and 3D models, plus 2D and 3D graphics and animations for the web.',
          tags: ['SolidWorks', 'AutoCAD', 'Autodesk Fusion', '3D web graphics'],
        },
      ],
    },
  ],
  // "How a project works" strip. Steps 3 and 4 are draft wording: edit freely.
  process: [
    { title: 'Brief', text: 'Email your goal, what you need delivered and your deadline.' },
    { title: 'Plan and quote', text: 'I reply by email with a plan and a quote.' },
    { title: 'Work', text: 'I do the agreed work and keep you updated by email.' },
    { title: 'Delivery', text: 'You receive what we agreed: files, written feedback or a lesson.' },
  ],
  enquirySubject: 'Project enquiry',
};

// =====================================================================
// Projects (each gets a card + its own case-study page)
// =====================================================================
export const projects: Project[] = [
  {
    slug: 'freezer-fault-detection',
    title: 'Fault Detection from Sensor Data in Ultra-Low-Temperature Freezers',
    short: 'ULT freezer fault detection',
    oneLiner:
      '11 years of minute-by-minute logs from 37 biobank freezers, used to test whether a physics + ML digital twin can warn of refrigeration faults.',
    areas: ['Predictive Maintenance', 'Machine Learning', 'Digital Twins'],
    tools: ['Python', 'XGBoost', 'SciPy', 'Physics-based modelling', 'pandas', 'Google Colab'],
    status: 'Preprint',
    statusDetail: 'Preprint on Preprints.org; under review at Data-Centric Engineering (Cambridge University Press)',
    period: [2026, 2026],
    keyResult: 'Refitting every 3 months halved forecast error (0.97 → 0.48 °C).',
    problem:
      'Ultra-low-temperature freezers protect irreplaceable biological samples. A refrigeration fault caught late can mean lost samples, so the question is whether a digital twin (a model that forecasts what the freezer should be doing) can warn of faults earlier than the signals operators already have.',
    data:
      'Eleven years (2012–2023) of minute-by-minute instrument logs from 37 biobank freezers — 175.7 million readings after cleaning — matched against 23 refrigeration faults recorded in service reports. Public dataset (Huang et al., Danish National Biobank).',
    method:
      'Built and compared a two-state lumped thermal model with a fitted thermostat, gradient-boosted trees (XGBoost) and a physics–ML hybrid to forecast chamber temperature 30 minutes ahead, under a protocol written before any model was fitted. Each model’s forecast error was then tested as a fault alarm against simple operating signals, ranked over the 30 days before each fault. The study was repeated at a 5-minute horizon and with alert thresholds that use only information available at the time, to check the findings against real deployment.',
    results: [
      'Models fitted once went stale within about a year.',
      'Refitting every 3 months halved the forecast error (0.97 → 0.48 °C); a refitted hybrid did no better than the refitted trees (0.49 °C).',
      'A simple signal — the share of time both compressors ran — ranked the weeks before faults higher than the forecast-based detectors in almost every sensitivity analysis.',
      'That signal alerted before 4 of 19 faults, a median 16.5 days before the first warm day.',
    ],
    links: [
      { label: 'Preprint', href: 'https://doi.org/10.20944/preprints202612.0901.v1' },
      { label: 'GitHub', href: 'https://github.com/online-engineer/ult-freezer-fault-detection' },
      { label: 'Code & results DOI', href: 'https://doi.org/10.5281/zenodo.24794115' },
    ],
    cover: { src: fz2, caption: 'Forecast error by months since training: fitted once vs refitted every 91 days.' },
    figures: [
      { src: fz1, caption: 'Compressor switch-on behaviour in the freezer logs.' },
      { src: fz2, caption: 'Median forecast error by months since the training period ended.' },
      { src: fz3, caption: 'Digital-twin rates.' },
      { src: fz4, caption: 'Mean rank of each detector before faults (0.5 = chance).' },
      { src: fz5, caption: 'Sensitivity of the detector ranks to analysis choices.' },
      { src: fz6, caption: 'A single fault case, traced through the signals.' },
    ],
    dashboard: 'freezer-fault-detection',
  },
  {
    slug: 'stable-explanations',
    title: 'Do Stable Explanations Mean Correct Explanations?',
    short: 'Stable vs correct explanations',
    oneLiner:
      'A test of SHAP and LIME explanations against the known failure rules of a milling-machine dataset, plus real SCANIA truck data.',
    areas: ['Explainable AI', 'Machine Learning', 'Predictive Maintenance'],
    tools: ['Python', 'XGBoost', 'Neural networks', 'SHAP', 'LIME', 'scikit-learn'],
    status: 'Under review',
    statusDetail: 'Under review at the International Journal of Prognostics and Health Management',
    period: [2026, 2026],
    keyResult: 'An explanation can be stable and still wrong — stability is not proof of correctness.',
    problem:
      'Maintenance teams are increasingly asked to act on AI explanations (“the model flagged this machine because of tool wear”). Explanations are usually judged by whether they are stable. But is a stable explanation actually correct?',
    data:
      'The AI4I 2020 milling-machine dataset, whose failures follow known rules (tool wear, heat dissipation, power, overstrain), so the true cause of each failure is known. Real fleet data from SCANIA trucks (Component X) as a second test. Both public.',
    method:
      'Trained logistic regression, XGBoost and neural-network failure models on two feature sets and two data splits (12 settings). Explained each failure with exact Shapley values, LIME and TreeSHAP, and scored whether each explanation named the true failure cause. Then checked whether stability, model agreement or method agreement predicted correctness.',
    results: [
      'Failure-prediction models reached a best AUC of 0.98.',
      'Best model (XGBoost): explanations correct for 38–58% of failures with exact Shapley values.',
      'None of the three checks (stability, model agreement, method agreement) was consistently associated with correctness.',
      'An explanation can be stable and still wrong — that matters before maintenance teams act on AI output.',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/online-engineer/stable-explanations-pdm' },
      { label: 'Code & data DOI', href: 'https://doi.org/10.5281/zenodo.24765344' },
    ],
    repo: 'stable-explanations-pdm',
    cover: { src: se4, caption: 'Share of each explanation on the true failure rule’s readings, by cause and model.' },
    figures: [
      { src: se1, caption: 'The known failure rules of the AI4I 2020 dataset.' },
      { src: se2, caption: 'Tool-wear failures.' },
      { src: se3, caption: 'Recall by failure cause.' },
      { src: se4, caption: 'Explanation correctness by failure cause and model.' },
      { src: se5, caption: 'Stability and agreement checks versus correctness.' },
      { src: se6, caption: 'Stability measures.' },
      { src: se7, caption: 'Limits of the analysis.' },
      { src: se8, caption: 'Explanation stability on SCANIA truck data.' },
      { src: se9, caption: 'Attribution weight on SCANIA truck data.' },
    ],
    dashboard: 'stable-explanations',
  },
  {
    slug: 'ann-mpc-cold-storage',
    title: 'ANN-Based Model Predictive Control for Energy-Efficient Cold Storage',
    short: 'ANN-MPC cold storage',
    oneLiner:
      'A MATLAB/Simulink study of a neural-network model predictive controller with an equipment-health module for a walk-in cold room (R-404A, −20 °C).',
    areas: ['Control & Simulation', 'Machine Learning', 'Energy'],
    tools: ['MATLAB/Simulink', 'Neural networks', 'Model predictive control'],
    status: 'Preprint',
    statusDetail: 'Preprint on Preprints.org; under review at Transactions on Energy Systems and Engineering Applications. Grew out of my B.Eng. thesis.',
    period: [2025, 2026],
    keyResult: 'vs thermostat: −83.9% temperature error, −5.3% compressor power, +8.8% COP.',
    problem:
      'Walk-in cold rooms are usually run by on/off thermostats, which overshoot the setpoint, waste compressor energy and ignore the health of the equipment. Can a learned, predictive controller hold temperature better while using less energy — and adapt when the equipment degrades?',
    data:
      'A MATLAB/Simulink simulation of a walk-in cold room (R-404A refrigerant, −20 °C setpoint) over 168 hours, across four scenarios: thermostat baseline, healthy MPC, degraded MPC and maintenance-aware MPC.',
    method:
      'Developed a framework combining an artificial neural network, model predictive control and an equipment-health module, then simulated four operating scenarios over 168 hours and compared each against thermostat control.',
    results: [
      'Cut the mean temperature error by 83.9% against thermostat control (1.41 to 0.23 °C).',
      'Cut average compressor power by 5.3%.',
      'Raised the coefficient of performance (COP) by 8.8%.',
      'Compared healthy, degraded and maintenance-aware operation through the health index and the hours spent in warning, critical and protective modes.',
    ],
    links: [
      { label: 'Preprint', href: 'https://doi.org/10.20944/preprints202612.0363.v1' },
      { label: 'GitHub', href: 'https://github.com/online-engineer/ann-mpc-cold-storage' },
      { label: 'Code & figures DOI', href: 'https://doi.org/10.5281/zenodo.23375494' },
    ],
    cover: { src: am10, caption: 'Room temperature across the four control scenarios over 168 h.' },
    figures: [
      { src: am1, caption: 'The ANN-MPC + predictive-maintenance framework.' },
      { src: am6, caption: 'ANN training performance.' },
      { src: am7, caption: 'ANN regression fit.' },
      { src: am10, caption: 'Temperature trajectories across control scenarios.' },
      { src: am11, caption: 'Compressor power comparison.' },
      { src: am12, caption: 'COP comparison.' },
      { src: am13, caption: 'Equipment health index.' },
      { src: am18, caption: 'Summary of improvements.' },
    ],
    dashboard: 'ann-mpc-cold-storage',
  },
  {
    slug: 'eu-energy-pathways',
    title: 'Buying or Generating? Renewable Energy Pathways in European SMEs',
    short: 'EU SME energy pathways',
    oneLiner:
      'Machine learning on a 9,806-firm EU survey to predict which firms buy, and which generate, renewable energy across 20 countries.',
    areas: ['Machine Learning', 'Data Science', 'Energy'],
    tools: ['Python', 'scikit-learn', 'Logistic regression', 'Random forest', 'XGBoost', 'SHAP'],
    status: 'Preprint',
    statusDetail: 'Preprint; under review at Energy Efficiency',
    period: [2026, 2026],
    keyResult: 'Found a data-integrity fault in the official survey file for 7 countries, confirmed by GESIS.',
    problem:
      'Small and medium-sized firms can go renewable in two very different ways: buy green power from a supplier, or generate it on site. Policy support depends on knowing which firms take which path, and why.',
    data:
      'A 9,806-firm EU survey across 20 countries, obtained from the GESIS data archive. Only aggregate results are shown here; the GESIS licence does not allow passing on the survey files.',
    method:
      'Compared logistic regression, random forest and XGBoost on three predictor sets (firm only; firm + country; all) for a three-class outcome (no renewable / purchased / on-site), and explained the predictions with SHAP grouped into themes.',
    results: [
      'Best AUC 0.74, with the results explained with SHAP by theme and by country.',
      'Found a data-integrity fault in the official survey file for 7 countries; the GESIS data archive confirmed it and referred it to the data provider.',
      'Country is the strongest signal for buying renewable power; investment level and support used drive on-site generation.',
      'Full analysis code published with a citable Zenodo DOI.',
    ],
    links: [
      { label: 'Preprint', href: 'https://doi.org/10.20944/preprints202611.2785.v1' },
      { label: 'GitHub', href: 'https://github.com/online-engineer/sme-renewable-pathways' },
      { label: 'Code & results DOI', href: 'https://doi.org/10.5281/zenodo.23374219' },
    ],
    cover: { src: eu5, caption: 'SHAP theme importance for purchased vs on-site renewables.' },
    figures: [
      { src: eu1, caption: 'Renewable pathways by country.' },
      { src: eu3, caption: 'Model comparison.' },
      { src: eu5, caption: 'What the model uses to identify each pathway (SHAP).' },
      { src: eu6, caption: 'Country effects.' },
      { src: eu7, caption: 'Country indicators.' },
      { src: eu8, caption: 'Importance of stated intentions.' },
    ],
    dashboard: 'eu-energy-pathways',
  },
];

// =====================================================================
// Publications
// =====================================================================
export const publications = [
  {
    authors: 'Chukwu, V.C.; Obialo, S.; Onyia, J.; Kazeem, A.A.; Igwe, C.E.; Chibuike, C.A.',
    title: 'Buying or Generating? Predictors of Renewable Energy Pathways in European SMEs',
    venue: 'Preprints.org preprint; under review at Energy Efficiency',
    year: 2026,
    status: 'Preprint' as Status,
    project: 'eu-energy-pathways',
    links: [
      { label: 'Preprint DOI', href: 'https://doi.org/10.20944/preprints202611.2785.v1' },
      { label: 'GitHub', href: 'https://github.com/online-engineer/sme-renewable-pathways' },
      { label: 'Code DOI', href: 'https://doi.org/10.5281/zenodo.23374219' },
    ],
  },
  {
    authors: 'Chukwu, V.C.; Okonkwo, B.U.; Onyia, J.N.; Chilaka, R.C.',
    title: 'ANN-Based Model Predictive Control with Predictive Maintenance for Energy-Efficient Cold Storage Systems',
    venue: 'Preprint on Preprints.org; under review at Transactions on Energy Systems and Engineering Applications',
    year: 2026,
    status: 'Preprint' as Status,
    project: 'ann-mpc-cold-storage',
    links: [
      { label: 'Preprint DOI', href: 'https://doi.org/10.20944/preprints202612.0363.v1' },
      { label: 'GitHub', href: 'https://github.com/online-engineer/ann-mpc-cold-storage' },
      { label: 'Code DOI', href: 'https://doi.org/10.5281/zenodo.23375494' },
    ],
  },
  {
    authors: 'Chukwu, V.C.; Okonkwo, B.U.; Chilaka, R.C.',
    title: 'Forecast Error and Operating Signals for Fault Detection in Ultra-Low-Temperature Freezers: Evidence from Long-Term Operating Data',
    venue: 'Preprint on Preprints.org; under review at Data-Centric Engineering',
    year: 2026,
    status: 'Preprint' as Status,
    project: 'freezer-fault-detection',
    links: [
      { label: 'Preprint DOI', href: 'https://doi.org/10.20944/preprints202612.0901.v1' },
      { label: 'GitHub', href: 'https://github.com/online-engineer/ult-freezer-fault-detection' },
      { label: 'Code DOI', href: 'https://doi.org/10.5281/zenodo.24794115' },
    ],
  },
  {
    authors: 'Chukwu, V.C.; Chukwuemeka, K.C.; Onyia, J.N.; Chilaka, R.C.; Igwe, C.E.; Kazeem, A.A.',
    title: 'Do Stable Explanations Mean Correct Explanations? A Test Against Known Failure Rules in Predictive Maintenance',
    venue: 'Under review at the International Journal of Prognostics and Health Management',
    year: 2026,
    status: 'Under review' as Status,
    project: 'stable-explanations',
    links: [
      { label: 'GitHub', href: 'https://github.com/online-engineer/stable-explanations-pdm' },
      { label: 'Code DOI', href: 'https://doi.org/10.5281/zenodo.24765344' },
    ],
  },
];

// =====================================================================
// Experience & education
// =====================================================================
export const experience = [
  {
    role: 'National Youth Service Corps (NYSC)',
    org: 'Lagos',
    period: 'Jun 2026 – present',
    points: [],
    children: [
      {
        role: 'Mathematics Teacher',
        org: 'Pricom College, Ejigbo, Lagos',
        period: 'Nov 2026 – present',
        points: [
          'Plan and teach mathematics lessons to secondary school classes as part of the NYSC service year.',
          'Set and mark classwork, assignments and tests, and track students’ progress.',
          'Give extra help to students who are struggling and prepare classes for exams.',
          'Take part in school duties beyond teaching, such as supervision and exam invigilation.',
        ],
      },
      {
        key: 'tata',
        role: 'Mechanical Engineer',
        org: 'TATA Africa Services, Lagos (mainland branch)',
        period: 'Jun 2026 – Oct 2026',
        points: [
          'Assisted the warehouse manager with inventory of parts and documentation.',
          'Recorded spare parts received and issued in SAP and kept the inventory up to date.',
          'Carried out stock counts and reconciled them against the records.',
          'Organised and labelled parts storage so parts were easy to find.',
          'Prepared documents for parts requests, deliveries and issues to workshops and customers.',
        ],
      },
    ],
  },
  {
    key: 'solem',
    role: 'Engineering Intern',
    org: 'Solem Agro Ventures Limited (Sun Group)',
    period: 'Apr 2023 – Sep 2023',
    points: [
      'Maintained split and plug-in refrigeration units in walk-in cold rooms: inspected and cleaned compressors, condensers and evaporators, replaced worn parts and checked R-404A refrigerant levels.',
      'Worked with technicians to diagnose faults and trace refrigerant leaks with electronic leak detectors and UV dye, then sealed and pressure-tested the repairs.',
      'Helped build walk-in cold rooms: site preparation and layout, insulated panel installation, and insulating and concreting floors with rigid extruded polystyrene.',
      'Produced 3D models and design drawings in CAD software for new cold storage facilities.',
      'Assisted with maintenance of an 850 kVA Kirloskar DV-8 diesel generator, including routine inspections and oil filter changes, with exposure to equipment reliability and continuity of power.',
      'Worked with technical staff on cold-chain operations, refrigerated transport and temperature-controlled processes, identifying and resolving equipment issues; completed cold-storage fire safety training and drills.',
    ],
    children: [],
  },
  {
    key: 'futo',
    role: 'Engineering Intern',
    org: 'Department of Mechanical Engineering, FUTO',
    period: 'Dec 2022 – Feb 2023',
    points: ['Worked in the automotive workshop: vehicle and IC engine diagnostics, fault finding and maintenance.'],
    children: [],
  },
  {
    key: 'powerflicks',
    role: 'Engineering Technician',
    org: 'PowerFlicks Technical Services, Lagos',
    period: 'Mar 2020 – Apr 2021',
    points: ['Hands-on maintenance support for engineering equipment; fault diagnosis and troubleshooting.'],
    children: [],
  },
];

export const education = {
  degree: 'B.Eng. Mechanical Engineering (Automotive Engineering option)',
  classification: 'Second Class Honours (Upper Division)',
  gpa: 'CGPA 3.88/5.00; final two years 4.63/5.00',
  school: 'Federal University of Technology Owerri (FUTO), Nigeria',
  date: 'July 2025',
  thesis: 'AI-Powered Energy Efficiency, Predictive Control, and Maintenance for Walk-In Cold Storage Systems',
  transcriptNote: 'Transcript and statement of results available on request',
};

// =====================================================================
// Certificates & awards. Add more here; put files in public/docs/certificates
// and the thumbnail JPG in src/assets/certificates.
// =====================================================================
export const certificates = [
  {
    title: 'B.Eng. Mechanical Engineering (Automotive Engineering option)',
    detail: 'Second Class Honours (Upper Division)',
    issuer: 'Federal University of Technology Owerri',
    date: '8 July 2025',
    thumb: certBeng,
    file: 'BEng_Mechanical_Engineering_FUTO',
  },
  {
    title: 'Certificate of Service — NUESA ISEC Representative',
    detail: '2022/2023 session · awarded by the Dean, SEET, for outstanding performance',
    issuer: 'Nigerian Universities Engineering Students’ Association, FUTO',
    date: '13 May 2024',
    thumb: certNuesa,
    file: 'NUESA_Certificate_of_Service',
  },
  {
    title: 'Certificate of Appreciation — Provost',
    detail: '2020/2021 session',
    issuer: 'NIMechE National Student Forum, FUTO Chapter',
    date: '2021',
    thumb: certNimeche,
    file: 'NiMechE_Certificate_of_Appreciation',
  },
  {
    title: 'Certificate of Membership',
    detail: 'For service to the club · District 9142',
    issuer: 'Rotaract Club of FUTO',
    date: '3 February 2024',
    thumb: certRotaract,
    file: 'Rotaract_Certificate_of_Membership',
  },
] as const;

/** Honours with no certificate: shown as text-only cards */
export const honours = [
  {
    title: 'Student Ambassador of the Year',
    issuer: 'NIMechE executives, Department of Mechanical Engineering, FUTO',
    detail: '2024. For academic excellence and leadership (physical award)',
  },
];
