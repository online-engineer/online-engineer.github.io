/**
 * Full CV, copied word for word from Victor_Chukwu_CV.pdf.
 * The /cv page renders this, and `npm run cv` prints that page to
 * public/docs/Victor_Chukwu_CV.pdf. When the CV changes, edit this file and
 * run `npm run cv`. No phone number and no referee contact details.
 *
 * Inline links: write [text](url) inside any string.
 */

export const cv = {
  name: 'Victor Chimaobi Chukwu',
  headline: ['Mechanical Engineer', 'Predictive Maintenance, Instrumentation Data and Machine Learning'],
  contact: [
    [
      { text: 'Lagos, Nigeria' },
      { text: 'victorchukwu462@gmail.com', href: 'mailto:victorchukwu462@gmail.com' },
      { text: 'victorchimaobichukwu.vercel.app', href: 'https://victorchimaobichukwu.vercel.app' },
    ],
    [
      { text: 'linkedin.com/in/victor-chukwu-33b8b2206', href: 'https://linkedin.com/in/victor-chukwu-33b8b2206' },
      { text: 'github.com/online-engineer', href: 'https://github.com/online-engineer' },
      { label: 'ORCID', text: '0009-0003-3817-4401', href: 'https://orcid.org/0009-0003-3817-4401' },
    ],
  ] as { label?: string; text: string; href?: string }[][],

  profile:
    "Mechanical Engineering graduate (FUTO, 2025; Second Class Honours, Upper Division) who applies machine learning and data analysis to engineering operations: predictive maintenance, condition monitoring from sensor data, fault detection and energy-efficient control. Hands-on field experience with refrigeration and cold-chain systems and an 850 kVA diesel generator, combined with four first-author research projects built in Python and MATLAB, using equipment sensor data, survey data and simulation. Seeking engineering, data science and AI roles, and graduate research opportunities (Master's and PhD), that apply data and machine learning to equipment reliability and energy systems.",

  competencies: [
    'Condition monitoring and fault detection',
    'Predictive maintenance and equipment reliability',
    'Sensor and instrument data analysis',
    'Refrigeration, HVAC and power generation',
    'Physics-based and grey-box modelling',
    'Machine learning and time-series forecasting',
    'Explainable AI (SHAP, LIME)',
    'Model predictive control and digital twins',
    'Pre-registered study design and statistical testing',
    'Python, MATLAB/Simulink, Git',
  ],

  research: [
    {
      title: 'Fault Detection from Sensor Data in Ultra-Low-Temperature Freezers',
      date: '2026',
      meta: ['First author', 'Physics model, machine learning and digital twin', 'Python, XGBoost, SciPy'],
      bullets: [
        'Processed 11 years of minute-by-minute instrument logs (2012 to 2023; 175.7 million readings after cleaning) from 37 biobank freezers, matched against 23 refrigeration faults recorded in service reports.',
        'Built and compared a two-state lumped thermal model with a fitted thermostat, gradient-boosted trees (XGBoost) and a physics–ML hybrid to forecast chamber temperature 30 minutes ahead, under a protocol written before any model was fitted.',
        'Showed that models fitted once go stale within about a year, and that refitting every three months halved forecast error (0.97 to 0.48 °C); a refitted hybrid did no better than the refitted trees (0.49 °C).',
        "Tested each model's error as a fault alarm against simple operating signals: the share of time both compressors ran ranked the weeks before faults higher than the forecast-based detectors in almost every sensitivity analysis, and alerted before 4 of 19 faults a median 16.5 days before the first warm day.",
        'Repeated the study at 5- and 120-minute horizons and with alert thresholds that use only information available at the time, to check the findings against real deployment.',
        'Released the code, analysis protocol and results: [GitHub](https://github.com/online-engineer/ult-freezer-fault-detection) and [Zenodo DOI](https://doi.org/10.5281/zenodo.24794115).',
      ],
    },
    {
      title: 'Explainable AI for Predictive Maintenance: Are Stable Explanations Correct?',
      date: '2026',
      meta: ['First author', 'Python, XGBoost, neural networks, SHAP, LIME'],
      bullets: [
        'Trained failure-prediction models (logistic regression, XGBoost, neural network) on the AI4I 2020 milling-machine dataset, whose failure rules are published, and on real fleet data from SCANIA trucks (Component X); best AUC 0.98.',
        'Scored SHAP and LIME explanations against the known failure rules (tool wear, heat dissipation, power and overstrain) across 12 model, feature and validation settings.',
        "Found that the best model's explanations were correct for only 38 to 58% of failures, and that stability and agreement between explanations did not consistently indicate correctness: an important check before maintenance teams act on AI output.",
        'Released the code, analysis plans and results: [GitHub](https://github.com/online-engineer/stable-explanations-pdm) and [Zenodo DOI](https://doi.org/10.5281/zenodo.24765344).',
      ],
    },
    {
      title: 'ANN-Based Model Predictive Control with Predictive Maintenance for Energy-Efficient Cold Storage',
      date: '2025 – 2026',
      meta: ['First author', 'MATLAB/Simulink', 'Grew out of the B.Eng. thesis'],
      bullets: [
        'Developed a framework combining an artificial neural network, model predictive control and an equipment-health module for a walk-in cold room (R-404A, −20 °C setpoint).',
        'Simulated four operating scenarios over 168 hours; against thermostat control the controller cut mean temperature error by 83.9% (1.41 to 0.23 °C) and average compressor power by 5.3%, and raised the coefficient of performance by 8.8%.',
        'Compared healthy, degraded and maintenance-aware operation through the health index and the hours spent in warning, critical and protective modes.',
      ],
    },
    {
      title: 'Buying or Generating? Machine Learning on a 9,806-Firm EU Energy Survey',
      date: '2026',
      meta: ['First author', 'Python, scikit-learn, XGBoost, SHAP'],
      bullets: [
        'Compared logistic regression, random forest and XGBoost to predict which firms buy versus generate renewable energy across 20 EU countries (best AUC 0.74), and explained the results with SHAP by theme and by country.',
        'Detected a data-integrity fault in the official survey file for 7 countries; the GESIS data archive confirmed it and referred it to the data provider.',
        'Published the full analysis code with a citable [Zenodo DOI](https://doi.org/10.5281/zenodo.23374219).',
      ],
    },
  ],

  publications: [
    {
      authors: 'Chukwu, V.C.; Obialo, S.; Onyia, J.; Kazeem, A.A.; Igwe, C.E.; Chibuike, C.A. (2026)',
      title: 'Buying or Generating? Predictors of Renewable Energy Pathways in European SMEs',
      href: 'https://doi.org/10.20944/preprints202611.2785.v1',
      status:
        'Preprint, Preprints.org, [doi.org/10.20944/preprints202611.2785.v1](https://doi.org/10.20944/preprints202611.2785.v1). Under review at Energy Efficiency. Code and results: [doi.org/10.5281/zenodo.23374219](https://doi.org/10.5281/zenodo.23374219)',
    },
    {
      authors: 'Chukwu, V.C.; Okonkwo, B.U.; Onyia, J.N.; Chilaka, R.C. (2026)',
      title: 'ANN-Based Model Predictive Control with Predictive Maintenance for Energy-Efficient Cold Storage Systems',
      href: 'https://doi.org/10.20944/preprints202612.0363.v1',
      status:
        'Preprint, Preprints.org, [doi.org/10.20944/preprints202612.0363.v1](https://doi.org/10.20944/preprints202612.0363.v1). Under review at Transactions on Energy Systems and Engineering Applications.',
    },
    {
      authors: 'Chukwu, V.C.; Chukwuemeka, K.C.; Onyia, J.N.; Chilaka, R.C.; Igwe, C.E.; Kazeem, A.A. (2026)',
      title: 'Do Stable Explanations Mean Correct Explanations? A Test Against Known Failure Rules in Predictive Maintenance',
      // the paper itself has no DOI yet: the title links to the code-and-data DOI
      href: 'https://doi.org/10.5281/zenodo.24765344',
      status:
        'Under review at the International Journal of Prognostics and Health Management. Code and data: [doi.org/10.5281/zenodo.24765344](https://doi.org/10.5281/zenodo.24765344)',
    },
    {
      authors: 'Chukwu, V.C.; Okonkwo, B.U.; Chilaka, R.C. (2026)',
      title: 'Forecast Error and Operating Signals for Fault Detection in Ultra-Low-Temperature Freezers: Evidence from Long-Term Operating Data',
      // the paper itself has no DOI yet: the title links to the code-and-results DOI
      href: 'https://doi.org/10.5281/zenodo.24794115' as string | undefined,
      status: 'Under review at Data-Centric Engineering. Code and results: [doi.org/10.5281/zenodo.24794115](https://doi.org/10.5281/zenodo.24794115)',
    },
  ],

  work: [
    { role: 'National Youth Service Corps (NYSC), Lagos', date: 'Jun 2026 – present', bullets: [] as string[] },
    {
      role: 'Mathematics Teacher, Pricom College, Ejigbo, Lagos',
      date: 'Nov 2026 – present',
      sub: true,
      bullets: [
        'Plan and teach mathematics lessons to secondary school classes as part of the NYSC service year.',
        'Set and mark classwork, assignments and tests, and track students’ progress.',
        'Give extra help to students who are struggling and prepare classes for exams.',
        'Take part in school duties beyond teaching, such as supervision and exam invigilation.',
      ],
    },
    {
      role: 'Mechanical Engineer, TATA Africa Services, Lagos (mainland branch)',
      date: 'Jun 2026 – Oct 2026',
      sub: true,
      bullets: [
        'Assisted the warehouse manager with inventory of parts and documentation.',
        'Recorded spare parts received and issued in SAP and kept the inventory up to date.',
        'Carried out stock counts and reconciled them against the records.',
        'Organised and labelled parts storage so parts were easy to find.',
        'Prepared documents for parts requests, deliveries and issues to workshops and customers.',
      ],
    },
    {
      role: 'Engineering Intern, Solem Agro Ventures Limited (Sun Group)',
      date: 'Apr 2023 – Sep 2023',
      bullets: [
        'Maintained split and plug-in refrigeration units in walk-in cold rooms: inspected and cleaned compressors, condensers and evaporators, replaced worn parts and checked R-404A refrigerant levels.',
        'Worked with technicians to diagnose faults and trace refrigerant leaks with electronic leak detectors and UV dye, then sealed and pressure-tested the repairs.',
        'Helped build walk-in cold rooms: site preparation and layout, insulated panel installation, and insulating and concreting floors with rigid extruded polystyrene.',
        'Produced 3D models and design drawings in CAD software for new cold storage facilities.',
        'Assisted with maintenance of an 850 kVA Kirloskar DV-8 diesel generator, including routine inspections and oil filter changes, with exposure to equipment reliability and continuity of power.',
        'Worked with technical staff on cold-chain operations, refrigerated transport and temperature-controlled processes, identifying and resolving equipment issues; completed cold-storage fire safety training and drills.',
      ],
    },
    {
      role: 'Engineering Intern, Department of Mechanical Engineering, FUTO',
      date: 'Dec 2022 – Feb 2023',
      bullets: ['Worked in the automotive workshop: vehicle and IC engine diagnostics, fault finding and maintenance.'],
    },
    {
      role: 'Sales Representative, Blend Supermarket',
      date: '2022',
      bullets: [
        'Served and advised customers on the shop floor and handled their questions and complaints.',
        'Helped with stock counts and kept records of sales and inventory.',
      ],
    },
    {
      role: 'Engineering Technician, PowerFlicks Technical Services, Lagos',
      date: 'Mar 2020 – Apr 2021',
      bullets: ['Hands-on maintenance support for engineering equipment; fault diagnosis and troubleshooting.'],
    },
  ] as { role: string; date: string; sub?: boolean; bullets: string[] }[],

  education: {
    degree: 'Bachelor of Engineering (B.Eng.), Mechanical Engineering',
    date: 'July 2025',
    meta: ['Federal University of Technology, Owerri (FUTO), Nigeria', 'Automotive Engineering option', 'Second Class Honours (Upper Division)'],
    thesis: 'AI-Powered Energy Efficiency, Predictive Control, and Maintenance for Walk-In Cold Storage Systems',
  },

  skills: [
    ['Operations and instrumentation', 'condition monitoring from sensor and instrument logs, fault detection, predictive maintenance, root-cause analysis, troubleshooting, generator maintenance'],
    ['Engineering systems', 'refrigeration and cold chain, HVAC, heat transfer, thermal and energy systems, power generation'],
    ['Automotive engineering', 'IC engines and engine performance, vehicle diagnostics, fault finding, maintenance'],
    ['Control and simulation', 'MATLAB/Simulink, model predictive control, physics-based and grey-box modelling, digital twins'],
    ['AI and data', 'Python (pandas, NumPy, SciPy, scikit-learn, XGBoost, SHAP, LIME), neural networks, random forest, gradient boosting, time-series forecasting, cross-validation, bootstrap and permutation tests, explainable AI'],
    ['Research practice', 'pre-registered analysis plans, reproducible notebooks, GitHub and Zenodo releases, reference management (Mendeley)'],
    ['Tools', 'Git and GitHub, Google Colab, Jupyter, Excel, SQL, SAP, SolidWorks, AutoCAD, Autodesk Fusion'],
  ] as [string, string][],

  honours: [
    'Student Ambassador of the Year, FUTO, for academic excellence and leadership.',
    'Certificate of Service for outstanding performance as NUESA ISEC Representative, 2022/2023 session (awarded May 2024).',
    'Certificate of Appreciation, NIMechE National Student Forum, FUTO Chapter, for service as Provost, 2020/2021 session.',
    'Rotaract Club of FUTO (District 9142), member; community and technical service (certificate of membership, February 2024).',
  ],

  references: 'Available on request.',
};
